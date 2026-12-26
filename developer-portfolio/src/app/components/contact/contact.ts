import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.sass'
})
export class Contact {

// Contact information  
email = 'prremsai63@gmail.com';
linkedin = 'https://www.linkedin.com/in/prrem-sai/';
github = 'https://github.com/prrem06';
}