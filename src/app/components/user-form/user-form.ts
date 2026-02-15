import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { UserService, User } from '../../services/user.service';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './user-form.html',
  styleUrl: './user-form.css',
})
export class UserForm implements OnInit {
  private fb = inject(FormBuilder);
  private userService = inject(UserService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  userForm: FormGroup;
  isEditMode = signal(false);
  userId = signal<number | null>(null);
  submitting = signal(false);

  constructor() {
    this.userForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      role: ['CUSTOMER', Validators.required]
    });
  }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode.set(true);
      this.userId.set(+id);
      this.loadUser(+id);
      // Password is not required when editing
      this.userForm.get('password')?.clearValidators();
      this.userForm.get('password')?.updateValueAndValidity();
    }
  }

  loadUser(id: number) {
    this.userService.getUserById(id).subscribe({
      next: (user) => {
        this.userForm.patchValue({
          name: user.name,
          email: user.email,
          role: user.role
        });
      },
      error: (err) => {
        console.error('Error loading user:', err);
        // Fallback for demo
        if (id === 1) {
          this.userForm.patchValue({ name: 'Gavin', email: 'gavin@gmail.com', role: 'CUSTOMER' });
        }
      }
    });
  }

  onSubmit() {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }

    this.submitting.set(true);
    const userData: User = this.userForm.value;

    if (this.isEditMode()) {
      this.userService.updateUser(this.userId()!, userData).subscribe({
        next: () => this.router.navigate(['/']),
        error: (err) => {
          console.error('Error updating user:', err);
          this.submitting.set(false);
          alert('Update failed. Please check your connection and try again.');
        }
      });
    } else {
      this.userService.createUser(userData).subscribe({
        next: () => this.router.navigate(['/']),
        error: (err) => {
          console.error('Error creating user:', err);
          this.submitting.set(false);
          alert('Creation failed. Please check your connection and try again.');
        }
      });
    }
  }
}
