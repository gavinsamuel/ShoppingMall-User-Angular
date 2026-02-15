import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { UserService, User } from '../../services/user.service';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css',
})
export class UserList implements OnInit {
  private userService = inject(UserService);
  users = signal<User[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.loading.set(true);
    this.userService.getUsers().subscribe({
      next: (data) => {
        this.users.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Error fetching users:', err);
        this.error.set('Failed to load users. Please ensure the backend server is reachable.');
        this.loading.set(false);

        // Fallback for demonstration if backend is not running
        this.users.set([
          { userId: 1, name: 'Gavin', email: 'gavin@gmail.com', role: 'CUSTOMER' },
          { userId: 3, name: 'Peter Parker', email: 'peterparker@columbia.edu', role: 'CUSTOMER' },
          { userId: 4, name: 'Steve Rogers', email: 'steve@avengers.world', role: 'CUSTOMER' },
          { userId: 6, name: 'Ben Tennyson', email: 'bentennyson@gmail.com', role: 'CUSTOMER' }
        ]);
      }
    });
  }

  deleteUser(id?: number) {
    if (!id) return;
    if (confirm('Are you sure you want to delete this user?')) {
      this.userService.deleteUser(id).subscribe({
        next: () => {
          this.users.update(prev => prev.filter(u => u.userId !== id));
        },
        error: (err) => {
          console.error('Error deleting user:', err);
          alert('Failed to delete user.');
        }
      });
    }
  }
}
