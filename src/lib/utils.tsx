import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"
import { FileImage, FileText, FileVideo, FileAudio, File } from 'lucide-react';
import React from "react";
 
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatBytes(bytes: number, decimals = 2): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}

export function getFileIcon(fileType: string): React.ReactElement {
  const commonProps = { className: "h-6 w-6 shrink-0" };
  if (fileType.startsWith('image/')) {
    return <FileImage {...commonProps} />;
  }
  if (fileType.startsWith('video/')) {
    return <FileVideo {...commonProps} />;
  }
  if (fileType.startsWith('audio/')) {
    return <FileAudio {...commonProps} />;
  }
  if (fileType.startsWith('text/') || fileType === 'application/pdf' || fileType === 'application/msword') {
    return <FileText {...commonProps} />;
  }
  return <File {...commonProps} className="h-6 w-6 shrink-0 text-muted-foreground" />;
}
