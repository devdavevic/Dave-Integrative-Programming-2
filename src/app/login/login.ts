import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface User {
  username: string;
  password: string;
  type: 'admin' | 'user';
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

  // Example users
  userList: User[] = [
    { username: 'admin', password: '1234567', type: 'admin' },
    { username: 'user', password: '123', type: 'user' }
  ];

  constructor() {}

  validateLogin() {
    const loggedInUser = this.userList.find(
      user => user.username === this.username && user.password === this.password
    );

    if (loggedInUser) {
      this.isLoginSuccessful = true;
      this.currentUser = loggedInUser.username;
      this.isAdmin = loggedInUser.type === 'admin';
      this.showDashboard = true;

    } else {
      this.isLoginSuccessful = false;
      this.isAdmin = false;
      this.result = 'Invalid username or password!';
    }
  }

    logout() {
    this.showDashboard = false;
    this.username = '';
    this.password = '';
    this.currentUser = '';
    this.isLoginSuccessful = false;
  }

  
}