import { Component } from '@angular/core';
import { EmployeeForm } from '../../components/employee-form/employeeForm';
import { EmployeeTable } from "./employeeTable";

@Component({
  selector: 'app-employee',
  host: {
    class: 'block w-full',
  },
  template: `<div class="relative flex flex-1 flex-col">
    <div [class.blur-sm]="formVisible" class="flex-1 w-full transition">
      <div class="mb-6 flex w-full justify-end">
        <button
          (click)="openAddForm()"
          class="bg-indigo-600 text-white px-4 py-2 rounded shadow hover:bg-indigo-700"
        >
          Add Employee
        </button>
      </div>
    </div>

    @if (formVisible) {
      <div class="fixed inset-0 z-40 bg-slate-900/20 backdrop-blur-sm" (click)="formToggle()"></div>

      <div class="fixed inset-y-0 right-0 z-50 w-full max-w-5xl overflow-y-auto bg-white shadow-2xl">
        <div class="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <h2 class="text-lg font-semibold text-slate-800">
            {{ isEditMode ? 'Edit Employee' : 'Add Employee' }}
          </h2>
          <button
            type="button"
            (click)="formToggle()"
            class="rounded px-3 py-1 text-sm text-slate-600 hover:bg-slate-100"
          >
            Close
          </button>
        </div>
        <div class="p-4 md:p-6" (click)="$event.stopPropagation()">
          <app-form
            [employeeData]="selectedEmployee"
            [isEditMode]="isEditMode"
            (formSubmitted)="closeForm()"
          />
        </div>
      </div>
    }
    <app-table (editEmployee)="startEdit($event)" />
  </div>`,
  imports: [EmployeeForm, EmployeeTable],
})
export class Employee {
  formVisible = false;
  selectedEmployee: any = null;
  isEditMode = false;

  formToggle() {
    this.formVisible = !this.formVisible;

    if (!this.formVisible) {
      this.resetFormState();
    }
  }

  closeForm() {
    this.formVisible = false;
    this.resetFormState();
  }

  openAddForm() {
    this.selectedEmployee = null;
    this.isEditMode = false;
    this.formVisible = true;
  }

  startEdit(employee: any) {
    this.selectedEmployee = employee;
    this.isEditMode = true;
    this.formVisible = true;
  }

  private resetFormState() {
    this.selectedEmployee = null;
    this.isEditMode = false;
  }
}
