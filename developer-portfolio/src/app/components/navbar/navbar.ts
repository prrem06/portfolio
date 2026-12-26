import {
  Component,
  HostListener,
  OnInit
} from '@angular/core';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.sass'
})
export class Navbar implements OnInit {

  isMenuOpen = false;
  activeSection = 'home';

  private readonly navbarOffset = 120;

  menuItems = [
    { label: 'Home', link: '#home' },
    { label: 'About', link: '#about' },
    { label: 'Skills', link: '#skills' },
    { label: 'Experience', link: '#experience' },
    { label: 'Projects', link: '#projects' },
    { label: 'Education', link: '#education' },
    { label: 'Contact', link: '#contact' }
  ];

  ngOnInit(): void {
    this.updateActiveSection();
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.updateActiveSection();
  }

  updateActiveSection(): void {

  const activationPoint = 150;

  const isAtBottom =
    window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - 5;

  if (isAtBottom) {
    this.activeSection = 'contact';
    return;
  }

  for (const item of this.menuItems) {

    const sectionId = item.link.substring(1);

    const section = document.getElementById(sectionId);

    if (!section) {
      continue;
    }

    const rect = section.getBoundingClientRect();

    if (
      rect.top <= activationPoint &&
      rect.bottom > activationPoint
    ) {
      this.activeSection = sectionId;
      return;
    }
  }

  // Handle the top of the page.
  if (window.scrollY < 100) {
    this.activeSection = 'home';
  }
}

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu(): void {
    this.isMenuOpen = false;
  }

  navigateTo(link: string): void {
    this.activeSection = link.substring(1);
    this.closeMenu();
  }
}