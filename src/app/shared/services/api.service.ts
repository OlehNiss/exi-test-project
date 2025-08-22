import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, from, map, of, tap } from 'rxjs';
import { DummyUsersData } from '../model/user.model';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  // constructor(private http: HttpClient) {}

  getUsersList(): Observable<DummyUsersData> {
    return from(fetch('https://dummyjson.com/users').then((res) => res.json()));
    // TODO: check
    // return this.http.get<any>('https://dummyjson.com/users');
  }
}
