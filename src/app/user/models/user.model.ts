// =========================
// OOP CONCEPT 1: ABSTRACTION
// Abstract class defining common structure
// =========================
export abstract class Person {
  constructor(
    public username: string,
    public password: string,
    public email: string
  ) {}

  abstract getRole(): string;
}

// =========================
// OOP CONCEPT 2: INHERITANCE
// AdminUser and RegularUser inherit Person
// =========================
export class AdminUser extends Person {
  private type: 'admin' = 'admin'; // Encapsulation

  getRole(): string { // Method
    return this.type;
  }
}

export class RegularUser extends Person {
  private type: 'user' = 'user'; // Encapsulation

  getRole(): string { // Method
    return this.type;
  }
}

// =========================
// OOP CONCEPT 7: INTERFACE for type safety
// =========================
export interface IUserModel {
  username: string;
  password: string;
  email: string;
  type: 'admin' | 'user';
}