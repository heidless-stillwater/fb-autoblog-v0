"use client";

import { UploadCloud, Cloud } from 'lucide-react';
import { Button } from './ui/button';

interface HeaderProps {
  onUploadClick: () => void;
}

export function Header({ onUploadClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <Cloud className="h-6 w-6 text-primary" />
            <h1 className="text-xl font-bold font-headline text-foreground">FileZen</h1>
          </div>
          <Button onClick={onUploadClick}>
            <UploadCloud className="mr-2 h-4 w-4" />
            Upload File
          </Button>
        </div>
      </div>
    </header>
  );
}
