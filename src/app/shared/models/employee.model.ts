export interface Employee {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  position: string;
  departmentId: number;
  salary: number;
  startDate: string;
  status: 'active' | 'inactive';
}

export interface CreateEmployeeRequest {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  position: string;
  departmentId: number;
  salary: number;
  startDate: string;
  status: 'active' | 'inactive';
}
