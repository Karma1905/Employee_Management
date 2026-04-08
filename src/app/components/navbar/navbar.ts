import { Component, inject } from "@angular/core";
import { Router } from "@angular/router";
import { AuthService } from "../../services/authService";
import { Country, EmployeeService } from "../../services/employeeService";

@Component({
  selector: 'app-navbar',
  template: `<nav class="fixed inset-x-0 top-0 z-30 h-16 bg-white shadow-md">
    <div class="mx-auto h-full max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between h-16 items-center">
        <div class="">
          <button class="text-xl font-bold text-gray-800 hover:text-gray-900">Home</button>
        </div>

        <div class="flex items-center space-x-4">
          <div class="relative">
            <button
              (click)="toggleDropdown()"
              class="flex items-center px-3 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {{ selectedCountry() }}
            </button>

            @if (dropdown) {
              <div
                class="absolute right-0 mt-2 w-40 bg-white border border-gray-200 rounded-md shadow-lg z-10"
              >
                @for (country of countries; track $index) {
                  <button
                    (click)="selectCountry(country)"
                    class="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
                  >
                    {{ country }}
                  </button>
                }
              </div>
            }
          </div>
          <button
            (click)="logout()"
            class="px-3 py-2 border border-red-500 text-red-500 rounded-md hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-500"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  </nav>`,
})
export class Navbar {
  router = inject(Router);
  private employeeService = inject(EmployeeService);
  private authService = inject(AuthService);

  selectedCountry = this.employeeService.selectedCountry;
  dropdown = false;
  countries: Country[] = ['India', 'USA', 'UK'];

  toggleDropdown() {
    this.dropdown = !this.dropdown;
  }

  selectCountry(country: Country) {
    this.employeeService.setSelectedCountry(country);
    this.dropdown = false;
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
