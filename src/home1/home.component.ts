import { Component } from '@angular/core';
// ADDED: Import CommonModule for standalone component functionality
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule], // ADDED: Import CommonModule for template directives
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {}