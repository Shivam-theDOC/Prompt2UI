export type UIBlockType = 'TEXT' | 'TABLE' | 'CARD_LIST' | 'FORM';

export interface UIBlock {
  blockId: string;
  type: UIBlockType;
  data: any;
  actions?: any[];
}

export interface StructuredUIResponse {
  ui: UIBlock[];
}

export interface Message {
  id: string;
  role: 'user' | 'ai';
  content?: string;
  response?: StructuredUIResponse;
}

export interface TextBlockData {
  content: string;
}

export interface TableBlockData {
  columns: { key: string; label: string }[];
  rows: Record<string, string>[];
}

export interface CardListBlockData {
  items: { title: string; description: string }[];
}

export interface FormField {
  name: string;
  label: string;
  type: 'text' | 'select' | 'textarea' | 'password';
  options?: string[];
}

export interface FormBlockData {
  title: string;
  fields: FormField[];
}