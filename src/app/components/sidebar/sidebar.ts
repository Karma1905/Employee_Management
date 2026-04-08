import { Component, inject } from "@angular/core";
import { Router } from "@angular/router";

@Component({
  selector: 'app-sidebar',
  template: `<div class="fixed left-0 top-16 z-20 h-[calc(100vh-4rem)] w-64 bg-gray-800 text-white flex flex-col py-6">
    <nav class="flex flex-col space-y-4 px-6">
      <button class="block px-4 py-3 rounded-md hover:bg-gray-700 transition cursor-pointer"
        (click)="router.navigate(['/dashboard'])">
        Dashboard
      </button>

      <button class="block px-4 py-3 rounded-md hover:bg-gray-700 transition cursor-pointer"
        (click)="router.navigate(['/employee'])">
        Employee
      </button>
    </nav>
  </div>`,
})
export class Sidebar {
  router = inject(Router);
}
