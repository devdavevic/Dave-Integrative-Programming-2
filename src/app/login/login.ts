import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';

interface User {
  username: string;
  password: string;
  type: 'admin' | 'user';
  email?: string;
}

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {

  username: string = '';
  password: string = '';
  isLoginSuccessful: boolean = false;
  isAdmin: boolean = false;
  currentUser: string = '';
  result: string = '';
  showDashboard: boolean = false;

  // Sign up fields
  newUsername: string = '';
  newPassword: string = '';
  repeatPassword: string = '';
  email: string = '';

  // Example users
  userList: User[] = [
    { username: 'admin', password: '1234567', type: 'admin', email: 'admin@gmail.com' },
    { username: 'user', password: '123', type: 'user', email: 'user@gmail.com' }
  ];

  signupForm = new FormGroup({
    newUsername: new FormControl('', Validators.required),
    email: new FormControl('', [Validators.required, Validators.email]),
    newPassword: new FormControl('', [Validators.required, Validators.minLength(6)]),
    repeatPassword: new FormControl('', Validators.required)
  });

  validateLogin() {
    const loggedInUser = this.userList.find(
      user => user.username === this.username && user.password === this.password
    );

    if (loggedInUser) {
      this.isLoginSuccessful = true;
      this.currentUser = loggedInUser.username;
      this.isAdmin = loggedInUser.type === 'admin';
      this.showDashboard = true;
      this.result = '';
    } else {
      this.isLoginSuccessful = false;
      this.isAdmin = false;
      this.result = 'Invalid username or password!';
    }
  }

registerUser() {

  if (this.signupForm.invalid) {
    this.signupForm.markAllAsTouched();
    return;
  }

  const username = this.signupForm.value.newUsername ?? '';
  const email = this.signupForm.value.email ?? '';
  const password = this.signupForm.value.newPassword ?? '';
  const repeatPassword = this.signupForm.value.repeatPassword ?? '';

  if (password !== repeatPassword) {
    alert('Passwords do not match');
    return;
  }

  const existingUser = this.userList.find(
    user => user.username === username
  );

  if (existingUser) {
    alert('Username already exists');
    return;
  }

  this.userList.push({
    username: username,
    password: password,
    type: 'user',
    email: email
  });

  alert('User registered successfully');

  this.signupForm.reset();
}

  logout() {
    this.showDashboard = false;
    this.username = '';
    this.password = '';
    this.currentUser = '';
    this.isLoginSuccessful = false;
  }
}