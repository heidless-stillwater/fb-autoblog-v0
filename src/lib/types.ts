export interface AppFile {
  id: string;
  name: string;
  size: number;
  type: string;
  lastModified: number;
  file: File;
  uploading?: boolean;
  progress?: number;
}
