import { Component } from '@angular/core';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [],
  templateUrl: './skills.html',
  styleUrl: './skills.sass'
})
export class Skills {

  skillCategories = [

    {
      title: 'Backend Development',
      subtitle: 'Building robust server-side applications',
      icon: '⚙️',
      skills: [
        'C#',
        '.NET 8',
        'ASP.NET Core Web API',
        'ADO.Net',
        'LINQ',
        'REST API'
      ]
    },

    {
      title: 'Frontend Development',
      subtitle: 'Creating interactive user experiences',
      icon: '🎨',
      skills: [
        'Angular',
        'TypeScript',
        'JavaScript',
        'HTML5',
        'CSS3',
        'SCSS'
      ]
    },

    {
      title: 'Database Management',
      subtitle: 'Working with relational databases',
      icon: '🗄️',
      skills: [
        'SQL Server',
        'T-SQL',
        'Stored Procedures',
        'Joins',
        'CTEs'
      ]
    },

    {
      title: 'Cloud & DevOps',
      subtitle: 'Deployment and cloud integration',
      icon: '☁️',
      skills: [
        'Microsoft Azure',
        'Azure Functions',
        'Azure DevOps',
        'CI/CD Pipelines',
        'Git',
        'GitHub'
      ]
    }

  ];

}