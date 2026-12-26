import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.sass'
})
export class About {

  stats = [
    {
      value: '4+',
      label: 'Years Experience',
      description: 'Building software solutions'
    },
    {
      value: '10+',
      label: 'Azure Functions',
      description: 'Developed and maintained'
    },
    {
      value: '30+',
      label: 'API Development',
      description: 'Created and enhanced APIs'
    },
    {
      value: '70%',
      label: 'Backend Expertise',
      description: 'Focused on backend development'
    }
  ];

  highlights = [
    {
      icon: '⚙️',
      title: 'Backend Development',
      description: 'Building scalable applications using C# and ASP.NET Core.'
    },
    {
      icon: '🎨',
      title: 'Frontend Development',
      description: 'Creating responsive interfaces using Angular and TypeScript.'
    },
    {
      icon: '☁️',
      title: 'Cloud & DevOps',
      description: 'Working with Azure services and CI/CD pipelines.'
    }
  ];

}