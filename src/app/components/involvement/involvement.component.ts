import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-involvement',
  imports: [CommonModule],
  templateUrl: './involvement.component.html',
  styleUrl: './involvement.component.scss'
})
export class InvolvementComponent {
  involvementCards = [
    {
      title: 'UC Artificial Intelligence Society',
      role: 'Director of Events and Logistics',
      date: 'August 2026 - Present',
      image: 'assets/images/UCAIS.png',
      details: "Organize biweekly meetings for members, managing room reservations, event logistics, and guest speaker coordination.",
    },
    {
      title: 'Good Samaritan Hospital',
      role: 'Emergency Department Volunteer',
      date: 'May 2026 - Present',
      image: 'assets/images/GoodSamaritan.jpg',
      details: "Conduct regular rounds across patient rooms and waiting areas to distribute comfort items, check on patient needs, and relay requests to nursing staff. Support daily readiness by replenishing patient linens and comfort supplies, sanitizing wheelchairs, and keeping equipment prepared for incoming patients.",
    },
    {
      title: 'St. Vincent de Paul Food Pantry',
      role: 'Volunteer',
      date: 'April 2026 - Present',
      image: 'assets/images/StVincentDePaul.png',
      details: "Guide community members one-on-one through a choice-pantry model, assisting with food selection, explaining distribution allowances, and restocking shelves to support daily operations.",
    },
    {
      title: 'AMSA',
      role: 'Member',
      date: 'January 2026 - Present',
      image: 'assets/images/AMSA.png',
      details: "Participate in monthly pre-med meetings with the American Medical Student Association and hands-on clinical career exploration events, including suture clinics.",
    },
    {
      title: 'ACM',
      role: 'Member',
      date: 'August 2023 - Present',
      image: 'assets/images/ACM.jpg',
      details: "Attend biweekly Association for Computing Machinery meetings featuring guest speakers, coding activities, and discussions across computer science topics.",
    },
    {
      title: 'UCincyServe',
      role: 'Volunteer',
      date: 'August 2023 - Present',
      image: 'assets/images/UCincyServe.png',
      details: "Partner with local organizations across the Cincinnati community to support hands-on service initiatives and neighborhood outreach.",
    },
    {
      title: 'UC Honors Program',
      role: 'Student',
      date: 'August 2023 - Present',
      image: 'assets/images/Honors.png',
      details: "Engage in honors experiences and seminars throughout college that broaden my perspective and support personal and academic growth.",
    },
    {
      title: 'Bearcat Coders',
      role: 'Volunteer Tutor',
      date: 'January 2025 - December 2025',
      image: 'assets/images/BearcatCoders.png',
      details: "Tutored Hughes High School students weekly in computer science courses, reinforcing core programming concepts through mentorship and academic guidance.",
    }
  ];
}
