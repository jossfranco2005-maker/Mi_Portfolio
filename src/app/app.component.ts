import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TIMELINE, PROJECTS, SKILLS, PUBLICATIONS, CERTIFICATIONS } from './portfolio-data';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  readonly timeline = TIMELINE;
  readonly projects = PROJECTS;
  readonly skills = SKILLS;
  readonly publications = PUBLICATIONS;
  readonly certifications = CERTIFICATIONS;

  readonly stages = [
    { key: 'BRONZE', label: 'Extract', sub: 'datos crudos' },
    { key: 'SILVER', label: 'Transform', sub: 'limpieza y reglas' },
    { key: 'GOLD', label: 'Load', sub: 'listo para negocio' }
  ];

  year = new Date().getFullYear();

  scrollTo(id: string): void {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
