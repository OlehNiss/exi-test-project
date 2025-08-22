import { DummyUserDto, UserGender, UserUi } from '../model/user.model';

export class UsersMapper {
  static fromDummyUserDataToUserUi(dummyUsersData: DummyUserDto[]): UserUi[] {
    return dummyUsersData.map((userData) => ({
      id: userData.id,
      image: userData.image,
      firstName: userData.firstName,
      lastName: userData.lastName,
      gender: userData.gender,
      email: userData.email,
    }));
  }
}
