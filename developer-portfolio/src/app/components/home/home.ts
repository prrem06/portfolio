import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.sass'
})

export class Home {

  name = 'Prrem Sai J';

  designation = '.NET Full Stack Developer';

  description = `
    I build scalable, reliable and user-friendly web applications
    using modern technologies like .NET, Angular and Azure.
    Passionate about solving complex problems and building
    impactful software solutions.
  `;

  socialLinks = [
    {
      name: 'GitHub',
      url: 'https://github.com/',
      icon: '↗'
    },
    {
      name: 'LinkedIn',
      url: 'https://linkedin.com/',
      icon: '↗'
    }
  ];

}
