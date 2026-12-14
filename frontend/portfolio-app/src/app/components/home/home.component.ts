import { Component, OnInit } from '@angular/core';
import { Achievement, Project } from '../../shared/models';
import { PortfolioService } from '../../core/services/portfolio.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  featuredProjects: Project[] = [];
  selectedAchievements: Achievement[] = [];

  constructor(private portfolioService: PortfolioService) {}

  ngOnInit(): void {
    this.portfolioService.getProjects().subscribe(projects => {
      this.featuredProjects = projects.slice(0, 3);
    });
    this.portfolioService.getAchievements().subscribe(achievements => {
      this.selectedAchievements = achievements.slice(0, 3);
    });
  }

  techList(technologies: string): string[] {
    return technologies.split(',').map(technology => technology.trim()).filter(Boolean);
  }

  focusAreas = [
    { label: 'Cybersecurity', detail: 'Networks, systems, and how to defend them' },
    { label: 'Security & privacy', detail: 'Protecting systems, information, and the people who depend on them' },
    { label: 'Networking & cloud', detail: 'Reliable infrastructure, connected systems, and secure cloud services' },
    { label: 'Software development', detail: 'Building useful applications with thoughtful, practical engineering' }
  ];
}
