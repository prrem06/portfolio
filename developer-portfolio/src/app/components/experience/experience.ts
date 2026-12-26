import { Component } from '@angular/core';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [],
  templateUrl: './experience.html',
  styleUrl: './experience.sass'
})
export class Experience {

  experiences = [
    {
      designation: 'Senior Software Engineer',
      company: 'ValueMomentum',
      duration: 'June 2026 - Present',
      type: 'Full Time',
      current: true,

      responsibilities: [
        'Own feature delivery from requirements analysis through design, implementation, testing, deployment and production follow-up using Azure DevOps.',
        'Collaborate with clients, business analysts, QA engineers and development teams to clarify requirements and validate solutions.',
        'Review pull requests, guide junior developers and coordinate application releases.',
        'Drive maintainability improvements across insurance workflows, API services and backend business logic.',
        'Leverage GitHub Copilot, Microsoft 365 Copilot, ChatGPT and Claude for coding, debugging, refactoring and documentation.'
      ],

      technologies: [
        'C#',
        '.NET',
        'Angular',
        'Azure DevOps',
        'GitHub Copilot',
        'ChatGPT',
        'Claude'
      ]
    },

    {
      designation: 'Software Engineer',
      company: 'ValueMomentum',
      duration: 'August 2022 - June 2026',
      type: 'Full Time',
      current: false,

      responsibilities: [
        'Designed, developed and enhanced 30+ REST APIs using C#, ASP.NET Core 8 and SQL Server for insurance quoting, policy administration and integrations.',
        'Developed Angular 12 UI functionality and 10+ Azure Functions for scheduled jobs and background processing.',
        'Integrated Socotra PAS, ConceptOne and external services to support insurance workflows.',
        'Authored complex SQL queries and stored procedures to support business rules and insurance processing requirements.',
        'Delivered features for Business Owners Property and Excess Property insurance products.',
        'Resolved an average of 5 production issues per month through root-cause analysis, defect fixes and coordinated deployments.'
      ],

      technologies: [
        'C#',
        'ASP.NET Core 8',
        'Angular 12',
        'ADO.NET',
        'SQL Server',
        'Azure Functions',
        'Azure DevOps'
      ]
    }
  ];

}