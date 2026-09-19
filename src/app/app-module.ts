import { NgModule, ApplicationRef, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
//import { UsersComponent } from './users/users.component'; NOTA: UNA VOLTA CHE CREO CARTELLA DEL MODULO, IMPORTO QUELLA NONIL SINGOLO FILE ;)
import { UsersModule } from './users/users-module';
import { ThemeTogglerComponent } from './theme-toggler/theme-toggler.component';
import { NavbarComponent } from './navbar/navbar.component';
import { FooterComponent } from './footer/footer.component';

@NgModule({
  declarations: [
    // I componenti tradizionali vanno qui //
    App,
    ThemeTogglerComponent,
    NavbarComponent,
    FooterComponent,
    //UsersComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    UsersModule,
    //UsersComponent // <-- Componente Standalone
  ],
  providers: [provideBrowserGlobalErrorListeners(), provideClientHydration()],
  bootstrap: [App],
})
export class AppModule {
 
}
