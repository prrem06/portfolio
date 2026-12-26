import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.sass'
})
export class Footer {

  currentYear = new Date().getFullYear();

  navigationLinks = [
    { label: 'Home', link: '#home' },
    { label: 'About', link: '#about' },
    { label: 'Skills', link: '#skills' },
    { label: 'Experience', link: '#experience' },
    { label: 'Projects', link: '#projects' },
    { label: 'Education', link: '#education' },
    { label: 'Contact', link: '#contact' }
  ];
    linkedin = 'https://www.linkedin.com/in/prrem-sai/';
    github = 'https://github.com/prrem06';
}