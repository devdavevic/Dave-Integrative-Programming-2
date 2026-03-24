import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface User {
  username: string;
  password: string;
  type: 'admin' | 'user';
  email?: string;
}

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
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
    if (
      this.newUsername === '' ||
      this.newPassword === '' ||
      this.repeatPassword === '' ||
      this.email === ''
    ) {
      alert('Please fill in all fields');
      return;
    }

    if (this.newPassword !== this.repeatPassword) {
      alert('Passwords do not match');
      return;
    }

    const existingUser = this.userList.find(
      user => user.username === this.newUsername
    );

    if (existingUser) {
      alert('Username already exists');
      return;
    }

    this.userList.push({
      username: this.newUsername,
      password: this.newPassword,
      type: 'user',
      email: this.email
    });

    alert('User registered successfully');

    // Clear fields
    this.newUsername = '';
    this.newPassword = '';
    this.repeatPassword = '';
    this.email = '';
  }

  logout() {
    this.showDashboard = false;
    this.username = '';
    this.password = '';
    this.currentUser = '';
    this.isLoginSuccessful = false;
  }
}