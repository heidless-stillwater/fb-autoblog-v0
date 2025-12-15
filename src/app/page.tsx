"use client";

import { useState, useRef } from "react";
import { AppFile } from "@/lib/types";
import { Header } from "@/components/header";
import { FileList } from "@/components/file-list";
import { useToast } from "@/hooks/use-toast";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export default function Home() {
  const [files, setFiles] = useState<AppFile[]>([]);
  const [fileToDelete, setFileToDelete] = useState<AppFile | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };
  
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = event.target.files;
    if (!selectedFiles) return;

    const newFiles: AppFile[] = Array.from(selectedFiles).map((file) => ({
      id: `${Date.now()}-${file.name}`,
      name: file.name,
      size: file.size,
      type: file.type,
      lastModified: file.lastModified,
      file: file,
      uploading: true,
      progress: 0,
    }));
    
    setFiles((prevFiles) => [...newFiles, ...prevFiles]);

    newFiles.forEach(newFile => {
      const uploadInterval = setInterval(() => {
        setFiles(prev => prev.map(f => {
          if (f.id === newFile.id && f.uploading) {
            const newProgress = (f.progress ?? 0) + 20;
            if (newProgress >= 100) {
              clearInterval(uploadInterval);
              toast({ title: "Upload complete", description: `"${f.name}" has been uploaded.` });
              return { ...f, progress: 100, uploading: false };
            }
            return { ...f, progress: newProgress };
          }
          return f;
        }));
      }, 300);
    });

    if (event.target) {
        event.target.value = "";
    }
  };

  const handleDeleteRequest = (file: AppFile) => {
    setFileToDelete(file);
  };

  const handleDeleteConfirm = () => {
    if (!fileToDelete) return;
    setFiles(files.filter(f => f.id !== fileToDelete.id));
    toast({
      title: "File Deleted",
      description: `"${fileToDelete.name}" has been deleted.`,
    });
    setFileToDelete(null);
  };

  const handleDownload = (file: AppFile) => {
    try {
      const url = URL.createObjectURL(file.file);
      const a = document.createElement('a');
      a.href = url;
      a.download = file.name;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast({
        title: "Download Started",
        description: `Your download for "${file.name}" has started.`,
      });
    } catch (error) {
      console.error("Download error:", error);
      toast({
        variant: 'destructive',
        title: "Download Failed",
        description: `Could not download "${file.name}".`,
      });
    }
  };

  return (
    <>
      <div className="flex flex-col min-h-screen bg-background text-foreground font-body">
        <Header onUploadClick={handleUploadClick} />
        <main className="flex-grow container mx-auto px-4 py-8">
          <FileList files={files} onDownload={handleDownload} onDelete={handleDeleteRequest} />
        </main>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          multiple
        />
        <AlertDialog open={!!fileToDelete} onOpenChange={(open) => !open && setFileToDelete(null)}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you sure you want to delete this file?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. This will permanently delete "{fileToDelete?.name}".
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel onClick={() => setFileToDelete(null)}>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleDeleteConfirm}>Delete</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </>
  );
}
