import { Component, inject, input, OnInit, output } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { EmployeeService } from '../../services/employeeService';
import { getCardBrandMeta } from '../../shared/cardBrand';

@Component({
  selector: 'app-form',
  imports: [ReactiveFormsModule],
  host: {
    class: 'block w-full',
  },
  template: `<form [formGroup]="employeeForm" class="w-full p-2" (ngSubmit)="onSubmit()">
    <div class="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      <div>
        <label class="block font-medium mb-1">First Name</label>
        <input
          type="text"
          formControlName="firstName"
          class="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-indigo-500"
        />
        @if (employeeForm.get('firstName')?.touched && employeeForm.get('firstName')?.invalid) {
          <div class="text-red-600 text-sm mt-1">Required (max 50)</div>
        }
      </div>

      <div>
        <label class="block font-medium mb-1">Last Name</label>
        <input
          type="text"
          formControlName="lastName"
          class="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-indigo-500"
        />
        @if (employeeForm.get('lastName')?.touched && employeeForm.get('lastName')?.invalid) {
          <div class="text-red-600 text-sm mt-1">Required (max 50)</div>
        }
      </div>

      <div>
        <label class="block font-medium mb-1">Building</label>
        <input
          type="text"
          formControlName="building"
          class="w-full border border-gray-300 rounded px-3 py-2"
        />
      </div>

      <div>
        <label class="block font-medium mb-1">Area</label>
        <input
          type="text"
          formControlName="area"
          class="w-full border border-gray-300 rounded px-3 py-2"
        />
      </div>

      <div>
        <label class="block font-medium mb-1">City</label>
        <input
          type="text"
          formControlName="city"
          class="w-full border border-gray-300 rounded px-3 py-2"
        />
      </div>

      <div>
        <label class="block font-medium mb-1">State</label>
        <input
          type="text"
          formControlName="state"
          class="w-full border border-gray-300 rounded px-3 py-2"
        />
      </div>

      <div>
        <label class="block font-medium mb-1">Country</label>
        <input
          type="text"
          formControlName="country"
          class="w-full border border-gray-300 rounded px-3 py-2"
        />
      </div>

      <div>
        <label class="block font-medium mb-1">Job Profile</label>
        <select
          formControlName="jobProfile"
          class="w-full border border-gray-300 rounded px-3 py-2"
        >
          <option value="" disabled>Select Job Profile</option>
          <option value="Intern">Intern</option>
          <option value="Manager">Manager</option>
          <option value="Team Lead">Team Lead</option>
        </select>
        @if (employeeForm.get('jobProfile')?.touched && employeeForm.get('jobProfile')?.invalid) {
          <div class="text-red-600 text-sm mt-1">Required</div>
        }
      </div>

      <div>
        <label class="block font-medium mb-1">Status</label>
        <select formControlName="status" class="w-full border border-gray-300 rounded px-3 py-2">
          <option value="" disabled>Select Status</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
        @if (employeeForm.get('status')?.touched && employeeForm.get('status')?.invalid) {
          <div class="text-red-600 text-sm mt-1">Required</div>
        }
      </div>

      <div>
        <label class="block font-medium mb-1">Salary</label>
        <input
          type="number"
          formControlName="salary"
          class="w-full border border-gray-300 rounded px-3 py-2"
        />
        @if (employeeForm.get('salary')?.touched && employeeForm.get('salary')?.invalid) {
          <div class="text-red-600 text-sm mt-1">Must be positive</div>
        }
      </div>

      <div>
        <label class="block font-medium mb-1">Credit Card</label>
        <div
          class="flex items-center gap-3 rounded-xl border border-gray-300 bg-white px-3 py-2 focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-100"
        >
          <div
            class="flex h-11 w-16 shrink-0 items-center justify-center rounded-lg border text-xs font-bold tracking-wide"
            [class]="creditCardBrand().chipClass"
          >
            {{ creditCardBrand().shortLabel }}
          </div>
          <input
            type="text"
            formControlName="creditCard"
            inputmode="numeric"
            placeholder="Enter card number"
            class="w-full border-0 bg-transparent px-0 py-0 text-sm outline-none focus:ring-0"
          />
        </div>
        <p class="mt-2 text-xs font-medium text-slate-500">
          Detected card: {{ creditCardBrand().label }}
        </p>
        @if (employeeForm.get('creditCard')?.touched && employeeForm.get('creditCard')?.invalid) {
          <div class="text-red-600 text-sm mt-1">16 digits required</div>
        }
      </div>
    </div>

    <div class="mt-8 flex justify-end">
      <button
        type="submit"
        class="w-full md:w-1/3 bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 transition"
      >
        Submit
      </button>
    </div>
  </form>`,
})
export class EmployeeForm implements OnInit {
  employeeForm!: FormGroup;
  readonly employeeData = input<any | null>(null);
  readonly isEditMode = input(false);
  readonly formSubmitted = output<void>();
  private readonly employeeService = inject(EmployeeService);

  creditCardBrand() {
    return getCardBrandMeta(this.employeeForm?.get('creditCard')?.value);
  }

  onSubmit() {
    if (this.employeeForm.invalid) {
      this.employeeForm.markAllAsTouched();
      return;
    }

    const employee = this.employeeForm.getRawValue();
    const successMessage = this.isEditMode()
      ? 'Employee updated successfully.'
      : 'Employee added successfully.';

    if (this.isEditMode()) {
      this.employeeService.updateEmployee(employee);
    } else {
      this.employeeService.addEmployee(employee);
    }

    window.alert(successMessage);
    this.formSubmitted.emit();
  }

  ngOnInit() {
    // console.log('component initialized');
    this.employeeForm = new FormGroup({
      firstName: new FormControl('', [Validators.required, Validators.maxLength(50)]),
      lastName: new FormControl('', [Validators.required, Validators.maxLength(50)]),
      building: new FormControl('', Validators.maxLength(100)),
      area: new FormControl('', Validators.maxLength(100)),
      city: new FormControl('', Validators.maxLength(50)),
      state: new FormControl('', Validators.maxLength(50)),
      country: new FormControl('', Validators.maxLength(50)),
      jobProfile: new FormControl('', [Validators.required]),
      status: new FormControl('', [Validators.required]),
      salary: new FormControl('', [Validators.required, Validators.min(0)]),
      creditCard: new FormControl('', [Validators.required, Validators.pattern(/^\d{16}$/)]),
    });

    const selectedEmployee = this.employeeData();
    if (selectedEmployee) {
      this.employeeForm.patchValue(selectedEmployee);
    }
  }
}
