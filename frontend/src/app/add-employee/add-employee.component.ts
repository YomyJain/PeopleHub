import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { EmployeeService } from '../services/employee.service';
import { Employee } from '../services/employee';

@Component({
  selector: 'app-add-employee',
  standalone: false,
  templateUrl: './add-employee.component.html',
  styleUrls: ['./add-employee.component.css']
})
export class AddEmployeeComponent {

  employee = {
    name: '',
    dept: '',
    age: null as number | null,
    salary: null as number | null
  };

  message = '';
  errorMessage = '';
  isSaving = false;

  constructor(private employeeService: EmployeeService) {}

  get validName(): boolean {
    return this.employee.name.trim().length >= 3;
  }

  get validDept(): boolean {
    return this.employee.dept.trim().length > 0;
  }

  get validAge(): boolean {
    const age = this.employee.age;

    return age !== null &&
           Number.isInteger(age) &&
           age >= 19 &&
           age <= 55;
  }

  get validSalary(): boolean {
    const salary = this.employee.salary;

    return salary !== null &&
           Number.isFinite(salary) &&
           salary > 20000;
  }

  get isValid(): boolean {
    return this.validName &&
           this.validDept &&
           this.validAge &&
           this.validSalary;
  }

  addEmployee(form: NgForm): void {

    this.message = '';
    this.errorMessage = '';

    if (!this.isValid || form.invalid || this.isSaving) {
      this.errorMessage = 'Please enter valid employee details.';
      return;
    }

    const newEmployee: Employee = {
      name: this.employee.name.trim(),
      dept: this.employee.dept.trim(),
      age: this.employee.age!,
      salary: this.employee.salary!
    };

    this.isSaving = true;

    this.employeeService.addEmployee(newEmployee).subscribe({

      next: (data) => {
        this.isSaving = false;
        this.resetForm(form);

        this.message =
          'Employee added successfully! ID: ' + data.id;
      },

      error: (error) => {
        this.errorMessage = 'Unable to add employee.';
        this.isSaving = false;
        console.error(error);
      }

    });
  }

  resetForm(form: NgForm): void {

    this.employee = {
      name: '',
      dept: '',
      age: null,
      salary: null
    };

    form.resetForm(this.employee);

    this.message = '';
    this.errorMessage = '';
  }
}