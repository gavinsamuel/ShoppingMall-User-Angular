import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
    selector: 'app-login',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './login.html',
    styleUrl: './login.css'
})
export class Login {
    private authService = inject(AuthService);
    private router = inject(Router);

    username = '';
    password = '';
    error = signal<string | null>(null);

    onLogin() {
        if (this.authService.login(this.username, this.password)) {
            this.router.navigate(['/']);
        } else {
            this.error.set('Invalid username or password');
        }
    }
}
