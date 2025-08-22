import {
  patchState,
  signalStore,
  withComputed,
  withMethods,
  withProps,
  withState,
} from '@ngrx/signals';
import { ApiService } from '../services/api.service';
import { computed, inject } from '@angular/core';
import { switchMap, tap } from 'rxjs';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { UsersMapper } from '../mapper/user.mapper';
import { DummyUsersData, UserGender, UserUi } from '../model/user.model';

type UsersStoreState = {
  usersList: UserUi[];
  isLoading: boolean;
  filter: { query: string; order: 'asc' | 'desc' };
};

const initialState: UsersStoreState = {
  usersList: [],
  isLoading: false,
  filter: { query: '', order: 'asc' },
};

export const UsersStore = signalStore(
  withState(initialState),
  withProps(() => ({
    _apiService: inject(ApiService),
  })),
  withComputed((store) => ({
    femaleUsers: computed(() => store.usersList().filter((i) => (i.gender = UserGender.Female))),
    maleUsers: computed(() => store.usersList().filter((i) => (i.gender = UserGender.Male))),
  })),
  withMethods((store) => {
    const getUserList = rxMethod<void>(
      switchMap(() =>
        store._apiService.getUsersList().pipe(
          tap((usersData: DummyUsersData) => {
            console.log('usersData', usersData);
            patchState(store, (state) => ({
              ...state,
              usersList: UsersMapper.fromDummyUserDataToUserUi(usersData.users),
            }));
          })
        )
      )
    );

    return {
      getUserList,
    };
  })
);
