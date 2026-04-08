import { Component, computed, EventEmitter, inject, Output, signal } from '@angular/core';
import { EmployeeService } from '../../services/employeeService';
import { getCardBrandMeta } from '../../shared/cardBrand';

@Component({
  selector: 'app-table',
  template: `<div class="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
    <div class="border-b border-slate-200 bg-slate-50/80 px-6 py-5">
      <div class="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 class="text-lg font-semibold text-slate-800">Employees</h2>
        </div>

        <div class="relative w-full md:max-w-sm">
          <input
            type="text"
            placeholder="Search employees"
            class="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-5 pr-4 text-sm text-slate-700 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-400"
            (input)="searchTerm.set($any($event.target).value)"
          />
        </div>
      </div>
    </div>

    <div class="overflow-x-auto">
      <table class="min-w-full divide-y divide-slate-200">
        <thead class="bg-slate-50">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-semibold uppercase  text-slate-500">
              Full Name
            </th>
            <th
              class="px-6 py-3 text-left text-xs font-semibold uppercase whitespace-nowrap text-slate-500"
            >
              Job Profile
            </th>
            <th class="px-6 py-3 text-left text-xs font-semibold uppercase  text-slate-500">
              Address
            </th>
            <th class="px-6 py-3 text-left text-xs font-semibold uppercase  text-slate-500">
              Status
            </th>
            <th class="px-6 py-3 text-left text-xs font-semibold uppercase  text-slate-500">
              Salary
            </th>
            <th class="px-6 py-3 text-left text-xs font-semibold uppercase  text-slate-500">
              Credit Card
            </th>
            <th class="px-6 py-3 text-right text-xs font-semibold uppercase  text-slate-500">
              Actions
            </th>
          </tr>
        </thead>

        <tbody class="divide-y  divide-slate-200 bg-white">
          @for (employee of displayEmployees(); track employee.creditCard) {
            <tr class="hover:bg-slate-50">
              <td class="whitespace-nowrap px-6 py-4 text-sm font-medium text-slate-800">
                {{ employee.firstName + ' ' + employee.lastName }}
              </td>
              <td class=" px-6 py-4 text-sm text-slate-600">
                {{ employee.jobProfile }}
              </td>
              <td class="px-6 py-4 text-sm text-slate-600">
                {{
                  employee.building +
                    ' ' +
                    employee.area +
                    ' ' +
                    employee.city +
                    ' ' +
                    employee.state +
                    ' ' +
                    employee.country
                }}
              </td>
              <td class="whitespace-nowrap px-6 py-4 text-sm">
                <button
                  type="button"
                  class="inline-flex rounded-full px-3 py-1 text-xs font-semibold transition hover:opacity-85 cursor-pointer"
                  [class.bg-green-400]="employee.status === 'Active'"
                  [class.bg-amber-400]="employee.status === 'On Leave'"
                  [class.bg-red-400]="employee.status === 'Inactive'"
                  (click)="confirmStatusToggle(employee)"
                >
                  {{ employee.status }}
                </button>
              </td>
              <td class="whitespace-nowrap px-6 py-4 text-sm text-slate-600">
                {{ employee.formattedSalary }}
              </td>
              <td class="whitespace-nowrap px-6 py-4 text-sm text-slate-600">
                <div class="flex items-center gap-3">
                  <div
                    class="flex h-9 w-14 shrink-0 items-center justify-center rounded-lg border text-[11px] font-bold tracking-wide"
                    [class]="cardBrand(employee.creditCard).chipClass"
                  >
                    {{ cardBrand(employee.creditCard).shortLabel }}
                  </div>
                  <div class="flex flex-col">
                    <span class="font-medium text-slate-700">{{ employee.creditCard }}</span>
                    <span class="text-xs text-slate-500">{{
                      cardBrand(employee.creditCard).label
                    }}</span>
                  </div>
                </div>
              </td>
              <td class="whitespace-nowrap px-6 py-4 text-right text-sm">
                <div class="flex justify-end gap-3">
                  <button
                    type="button"
                    class="rounded-md border border-indigo-200 px-3 py-1.5 font-medium text-indigo-600 hover:bg-indigo-50 cursor-pointer"
                    (click)="openEdit(employee)"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    class="rounded-md border border-rose-200 px-3 py-1.5 font-medium text-rose-600 hover:bg-rose-50 cursor-pointer"
                    (click)="confirmDelete(employee)"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          }
          <tr class="bg-slate-100 font-semibold">
            <td colspan="4" class="px-6 py-4 text-right">Total Salary</td>
            <td class="px-6 py-4">
              {{ formattedTotalSalary() }}
            </td>
            <td [colSpan]="2"></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>`,
})
export class EmployeeTable {
  private employeeService = inject(EmployeeService);
  employees = this.employeeService.employees;
  selectedCountry = this.employeeService.selectedCountry;
  searchTerm = signal('');
  a = 0;
  currencyLabel = computed(() => {
    const country = this.selectedCountry();
  });

  cardBrand(cardNumber: string) {
    return getCardBrandMeta(cardNumber);
  }

  deleteEmployee(creditCard: string) {
    this.employeeService.deleteEmployee(creditCard);
  }

  confirmDelete(employee: any) {
    const confirmed = window.confirm(`Delete ${employee.firstName} ${employee.lastName}?`);

    if (!confirmed) {
      return;
    }

    this.deleteEmployee(employee.creditCard);
  }

  confirmStatusToggle(employee: any) {
    const nextStatus = employee.status === 'Active' ? 'Inactive' : 'Active';
    const confirmed = window.confirm(
      `Change ${employee.firstName} ${employee.lastName} to ${nextStatus}?`,
    );

    if (!confirmed) {
      return;
    }

    this.employeeService.toggleEmployeeStatus(employee.creditCard);
  }
  @Output() editEmployee = new EventEmitter<any>();

  openEdit(employee: any) {
    this.editEmployee.emit(employee);
  }

  filteredEmployees = computed(() => {
    const term = this.searchTerm().toLowerCase().trim();

    if (!term) {
      return this.employees();
    }

    return this.employees().filter(
      (employee) =>
        `${employee.firstName} ${employee.lastName}`.toLowerCase().includes(term) ||
        employee.jobProfile.toLowerCase().includes(term),
    );
  });

  displayEmployees = computed(() =>
    this.filteredEmployees().map((employee) => ({
      ...employee,
      formattedSalary: this.employeeService.formatSalary(employee.salary),
    })),
  );

  totalSalary = computed(() =>
    this.filteredEmployees().reduce((total, emp) => total + (Number(emp.salary) || 0), 0),
  );

  formattedTotalSalary = computed(() => this.employeeService.formatSalary(this.totalSalary()));
}
