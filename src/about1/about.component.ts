import { Component } from '@angular/core';
// ADDED: Import CommonModule for standalone component functionality
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule], // ADDED: Import CommonModule for template directives
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent {}
