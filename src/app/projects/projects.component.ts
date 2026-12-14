import { NgFor, NgIf } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Project {
  readonly title: string;
  readonly subtitle: string;
  readonly description: string;
  readonly image: string;
  /** 'dark' for logos with light lettering, 'light' for logos with dark lettering */
  readonly banner: 'dark' | 'light';
  readonly tags: readonly string[];
  readonly link?: string;
  readonly linkLabel?: string;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [NgFor, NgIf, RouterLink],
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectsComponent {
  readonly projects: readonly Project[] = [
    {
      title: 'Employee Knowledge Assistant',
      subtitle: 'RAG chatbot for Saisethsons, via Informanos',
      description:
        'An AI-powered chatbot built on Azure for Saisethsons, an operator of 70 food and beverage stores. Employees ask questions in plain language about beverage and food preparation, safety procedures and equipment maintenance, and get answers drawn from company documents with the source cited. Built on a Retrieval-Augmented Generation architecture, with a FastAPI service for the API layer and Azure SQL for chat history and user feedback.',
      image: 'assets/images/rag-chatbot.svg',
      banner: 'dark',
      tags: [
        'Python',
        'FastAPI',
        'LangChain',
        'Azure OpenAI',
        'Azure AI Search',
        'Document Intelligence',
        'Azure SQL',
        'Docker',
      ],
    },
    {
      title: 'CoWIN',
      subtitle: 'COVID-19 Vaccination Management Platform',
      description:
        'Developed and enhanced a COVID-19 vaccination management platform that let citizens register for vaccinations, schedule appointments, manage vaccination records and download certificates, with real-time access to vaccination and appointment data across devices.',
      image: 'assets/images/cowin.svg',
      banner: 'dark',
      tags: ['Angular 14', 'TypeScript', 'Web API', 'SQL Server', 'Node.js', 'Bootstrap'],
      link: 'https://www.cowin.gov.in/',
      linkLabel: 'Visit CoWIN',
    },
    {
      title: 'Radian Connect',
      subtitle: 'Cloud-based CRM for sales teams',
      description:
        'Contributed to a cloud-based CRM platform hosted on Azure that helps sales teams in Australia manage relationships with healthcare practitioners and support staff, track interactions, schedule meetings and record sales encounters. Built as an ASP.NET Core and Angular web app with a Xamarin mobile app.',
      image: 'assets/images/radian-connect.svg',
      banner: 'light',
      tags: [
        '.NET Core',
        'Angular 14',
        'Entity Framework',
        'Web API',
        'SQL Server',
        'JWT',
        'Xamarin',
      ],
    },
  ];

  trackByTitle(_: number, project: Project): string {
    return project.title;
  }

  trackByTag(_: number, tag: string): string {
    return tag;
  }
}
