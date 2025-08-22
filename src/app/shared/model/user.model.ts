export interface DummyUsersData {
  limit: 30;
  skip: 0;
  total: 208;
  users: DummyUserDto[];
}

export interface DummyUserDto {
  id: number;
  image: string;
  firstName: string;
  lastName: string;
  gender: UserGender;
  email: string;
}

export interface UserUi {
  id: number;
  image: string;
  firstName: string;
  lastName: string;
  gender: UserGender;
  email: string;
}

export enum UserGender {
  Female = 'female',
  Male = 'male',
}
