import { Component, inject } from "@angular/core";
import { EmployeeService } from "../../services/employeeService";
import { EmployeePipe } from "../../customPipe/pipe";

@Component({
  selector: 'app-dashboard',
  imports: [EmployeePipe],
  template: `<div>
    <h1 class="text-2xl font-bold mb-4">Dashboard</h1>
    <div class="flex gap-6 mt-10 w-full max-w-4xl">
      <div
        class="bg-gray-800 p-8 rounded-2xl shadow-lg min-h-45 flex-1 text-white hover:bg-gray-700 transition flex flex-col items-center justify-center"
      >
        <p class="text-lg font-medium text-gray-200 mb-2">Employees</p>
        <p class="text-4xl font-bold">{{ employeesService.employees() | employeePipe: 'total'}}</p>
      </div>

      <div class="bg-gray-800 p-8 rounded-2xl shadow-lg min-h-45 flex-1 text-white hover:bg-gray-700 transition flex flex-col items-center justify-center">
        <p class="text-lg font-medium text-gray-200 mb-2 text-center">Active Employees</p>
        <p class="text-4xl font-bold">{{ employeesService.employees() | employeePipe: 'active'}}</p>
      </div>
    </div>
  </div>`,
})
export class Dashboard {

  employeesService = inject(EmployeeService);

}
