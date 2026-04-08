import { Injectable, signal } from "@angular/core";

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly storageKey = 'isAuthenticated';
  isAuthenticated = signal(this.readAuthState());

  login() {
    this.isAuthenticated.set(true);
    localStorage.setItem(this.storageKey, 'true');
    // console.log('storage key:', this.storageKey);
  }

  logout() {
    this.isAuthenticated.set(false);
    localStorage.removeItem(this.storageKey);
  }

  private readAuthState() {
    return localStorage.getItem(this.storageKey) === 'true';
  }
}
