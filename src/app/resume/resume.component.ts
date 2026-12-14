import { NgFor, NgIf } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';

interface Experience {
  readonly company: string;
  readonly role: string;
  readonly period: string;
  readonly location: string;
  readonly text: string;
  readonly logo?: string;
  readonly icon?: string;
  /** Light-lettered logos need a dark plate instead of the default white one. */
  readonly darkLogo?: boolean;
  readonly zoom?: boolean;
}

interface Education {
  readonly school: string;
  readonly degree: string;
  readonly period: string;
  readonly logo: string;
  readonly zoom?: boolean;
}

interface Skill {
  readonly name: string;
  readonly icon?: string;
  readonly img?: string;
  readonly zoom?: boolean;
}

@Component({
  selector: 'app-resume',
  standalone: true,
  imports: [NgFor, NgIf],
  templateUrl: './resume.component.html',
  styleUrls: ['./resume.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ResumeComponent {
  readonly resumeUrl = 'assets/Resume/Varun_FullStack_Resume.pdf';

  readonly experience: readonly Experience[] = [
    {
      company: 'Informanos Analytics and Artificial Intelligence Inc.',
      role: 'Software Engineer',
      period: '2024 Aug - 2026 Aug',
      location: 'Kingston, Canada',
      logo: 'assets/images/informanos-logo.svg',
      darkLogo: true,
      text: 'Designed and developed a RAG-based chatbot for a client operating 70 food and beverage stores, using Python, LangChain, Azure OpenAI and Azure AI Search. Built FastAPI services deployed with Docker on Azure, working with business and engineering teams to deliver the solution.',
    },
    {
      company: 'School of Business, St Lawrence College',
      role: 'Business Analytics Intern',
      period: '2023 Mar - 2023 Apr',
      location: 'Kingston, Canada',
      logo: 'assets/images/st-lawrence-college.jpg',
      zoom: true,
      text: 'Automated meeting minutes using Python and the GPT-4 API, and enhanced data visualization with Power BI.',
    },
    {
      company: 'Covalense Global',
      role: 'Software Engineer',
      period: '2021 Feb - 2022 Apr',
      location: 'Hyderabad, India',
      logo: 'assets/images/covalense-global.png',
      text: 'Provided strategic consulting to optimize client business processes, and led stakeholder meetings to define project scope and drive technology adoption through tailored training sessions.',
    },
    {
      company: 'Covalense Global',
      role: 'Jr Software Engineer',
      period: '2019 Jul - 2021 Jan',
      location: 'Hyderabad, India',
      logo: 'assets/images/covalense-global.png',
      text: 'Designed and developed software applications across the full development lifecycle, translating client needs into technical requirements, conducting code reviews and providing technical support.',
    },
    {
      company: 'Covalense Global',
      role: 'Software Developer Intern',
      period: '2019 Jan - 2019 Jun',
      location: 'Hyderabad, India',
      logo: 'assets/images/covalense-global.png',
      text: 'Supported and maintained client applications, performed manual testing for defect resolution and contributed to software documentation.',
    },
  ];

  readonly education: readonly Education[] = [
    {
      school: 'St Lawrence College, Kingston, Canada',
      degree: 'Postgraduate Diploma, Business Analytics',
      period: '2022 Jan - 2023 Mar',
      logo: 'assets/images/st-lawrence-college.jpg',
      zoom: true,
    },
    {
      school: 'Anna University, Chennai, India',
      degree: 'Bachelor of Engineering, Computer Science and Engineering',
      period: '2013 Jun - 2017 Apr',
      logo: 'assets/images/anna-university-logo.svg',
    },
  ];

  readonly skills: readonly Skill[] = [
    { name: '.NET', img: 'assets/images/dotnet.png' },
    { name: 'Angular', img: 'assets/images/angular.png' },
    { name: 'React', icon: 'fa-brands fa-react' },
    { name: 'Azure', img: 'assets/images/azure.png' },
    { name: 'Power BI', img: 'assets/images/power-bi.png', zoom: true },
    { name: 'Python', img: 'assets/images/python.jpg' },
    { name: 'TypeScript', icon: 'fa-solid fa-code' },
    { name: 'JavaScript', icon: 'fa-brands fa-js' },
    { name: 'HTML5', icon: 'fa-brands fa-html5' },
    { name: 'CSS3', icon: 'fa-brands fa-css3-alt' },
    { name: 'Bootstrap', icon: 'fa-brands fa-bootstrap' },
    { name: 'SQL Server', icon: 'fa-solid fa-database' },
    { name: 'Git', icon: 'fa-brands fa-git-alt' },
    { name: 'Docker', icon: 'fa-brands fa-docker' },
    { name: 'Claude', icon: 'fa-solid fa-wand-magic-sparkles' },
    { name: 'RAG & LLMs', icon: 'fa-solid fa-brain' },
    { name: 'LangGraph', icon: 'fa-solid fa-diagram-project' },
    { name: 'REST APIs', icon: 'fa-solid fa-plug' },
  ];

  trackByJob(_: number, job: Experience): string {
    return `${job.company}|${job.role}`;
  }

  trackBySchool(_: number, edu: Education): string {
    return edu.school;
  }

  trackBySkill(_: number, skill: Skill): string {
    return skill.name;
  }
}
