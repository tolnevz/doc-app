export interface Document {
  id: number;
  title: string;
  type: string;
  status: string;
  period: string;
  fileIcon: string;
  createdAt: string;
}

export interface AddDocumentForm {
  type: string;
  title: string;
  number: string;
  from: string;
  to: string;
  notify: boolean;
  createTask: boolean;
  file: File | null;
}

export interface FilterState {
  type: string;
  status: string;
  sortField: 'date' | 'title';
}

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}
