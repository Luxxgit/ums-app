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
//////////NOTA: METTO finalize invece di .pipe (tap()) perchè 
/*tap intercetta il momento esatto in cui arriva la risposta dal server, ma a volte la risposta arriva mentre il server sta ancora chiudendo la transazione sul database.
PROVO finalize (che fa parte sempre di RxJS) si attiva soltanto quando l'intera operazione HTTP si è conclusa e chiusa al 100%. In questo modo siamo sicuri 
al millimetro che il server ha finito il suo lavoro di cancellazione/scrittura, e solo dopo fa partire la campanella usersSubject.next(true) per ricaricare la lista.
finalize TUTTAVIA NON mi risolve il bug per cui la campanella della cancellazione viene inviata prima che il server abbia completato il delete e quindi 
mi appare ancora l'utente cancellato e devo cancellare una seconda volta per toglierlo!!*/

//Il Service fa la cancellazione.
//Appena ha fatto, grida nel megafono: this.usersSubject.next(true); (cioè: "Mando un true a tutti!").
//La lista (quindi passo a users-list.component.ts), che era lì in ascolto (.subscribe(res => ...)), 
//sente arrivare quel true, lo chiama res, vede che è vero, e si ricarica!}