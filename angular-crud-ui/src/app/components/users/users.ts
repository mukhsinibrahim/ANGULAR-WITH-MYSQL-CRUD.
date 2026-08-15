import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { UserService } from '../../services/user';
import { User, UserInput } from '../../models/user';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container">
      <h2>User CRUD</h2>

      <p *ngIf="message" class="message">{{ message }}</p>

      <form (ngSubmit)="save()">
        <div>
          <label>Name</label>
          <input
            type="text"
            name="name"
            [(ngModel)]="form.name"
            placeholder="Enter name"
            required
          />
        </div>

        <div>
          <label>Email</label>
          <input
            type="email"
            name="email"
            [(ngModel)]="form.email"
            placeholder="Enter email"
            required
          />
        </div>

        <button type="submit">
          {{ editingId ? 'Update User' : 'Create User' }}
        </button>

        <button type="button" (click)="resetForm()">
          Cancel
        </button>
      </form>

      <hr />

      <h3>User List</h3>

      <p *ngIf="users.length === 0">No users found.</p>

      <table *ngIf="users.length > 0">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          <tr *ngFor="let user of users">
            <td>{{ user.id }}</td>
            <td>{{ user.name }}</td>
            <td>{{ user.email }}</td>
            <td>
              <button (click)="editUser(user)">Edit</button>
              <button (click)="deleteUser(user.id)">Delete</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  `,
  styles: [
    `
      .container {
        max-width: 800px;
        margin: auto;
        padding: 20px;
        font-family: Arial, sans-serif;
      }

      form {
        margin-bottom: 20px;
      }

      label {
        display: block;
        margin-bottom: 5px;
      }

      input {
        width: 100%;
        padding: 8px;
        margin-bottom: 10px;
      }

      button {
        padding: 8px 12px;
        margin-right: 8px;
        cursor: pointer;
      }

      table {
        width: 100%;
        border-collapse: collapse;
      }

      th,
      td {
        border: 1px solid #ddd;
        padding: 10px;
        text-align: left;
      }

      th {
        background: #f4f4f4;
      }

      .message {
        padding: 10px;
        background: #eef;
        border: 1px solid #ccf;
      }
    `
  ]
})
export class UsersComponent implements OnInit {
  users: User[] = [];
  form: UserInput = {
    name: '',
    email: ''
  };

  editingId: number | null = null;
  message = '';

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.userService.getAllUsers().subscribe({
      next: (user: User[]) => {
        this.users = user;
      },
      error: () => {
        this.message = 'Failed to load users. Make sure the backend is running.';
      }
    });
  }

  save(): void {
    if (!this.form.name || !this.form.email) {
      this.message = 'Name and email are required.';
      return;
    }

    if (this.editingId) {
      this.updateUser();
    } else {
      this.createUser();
    }
  }

  createUser(): void {
    this.userService.createUser(this.form).subscribe({
      next: () => {
        this.message = 'User created successfully.';
        this.loadUsers();
        this.resetForm();
      },
      error: (error: { error: { error: string; }; }) => {
        this.message =
          error.error?.error || 'Failed to create user.';
      }
    });
  }

  updateUser(): void {
    if (!this.editingId) {
      return;
    }

    this.userService.updateUser(this.editingId, this.form).subscribe({
      next: () => {
        this.message = 'User updated successfully.';
        this.loadUsers();
        this.resetForm();
      },
      error: (error: { error: { error: string; }; }) => {
        this.message =
          error.error?.error || 'Failed to update user.';
      }
    });
  }

  editUser(user: User): void {
    this.editingId = user.id;
    this.form = {
      name: user.name,
      email: user.email
    };
  }

  deleteUser(id: number): void {
    const confirmed = window.confirm('Are you sure you want to delete this user?');

    if (!confirmed) {
      return;
    }

    this.userService.deleteUser(id).subscribe({
      next: () => {
        this.message = 'User deleted successfully.';
        this.loadUsers();
        this.resetForm();
      },
      error: () => {
        this.message = 'Failed to delete user.';
      }
    });
  }

  resetForm(): void {
    this.editingId = null;
    this.form = {
      name: '',
      email: ''
    };
  }
}