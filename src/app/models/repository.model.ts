export interface Repository {
  name: string;
  description: string | null;
  language: string | null;
  languageColor?: string;
  isPublic: boolean;
  forkInfo?: string;
}
