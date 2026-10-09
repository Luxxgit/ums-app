import { HttpClient, HttpClientCommonOptions } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';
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
  // SVUOTATO ARRAY UTENTI PERCHè I DATI SARANNO PRESI DINAMICAMENTE -> nel costruttore iniettiamo il client http!!!
  // correggere anche in users-list: anche li richiamato this.users = this.userService.getUsers()!!
  users: User[] = []; 
  //getUsers(): User[] {
  //NOTA http di angular ritorna un Observable!!! Ricorda di importare su da RxJS
  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl); //tipizzo dopo get cosi non mi dà errore dicendo che non identifica come observable
  }
  getUser(id: number): User | null {
    const idx = this.users.findIndex(ele => ele.id === id);
    if (idx === -1) {
      return null;
    }
    return { ...this.users[idx] }
  }
  constructor(private http: HttpClient) { ///// NOTA: INIETTO HTTPCLIENT!!!!!!!! oppure: private http = inject(HttpClient);
  }
  deleteUser(user: User) {
    this.users = this.users.filter(ele => ele.id !== user.id);
  }
  updateUser(user: User): boolean {
    const idx = this.users.findIndex(ele => ele.id === user.id);
    if (idx === -1) {
      return false
    }
    this.users[idx] = { ...user };
    return true;
  }
  createUser(user: User): boolean {
    const idx = this.users.findIndex(ele => ele.email === user.email);
    if (idx !== -1) {
      return false;
    }
    user.id = this.users.length + 1;
    this.users.push(user);
    return true;
  }
}