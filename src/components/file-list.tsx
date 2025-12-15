"use client";

import { AppFile } from '@/lib/types';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatBytes, getFileIcon } from '@/lib/utils';
import { format } from 'date-fns';
import { Button } from './ui/button';
import { Download, FolderOpen, Trash2 } from 'lucide-react';
import { Progress } from './ui/progress';
import { Card } from './ui/card';

interface FileListProps {
  files: AppFile[];
  onDownload: (file: AppFile) => void;
  onDelete: (file: AppFile) => void;
}

export function FileList({ files, onDownload, onDelete }: FileListProps) {
  return (
    <Card className="shadow-sm">
      {files.length === 0 ? (
        <div className="text-center p-16 text-muted-foreground">
          <FolderOpen className="mx-auto h-12 w-12" />
          <h3 className="mt-4 text-lg font-semibold">No files yet</h3>
          <p className="mt-1 text-sm">Upload files to see them here.</p>
        </div>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead className="w-[120px]">Size</TableHead>
              <TableHead className="w-[150px]">Last Modified</TableHead>
              <TableHead className="w-[100px] text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {files.map(file => (
              <TableRow key={file.id} className={file.uploading ? 'bg-accent/50' : ''}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    {getFileIcon(file.type)}
                    <div className="flex flex-col gap-1 overflow-hidden">
                      <span className="font-medium truncate">{file.name}</span>
                      {file.uploading && file.progress !== undefined && (
                        <div className="w-40">
                           <Progress value={file.progress} className="h-1" />
                        </div>
                      )}
                    </div>
                  </div>
                </TableCell>
                <TableCell>{formatBytes(file.size)}</TableCell>
                <TableCell>{format(new Date(file.lastModified), 'MMM d, yyyy')}</TableCell>
                <TableCell className="text-right">
                  {!file.uploading && (
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon" onClick={() => onDownload(file)} aria-label={`Download ${file.name}`}>
                        <Download className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => onDelete(file)} aria-label={`Delete ${file.name}`}>
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </Card>
  );
}
