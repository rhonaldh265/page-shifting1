import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, RouterOutlet, Routes, RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
//{classes}  .// are folde directory to import from
import { HomeComponent } from './home1/home.component';
import { AboutComponent } from './about1/about.component';
import { ContactComponent } from './contact1/contact.component';
//  route redirect and proper route configuration
const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'about', component: AboutComponent },
  { path: 'contact', component: ContactComponent }
];

@Component({
  selector: 'app-root',
  //  to enable routerLink and routerLinkActive directives
  imports: [MatToolbarModule, MatButtonModule, RouterOutlet, RouterModule],
  templateUrl: './app.component.html'
})
export class App {}

bootstrapApplication(App, {
  providers: [provideRouter(routes)]
});