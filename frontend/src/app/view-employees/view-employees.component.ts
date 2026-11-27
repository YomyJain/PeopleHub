import { Component, OnInit } from '@angular/core';
import { EmployeeService } from '../services/employee.service';
import { Employee } from '../services/employee';

@Component({
  selector: 'app-view-employees',
  standalone: false,
  templateUrl: './view-employees.component.html',
  styleUrls: ['./view-employees.component.css']
})
export class ViewEmployeesComponent implements OnInit {

  employees: Employee[] = [];
  searchText = '';
  errorMessage = '';
  isLoading = false;

  constructor(private employeeService: EmployeeService) {}

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(): void {

    this.isLoading = true;
    this.errorMessage = '';

    this.employeeService.getAllEmployees().subscribe({

      next: (data) => {
        this.employees = data;
        this.isLoading = false;
      },

      error: (error) => {
        this.errorMessage = 'Unable to load employees.';
        this.isLoading = false;
        console.error(error);
      }

    });
  }

  // Search employees
  get filteredEmployees(): Employee[] {

    const search = this.searchText.toLowerCase();

    return this.employees.filter(emp =>
      emp.name.toLowerCase().includes(search) ||
      emp.dept.toLowerCase().includes(search) ||
      String(emp.id).includes(search)
    );
  }

  // Calculate total salary
  get totalSalary(): number {

    return this.employees.reduce(
      (total, emp) => total + emp.salary, 0
    );
  }

  // Count unique departments
  get totalDepartments(): number {

    return new Set(
      this.employees.map(emp => emp.dept)
    ).size;
  }
}