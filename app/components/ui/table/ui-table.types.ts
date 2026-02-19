export interface UITableQuery {
  search: string;
  page: number;
  limit: number;
}

export interface UITableHeader {
  id: string;
  label: string;
  format?: (v: string) => string;
  edit?: boolean;
}