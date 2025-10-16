export interface Department {
  id: number;
  name: string;
  description: string;
  employeeCount: number;
}

export interface CreateDepartmentRequest {
  name: string;
  description: string;
}
