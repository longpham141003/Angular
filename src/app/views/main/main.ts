import { Component } from '@angular/core';
import { EmployeeList } from "./pages/employee-list/employee-list";

@Component({
  selector: 'app-main',
  imports: [EmployeeList],
  templateUrl: './main.html',
  styleUrl: './main.css'
})
export class Main {

}
