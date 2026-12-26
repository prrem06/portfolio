import { Component } from '@angular/core';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [],
  templateUrl: './education.html',
  styleUrl: './education.sass'
})
export class Education {

  educationDetails = [
  {
    degree: 'Master of Computer Applications',
    institution: 'Bharathiar University',
    department: 'School of Distance Education',
    percentage: '80%',
    year: '2023 - 2025',
    icon: '🎓',
    level: 'Postgraduate'
  },
  {
    degree: 'Bachelor of Science',
    specialization: 'Computer Science',
    institution: 'Government Arts College',
    percentage: '81%',
    year: '2019 - 2022',
    icon: '🏛️',
    level: 'Undergraduate'
  }
];
}