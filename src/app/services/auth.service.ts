import { Injectable, signal } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    isLoggedIn = signal(localStorage.getItem('isLoggedIn') === 'true');

    login(user: string, pass: string): boolean {
        if (user === 'gavin' && pass === 'gavin1031') {
            this.isLoggedIn.set(true);
            localStorage.setItem('isLoggedIn', 'true');
            return true;
        }
        return false;
    }

    logout() {
        this.isLoggedIn.set(false);
        localStorage.removeItem('isLoggedIn');
    }
}
