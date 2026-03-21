import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-portfolio',
  imports: [CommonModule],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.css',
})
export class Portfolio {

  name: string = 'Dave Victor';
  role: string = 'Front-End Developer';
  email: string = 'DaveVictor@gmail.com';

  services = [
    {
      icon: 'fa-solid fa-desktop',
      title: 'Web Designing',
      description: 'We create visually stunning and intuitive websites that leave a lasting impression.'
    },
    {
      icon: 'fa-solid fa-code',
      title: 'Front-End Developing',
      description: 'Our frontend development team uses the latest technologies to create fast and responsive websites.'
    },
    {
      icon: 'fa-solid fa-ranking-star',
      title: 'SEO Ranking',
      description: 'Our SEO experts use proven strategies to improve your website ranking and visibility.'
    }
  ];


}


