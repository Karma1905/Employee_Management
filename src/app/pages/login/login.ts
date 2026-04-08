  import { Component, inject } from "@angular/core";
  import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
  import { Router, RouterLink } from "@angular/router";
  import { AuthService } from "../../services/authService";

  @Component({
    selector: 'app-login',
    imports: [ReactiveFormsModule],
    template: `<div class="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
      <div class="text-center mb-8">
        <h1 class="text-3xl font-bold text-slate-800">Welcome Back</h1>
        <p class="text-slate-500 mt-2">Please enter your details to sign in</p>
      </div>

      <form class="space-y-6" [formGroup]="loginFormModel" (ngSubmit)="loginForm()">
        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1">Username</label>
          <input
            type="text"
            placeholder="John Doe"
            class="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
            formControlName="username"
          />
        </div>

        <div>
          <div class="flex justify-between mb-1">
            <label class="text-sm font-medium text-slate-700">Password</label>
          </div>
          <input
            placeholder="••••••••"
            class="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
            formControlName="password"
            [type]="showPassword ? 'text' : 'password'"
          />
          <label class="inline-flex items-center mt-2 cursor-pointer">
            <input
              type="checkbox"
              class="w-4 h-4 text-indigo-600 bg-slate-100 border-slate-200 rounded focus:ring-indigo-600 focus:ring-2"
              (change)="passwordVisible()"
            />
            <span class="ml-2 text-sm text-slate-600 select-none">Show password</span>
          </label>
        </div>

        <button type="submit" appButton class="w-full py-2 bg-black text-white hover:bg-gray-800">
          Sign In
        </button>
        <p>Just hit the login the form is prefilled</p>
      </form>
    </div>`,
    host: {
      class: 'min-h-screen flex items-center justify-center bg-slate-100 p-4',
    },
  })
  export class Login {
    showPassword = false;
    private authService = inject(AuthService);

    

    passwordVisible() {
      this.showPassword = !this.showPassword;
    }

    private form = inject(FormBuilder);

    loginFormModel = this.form.nonNullable.group({
      username: ['John Doe', [Validators.required, Validators.minLength(3)]],
      password: ['123456', [Validators.required, Validators.minLength(6)]],
    });

  getError(controlName: 'username' | 'password'): string {
    const control = this.loginFormModel.get(controlName);

    if (!control) return '';

    if (control.hasError('required')) {
      return `${controlName} is required`;
    }

    if (control.hasError('minlength')) {
      const min = control.getError('minlength').requiredLength;
      return `${controlName} must be at least ${min} characters`;
    }

    return '';
  }


    router = inject(Router);

    loginForm() {
      const username = this.loginFormModel.get('username');
      const password = this.loginFormModel.get('password');

      if (username?.hasError('required')) {
        alert('Username is required.');
        return;
      }

      if (username?.hasError('minlength')) {
        alert('Username must be at least 3 characters long.');
        return;
      }

      if (password?.hasError('required')) {
        alert('Password is required.');
        return;
      }

      if (password?.hasError('minlength')) {
        alert('Password must be at least 6 characters long.');
        return;
      }

      this.authService.login();
      this.router.navigate(['/dashboard']);
    }
  }
