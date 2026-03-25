import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { IUserModel, AdminUser, RegularUser } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  // =========================
  // OOP CONCEPT 5: OBJECT
  // Using objects from classes
  // =========================
  private users: IUserModel[] = [
    new AdminUser('admin', '1234567', 'admin@gmail.com'),
    new RegularUser('user', '123', 'user@gmail.com')
  ].map(u => ({
    username: u.username,
    password: u.password,
    email: u.email,
    type: u.getRole() as 'admin' | 'user'
  }));

  // Observable to track user list
  private usersSubject: BehaviorSubject<IUserModel[]> = new BehaviorSubject(this.users);
  users$: Observable<IUserModel[]> = this.usersSubject.asObservable();

  addUser(user: IUserModel) {
    this.users.push(user);
    this.usersSubject.next(this.users);
  }

  updateUser(index: number, user: IUserModel) {
    this.users[index] = user;
    this.usersSubject.next(this.users);
  }

  deleteUser(index: number) {
    this.users.splice(index, 1);
    this.usersSubject.next(this.users);
  }

  validateLogin(username: string, password: string): IUserModel | undefined {
    return this.users.find(u => u.username === username && u.password === password);
  }
}