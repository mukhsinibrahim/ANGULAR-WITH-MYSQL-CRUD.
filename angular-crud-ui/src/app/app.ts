import { Component } from '@angular/core';
import { UsersComponent } from './components/users/users';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [UsersComponent],
  template: `
    <main>
      <h1>Angular + MySQL CRUD</h1>
      <app-users />
    </main>
  `,
})
export class App {}