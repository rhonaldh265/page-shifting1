import { Component } from '@angular/core';
// ADDED: Import CommonModule for standalone component functionality
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule], // ADDED: Import CommonModule for template directives
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {}