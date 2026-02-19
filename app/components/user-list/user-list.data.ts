import { format } from "date-fns";
// Это можно убрать в пропс
export const headers = [
  {
    id: 'id',
    label: 'User ID',
  },
  {
    id: 'fullName',
    label: 'Full name',
  },
  {
    id: 'email',
    label: 'Email',
  },
  {
    id: 'registrationDate',
    label: 'Registration Date',
    format: (v: string) => format(v, "yyyy-mm-dd HH:mm:ss"),
  },
  {
    id: 'status',
    label: 'Status',
  },
  {
    id: 'edit',
    label: 'Edit',
    edit: true,
  }
]