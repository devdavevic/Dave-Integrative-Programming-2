import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { IUserModel, RegularUser } from '../user/models/user.model';
import { UserService } from '../user/services/user';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  username = '';
  password = '';
  isLoginSuccessful = false;
  isAdmin = false;
  currentUser = '';
  result = '';
  showDashboard = false;
  isSearching = false;
  searchError: string = '';

  editIndex: number | null = null;

  userList: IUserModel[] = [];
  filteredUserList: IUserModel[] = []; // <-- new filtered array

  signupForm = new FormGroup({
    newUsername: new FormControl('', Validators.required),
    email: new FormControl('', [Validators.required, Validators.email]),
    newPassword: new FormControl('', [Validators.required, Validators.minLength(6)]),
    repeatPassword: new FormControl('', Validators.required)
  });

  // Pagination
  searchTerm: string = '';
  currentPage: number = 1;
  itemsPerPage: number = 2;

  constructor(private userService: UserService) {
    this.userService.users$.subscribe(users => {
      this.userList = users;
      this.filteredUserList = [...this.userList]; // initialize filtered list
      this.currentPage = 1;
    });
  }

  validateLogin() {
    const loggedInUser = this.userService.validateLogin(this.username, this.password);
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

    const newUser: IUserModel = new RegularUser(username, password, email) as any;
    const userObj: IUserModel = {
      username: newUser.username,
      password: newUser.password,
      email: newUser.email,
      type: 'user'
    };

    if (this.editIndex !== null) {
      this.userService.updateUser(this.editIndex, userObj);
      this.editIndex = null;
      alert('User updated successfully');
    } else {
      this.userService.addUser(userObj);
      alert('User registered successfully');
    }

    this.signupForm.reset();
    this.searchTerm = '';
    this.filteredUserList = [...this.userList]; // reset filtered list
  }

editUser(user: IUserModel) {
  const index = this.userList.indexOf(user); // find real index in main list
  if (index === -1) return;

  const u = this.userList[index];
  this.signupForm.patchValue({
    newUsername: u.username,
    email: u.email,
    newPassword: u.password,
    repeatPassword: u.password
  });
  this.editIndex = index;
}

deleteUser(user: IUserModel) {
  const index = this.userList.indexOf(user);
  if (index === -1) return;

  this.userService.deleteUser(index);
  this.filteredUserList = [...this.userList]; // update filtered list after deletion
}

  // ------------------ SEARCH FUNCTION ------------------
search() {
  const term = this.searchTerm.trim().toLowerCase();

  if (!term) {
    this.filteredUserList = [...this.userList];
    this.searchError = '';
  } else {
    this.filteredUserList = this.userList.filter(user =>
      user.username.toLowerCase().includes(term)
    );

    this.searchError = this.filteredUserList.length === 0 ? 'User not found!' : '';
  }

  this.currentPage = 1; // reset page to first page of filtered results
}
  // PAGINATION
get paginatedUsers(): IUserModel[] {
  const term = this.searchTerm.trim().toLowerCase();

  if (term) {
    // SEARCH MODE: show all filtered users on one page
    return this.filteredUserList;
  }

  // NORMAL PAGINATION
  const start = (this.currentPage - 1) * this.itemsPerPage;
  return this.filteredUserList.slice(start, start + this.itemsPerPage);
} 

get totalPages(): number {
  return Math.max(1, Math.ceil(this.filteredUserList.length / this.itemsPerPage));
}

  goToPage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }

  trackByIndex(index: number, item: IUserModel) {
    return item.username;
  }

  logout() {
    this.showDashboard = false;
    this.username = '';
    this.password = '';
    this.currentUser = '';
    this.isLoginSuccessful = false;
  }
}