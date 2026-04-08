import { Component } from "@angular/core";
import { RouterOutlet } from "@angular/router";
import { Navbar } from "./components/navbar/navbar";
import { Sidebar } from "./components/sidebar/sidebar";

@Component({
  selector: 'app-mainlayout',
  imports: [Navbar, RouterOutlet, Sidebar],
  template: `<div class="min-h-screen bg-slate-100">
    <app-navbar />
    <app-sidebar />

    <main class="ml-64 min-h-screen px-6 pb-6 pt-[5.5rem]">
      <div class="flex min-h-[calc(100vh-5.5rem)]">
        <router-outlet />
      </div>
    </main>
  </div>`,
})
export class Mainlayout {}
