import { HttpClient, HttpClientCommonOptions } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, finalize, Observable, Subject, tap } from 'rxjs';
import { environment } from '../../environments/environment';

export interface User {
  id: number;
  name: string;
  lastName: string;
  fiscalCode: string;
  phone: string;
  province: string;
  email: string;
}
@Injectable(
  { providedIn: 'root' }
)
export class UserService {
  
  apiUrl = environment.API_USER_URL; // AGGIUNTO QUANDO SU IMPORT E GETUSERS CON CHIAMATA HTTP!!

  userDeleted = new Subject<User>();
  userUpdated = new Subject<User>();
  userCreated = new Subject<User>();

  public usersSubject = new BehaviorSubject<boolean>(false); 

  users: User[] = []; 

  constructor(private http: HttpClient) {
    this.usersSubject.next(true);
  }
  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl);
  }

  getUser(id: number): Observable<User | null>  {
    return this.http.get<User>(this.apiUrl + '/' + id) 

  }

  deleteUser(user: User): Observable<void> {
    return this.http.delete<void>(this.apiUrl + '/' + user.id)
    .pipe(
      tap(() => {
        this.usersSubject.next(true);
      })
    )
  }

  updateUser(user: User): Observable<User> {
    return this.http.put<User>(this.apiUrl + '/' + user.id, user).pipe(
      tap(() => {
        this.usersSubject.next(true);
      })
    )
  }

  createUser(user: User): Observable<User> {
    return this.http.post<User>(this.apiUrl, user).pipe(
      tap(() => {
        this.usersSubject.next(true);
      })
    )

  }
}
