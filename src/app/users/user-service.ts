import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, finalize, Observable, Subject, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import { AuthService } from '../services/auth.service';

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

  constructor(private http: HttpClient, private auth:AuthService) {
    this.usersSubject.next(true);
  }
  
  apiUrl = environment.API_USER_URL; // AGGIUNTO QUANDO SU IMPORT E GETUSERS CON CHIAMATA HTTP!!

  userDeleted = new Subject<User>();
  userUpdated = new Subject<User>();
  userCreated = new Subject<User>();

  public usersSubject = new BehaviorSubject<boolean>(false); 

  // Questo metodo fa una cosa fondamentale: prepara il "passaporto" che Angular deve allegare alle chiamate HTTP
  // quando vuole parlare con una rotta protetta del backend.
  //UNA VOLTA MESSO L'INTERCEPTOR, POSSO RIPULIRE
  /*protected getAuthHeaders () {
    const token = this.auth.getToken();//vedi da auth-service: prende il token dal localStorage//Passo header dopo this.apiUrl nelle chiamate qui sotto.
    return new HttpHeaders({
      Authorization: `Bearer ${token}`
    })
  }*/

  users: User[] = []; 

  getUsers(): Observable<User[]> {
    //return this.http.get<User[]>(this.apiUrl, {headers: this.getAuthHeaders()});
    //UNA VOLTA MESSO L'INTERCEPTOR, POSSO RIPULIRE LE CHIAMATE DALLA PARTE {headers:......}
    return this.http.get<User[]>(this.apiUrl);
  }

  getUser(id: number): Observable<User | null>  {
    return this.http.get<User>(this.apiUrl + '/' + id) 

  }

  deleteUserHttp(user: User): Observable<void> {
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
