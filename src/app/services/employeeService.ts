import { computed, Injectable, signal } from "@angular/core";

export type Country = 'India' | 'USA' | 'UK';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  employees = signal<any[]>([]);
  selectedCountry = signal<Country>(this.loadSelectedCountry());
  currencyConfig = computed(() => {
    const country = this.selectedCountry();

    if (country === 'USA') {
      return { currency: 'USD', rate: 83.12 };
    }

    if (country === 'UK') {
      return { currency: 'GBP', rate: 105.48 };
    }

    return { currency: 'INR', rate: 1 };
  });

  constructor() {
    this.loadEmployees();
  }
  loadEmployees() {
    const data = localStorage.getItem('employees');
    
    // console.log('raw data:', this.employees);

    this.employees.set(data ? JSON.parse(data) : []);
    
    // console.log('Parsed list:', this.employees);

  }

  addEmployee(employee: any) {
    this.employees.update((currentEmployees) => {
      const updatedEmployees = [...currentEmployees, employee];
      localStorage.setItem('employees', JSON.stringify(updatedEmployees));

      // console.log('Employee added', employee);
      
      return updatedEmployees;
    });
  }

  deleteEmployee(creditCard: string) {
    this.employees.update((currentEmployees) => {
      const updatedEmployees = currentEmployees.filter((emp) => emp.creditCard !== creditCard);

      localStorage.setItem('employees', JSON.stringify(updatedEmployees));
      
      // console.log('Employee deleted ', creditCard);
      return updatedEmployees;
    });
  }

  updateEmployee(updatedEmployee: any) {
    this.employees.update((currentEmployees) => {
      const updatedEmployees = currentEmployees.map((emp) =>
        emp.creditCard === updatedEmployee.creditCard ? updatedEmployee : emp,
      );

      localStorage.setItem('employees', JSON.stringify(updatedEmployees));
      return updatedEmployees;
    });
  }

  toggleEmployeeStatus(creditCard: string) {
    this.employees.update((currentEmployees) => {
      const updatedEmployees = currentEmployees.map((emp) => {
        if (emp.creditCard !== creditCard) {
          return emp;
        }

        return {
          ...emp,
          status: emp.status === 'Active' ? 'Inactive' : 'Active',
        };
      });

      localStorage.setItem('employees', JSON.stringify(updatedEmployees));
      return updatedEmployees;
    });
  }

  setSelectedCountry(country: Country) {
    this.selectedCountry.set(country);
    localStorage.setItem('selectedCountry', country);
  }

  formatSalary(amount: number | string) {
    const numericAmount = Number(amount) || 0;
    const { currency, rate } = this.currencyConfig();
    const convertedAmount = numericAmount / rate;

    return new Intl.NumberFormat(undefined, {
      style: 'currency',
      currency,
      maximumFractionDigits: 2,
    }).format(convertedAmount);
  }

  private loadSelectedCountry(): Country {
    const storedCountry = localStorage.getItem('selectedCountry');

    if (storedCountry === 'India' || storedCountry === 'USA' || storedCountry === 'UK') {
      return storedCountry;
    }

    return 'India';
  }
}
