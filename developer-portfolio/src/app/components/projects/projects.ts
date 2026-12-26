import { Component } from '@angular/core';

interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  icon: string;
  technologies: string[];
  overview: string;
  responsibilities: string[];
  features: string[];
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [],
  templateUrl: './projects.html',
  styleUrl: './projects.sass'
})
export class Projects {

  selectedProject: Project | null = null;

  projects: Project[] = [

    {
      id: 1,

      title: 'Insurance Management Platform',

      category: 'Insurance Application',

      description:
        'An insurance application supporting liability and property quoting, policy administration, third-party integrations and automated backend processing.',

      icon: '🏢',

      technologies: [
        'C#',
        'ASP.NET Core 8',
        'Angular 12',
        'Azure Functions',
        'SQL Server',
        'Socotra PAS',
        'Azure DevOps'
      ],

      overview:
        'A comprehensive insurance application supporting Business Owners Property, Excess Property and Excess Liability products. The platform handles quote management, policy administration, integrations and backend processing.',

      responsibilities: [
        'Developed and enhanced 30+ REST API endpoints.',
        'Built Angular UI components for quote and policy workflows.',
        'Developed 10+ Azure Functions for scheduled and background processing.',
        'Integrated Socotra PAS, ConceptOne and external services.',
        'Authored SQL queries and stored procedures for insurance business requirements.',
        'Investigated production issues and coordinated release deployments.'
      ],

      features: [
        'Insurance quote management',
        'Policy administration workflows',
        'Third-party platform integrations',
        'Scheduled background processing',
        'REST API integrations'
      ]
    },

    {
      id: 2,

      title: 'Insurance Data Migration & Application Modernization',

      category: 'Data Migration',

      description:
        'A multi-application modernization initiative focused on insurance data migration, legacy API enhancements and backend business logic updates.',

      icon: '🔄',

      technologies: [
        'C#',
        'ASP.NET Core',
        'SQL Server',
        'REST APIs',
        'Insurance Platforms'
      ],

      overview:
        'A multi-project initiative involving insurance data migration and modernization of existing applications to align with target-platform standards and migration requirements.',

      responsibilities: [
        'Executed insurance data migration activities across multiple applications.',
        'Updated legacy APIs and backend business logic.',
        'Validated migrated data for accuracy and integrity.',
        'Investigated data discrepancies and migration-related issues.',
        'Collaborated with cross-functional teams to validate migration outcomes.',
        'Supported deployment preparation and validation activities.'
      ],

      features: [
        'Insurance data migration',
        'Legacy API modernization',
        'Business logic updates',
        'Data integrity validation',
        'Cross-application migration support'
      ]
    },

    {
      id: 3,

      title: 'Insurance Premium Rating & Calculation Engine',

      category: 'Backend Engineering',

      description:
        'A backend rating solution that converts Excel-based insurance rating models into reusable C# components for premium calculations.',

      icon: '📊',

      technologies: [
        'C#',
        '.NET',
        'SQL Server',
        'Excel-Based Rating Models'
      ],

      overview:
        'A backend calculation solution focused on implementing insurance premium rating logic by converting Excel-based rating models into reusable C# components.',

      responsibilities: [
        'Implemented insurance premium calculation logic.',
        'Converted Excel-based rating models into reusable C# components.',
        'Translated insurance business rules into backend calculation logic.',
        'Collaborated with QA engineers and business stakeholders.',
        'Validated rating results against business requirements.'
      ],

      features: [
        'Insurance premium calculations',
        'Excel-to-C# logic conversion',
        'Reusable calculation components',
        'Business rule implementation',
        'Rating result validation'
      ]
    }

  ];

  viewProject(project: Project): void {
    this.selectedProject = project;

    document.body.style.overflow = 'hidden';
  }

  closeProject(): void {
    this.selectedProject = null;

    document.body.style.overflow = '';
  }

}