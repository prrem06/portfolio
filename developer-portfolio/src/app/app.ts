import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './components/navbar/navbar';
import { Home } from './components/home/home';
import { About } from './components/about/about';
import { Skills } from './components/skills/skills';
import {Projects} from './components/projects/projects';
import {Experience} from './components/experience/experience';
import { Contact } from './components/contact/contact';
import { Footer } from './components/footer/footer';
import { Education } from './components/education/education';
import { ScrollRevealDirective } from './shared/directives/scroll-reveal';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    Navbar,
    Home,
    About,
    Skills,
    Projects,
    Experience,
    Contact,
    Footer,
    Education,
    ScrollRevealDirective
],
  styleUrl: './app.sass',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('developer-portfolio');
}
