# UMS — User Management System (Angular + NestJS)

Applicazione gestionale full-stack per la gestione degli utenti con operazioni CRUD complete, autenticazione tramite token JWT e cookie `httpOnly`, protezione delle rotte e interfaccia responsive.

**Live Demo (Frontend):** [https://ums-app-delta.vercel.app/](https://ums-app-delta.vercel.app/)  
**Repository GitHub:** [https://github.com/Luxxgit/ums-app](https://github.com/Luxxgit/ums-app)  
**API Backend:** [https://nest-ums-app.onrender.com/](https://nest-ums-app.onrender.com/)

> ⚠️ **Nota sul primo avvio (Cold Start):** Il backend su **Render** e il database **PostgreSQL** su **Neon** girano su piani gratuiti: al primo accesso dopo un periodo di inattività possono servire **15–30 secondi** per riattivare i servizi. Una volta avviati, la navigazione è immediata.

---

## Architettura e Funzionalità

### Frontend — Angular
- **Struttura del progetto:** nato con supporto **SSR** e organizzato con **NgModule** classici (gestione a moduli tradizionale).
- **Autenticazione, Interceptor e Form:**
  - Form di **Login** e **Logout** realizzati con **Reactive Forms**.
  - Form per **creazione e modifica utente** realizzati con **Template-Driven Forms**.
  - Implementazione di un **doppio meccanismo di sessione** (a scopo didattico/sperimentale): salvataggio del token **JWT** in `localStorage` (letto dal body della risposta) affiancato alla gestione tramite **Cookie `httpOnly`** impostato dal backend nell'header `Set-Cookie`, con utilizzo di **HTTP Interceptor** per le richieste autenticate.
- **Protezione delle rotte:** guard funzionale `CanActivateFn` (`activateUsersFnGuard` con `ActivatedRouteSnapshot` e `RouterStateSnapshot`) per proteggere l'accesso alle rotte riservate come `/users`.
- **Collegamento al backend:** configurato tramite `environment` verso `https://nest-ums-app.onrender.com/users` e `https://nest-ums-app.onrender.com/auth/`.
- **Gestione Utenti (CRUD) e UI:**
  - Vista principale `/users` aggiornata dopo ogni operazione di creazione, modifica o eliminazione.
  - Campi visualizzati per ciascun utente: **ID** (univoco autoincrementante), **Name**, **Lastname**, **Email**, **Fiscal Code**, **Phone** e **Provincia**, con azioni rapide per **Dettaglio**, **Modifica** ed **Eliminazione**.
  - Logo dedicato, grafica pulita da gestionale e layout responsive: tabella su desktop e **card verticali** su mobile.

### Backend — NestJS
- **Struttura modulare, DTO e Interceptor:** organizzazione a moduli con **Controller**, **Service**, **Interceptor**, **DTO** (`RegisterDto`, `LoginDto`, `CreateUserDto`, `UpdateUserDto`, `UserDto`) e **Entity** (**TypeORM**) collegata a **PostgreSQL** su **Neon** (con supporto **MySQL** in sviluppo locale).
- **Autenticazione e Guard:**
  - `AuthController`: `POST /auth/register` e `POST /auth/login`, con restituzione del token nel payload JSON e impostazione contestuale del cookie `jwt` (`httpOnly`, `secure`, `maxAge`) tramite `Set-Cookie` e CORS con `credentials: true`.
  - `UsersController` protetto da **`JwtAuthGuard`** (`@UseGuards(JwtAuthGuard)`):
    - `GET /users` — elenco utenti (`UserDto[]`)
    - `GET /users/:id` — dettaglio singolo utente (`ParseIntPipe`)
    - `POST /users` — creazione utente (`CreateUserDto`)
    - `POST /users/bulk` — inserimento multiplo utenti (`CreateUserDto[]`)
    - `PUT /users/:id` — aggiornamento utente (`UpdateUserDto`)
    - `DELETE /users/:id` — eliminazione utente
- **Variabili d'ambiente (`.env`):** gestione centralizzata tramite `ConfigService` per database (`DATABASE_HOST`, `DATABASE_PORT`, `DATABASE_USER`, `DATABASE_PASSWORD`, `DATABASE_ROOT_PASSWORD`, `DATABASE_NAME`, `DATABASE_TYPE`, `DATABASE_DEBUG`), servizio/CORS (`PORT`, `CORS_ORIGIN`, `CORS_METHODS`, `DISABLE_AUTH_FOR_TEST`), JWT e cookie (`JWT_SECRET`, `JWT_EXPIRES_IN`, `SECURE_COOKIE`, `TTL_COOKIE`). *(I riferimenti diretti e le credenziali del database non sono esposti pubblicamente.)*

---

## Stack Tecnologico

- **Frontend:** Angular 22 (SSR, NgModule, Reactive Forms, Template-Driven Forms, Functional Route Guards, HTTP Interceptor), TypeScript, HTML5, CSS3
- **Backend:** NestJS, TypeORM, JWT (`JwtAuthGuard`), Cookie (`httpOnly`), Interceptor, DTO, Entities
- **Database:** PostgreSQL (Neon) / MySQL (sviluppo locale)
- **Deploy:** Vercel (Frontend), Render (Backend), Neon (Database)

---

## Avvio in locale

### Frontend (Angular)
```bash
git clone git clone https://github.com/Luxxgit/ums-app.git
cd ums-app
npm install
ng serve
```

### Backend (NestJS)
```bash
npm install
# Configura il file .env con le variabili database, JWT, cookie e CORS
npm run start:dev
```

---

## Prossimi sviluppi (Roadmap)

- [ ] **Barra di ricerca reattiva** per filtrare rapidamente gli utenti dalla lista.
- [ ] **Ruoli e permessi (`Admin` / `Subscriber`)** per limitare le operazioni di modifica ed eliminazione degli utenti in base al ruolo.