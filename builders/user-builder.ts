import { User } from '../models/user';

export class UserBuilder {
  static build(id: number, username: string): User {
    return {
      id, username, firstName: 'API', lastName: 'Tester',
      email: `${username}@example.test`, password: 'DemoPass123!',
      phone: '9000000000', userStatus: 1
    };
  }
}