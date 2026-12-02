import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  menuOpen = false;

  readonly skills = [
    { name: 'Angular', level: 'Advanced', group: 'Frontend' },
    { name: 'TypeScript', level: 'Advanced', group: 'Frontend' },
    { name: 'JavaScript ES6+', level: 'Strong', group: 'Frontend' },
    { name: 'Ionic', level: 'Strong', group: 'Mobile' },
    { name: 'React', level: 'Working knowledge', group: 'Frontend' },
    { name: 'RxJS', level: 'Strong', group: 'Frontend' },
    { name: 'HTML5 & CSS3', level: 'Strong', group: 'UI' },
    { name: 'SCSS', level: 'Strong', group: 'UI' },
    { name: 'Angular Material', level: 'Strong', group: 'UI' },
    { name: 'REST APIs & JSON', level: 'Strong', group: 'Integration' },
    { name: 'Capacitor', level: 'Working knowledge', group: 'Mobile' },
    { name: 'Git, GitHub & Postman', level: 'Daily tools', group: 'Tools' }
  ];

  readonly projects = [
    {
      number: '01',
      title: 'Workflow Management System',
      type: 'Enterprise web application',
      stack: ['Angular', 'TypeScript', 'RxJS', 'SCSS', 'Angular Material'],
      description: 'Workflow automation, task management and dashboard-driven enterprise screens, with reusable components and secured API integration.',
      highlights: ['Reusable dashboard and workflow components', 'Services, guards and HTTP interceptors', 'Lazy loading and change-detection optimization'],
      visual: 'workflow'
    },
    {
      number: '02',
      title: 'Fintech Investment Mobile App',
      type: 'Hybrid mobile application',
      stack: ['Ionic', 'Angular', 'Capacitor', 'REST APIs'],
      description: 'A financial services experience for investment tracking, market updates and user portfolio management.',
      highlights: ['Portfolio, transaction and authentication screens', 'Stock data and investment summary API integration', 'Mobile load-time and caching improvements'],
      visual: 'finance'
    },
    {
      number: '03',
      title: 'Workflow & Accounting App',
      type: 'Mobile application',
      stack: ['Ionic', 'React', 'REST APIs'],
      description: 'A business workflow and accounting application supporting approvals, tracking and day-to-day management activities.',
      highlights: ['Mobile UI screens and navigation structures', 'Workflow, approvals and accounting API integration', 'Responsive layouts, bug fixing and stability improvements'],
      visual: 'accounting'
    }
  ];

  readonly experience = [
    {
      company: 'Surbhi Solutions Pvt. Ltd.',
      role: 'Angular Developer',
      period: 'Jun 2024 – Nov 2026',
      details: 'Developed enterprise workflow and dashboard modules using Angular, TypeScript, SCSS and Angular Material.'
    },
    {
      company: 'Edgytal Fintech Investment Services Pvt. Ltd.',
      role: 'Associate Manager · Ionic Development',
      period: 'Feb 2023 – May 2024',
      details: 'Worked on a fintech mobile application covering investment dashboards, portfolios, transactions and API integrations.'
    },
    {
      company: 'Myrah Consulting Pvt. Ltd.',
      role: 'Ionic Developer',
      period: 'Feb 2022 – Jan 2023',
      details: 'Built mobile application screens and integrated APIs for workflow, approvals and accounting modules.'
    }
  ];

  readonly education = [
    { qualification: 'Master of Computer Applications (MCA)', institution: 'YCMOU, Nashik', year: '2022' },
    { qualification: 'Bachelor of Arts (BA)', institution: 'YCMOU, Nashik', year: '2019' },
    { qualification: 'Diploma – MSBTE', institution: 'Sant Gajanan Maharaj Rural Polytechnic, Mahagaon', year: '2013' }
  ];

  closeMenu(): void {
    this.menuOpen = false;
  }
}