import { NgFor } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Stat {
  readonly value: string;
  readonly label: string;
}

interface Skill {
  readonly name: string;
  readonly icon: string;
  readonly zoom?: boolean;
}

@Component({
  selector: 'app-landing-page',
  standalone: true,
  imports: [NgFor, RouterLink],
  templateUrl: './landing-page.component.html',
  styleUrls: ['./landing-page.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LandingPageComponent {
  readonly stats: readonly Stat[] = [
    { value: '5+', label: 'Years experience' },
    { value: '2', label: 'Countries (India & Canada)' },
    { value: 'B.E. + PG Diploma', label: 'Computer Science & Business Analytics' },
  ];

  readonly skills: readonly Skill[] = [
    { name: '.NET', icon: 'assets/images/dotnet.png' },
    { name: 'Angular', icon: 'assets/images/angular.png' },
    { name: 'Azure', icon: 'assets/images/azure.png' },
    { name: 'Power BI', icon: 'assets/images/power-bi.png', zoom: true },
    { name: 'Python', icon: 'assets/images/python.jpg' },
  ];

  trackByLabel(_: number, stat: Stat): string {
    return stat.label;
  }

  trackByName(_: number, skill: Skill): string {
    return skill.name;
  }
}
