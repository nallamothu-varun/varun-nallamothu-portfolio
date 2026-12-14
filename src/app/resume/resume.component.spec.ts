import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResumeComponent } from './resume.component';

describe('ResumeComponent', () => {
  let fixture: ComponentFixture<ResumeComponent>;
  let component: ResumeComponent;
  let el: HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [ResumeComponent] });
    fixture = TestBed.createComponent(ResumeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    el = fixture.nativeElement as HTMLElement;
  });

  it('renders one timeline entry per job, education entry and skill', () => {
    expect(el.querySelectorAll('.timeline-item').length).toBe(component.experience.length);
    expect(el.querySelectorAll('.skill').length).toBe(component.skills.length);
    expect(el.querySelectorAll('.col-lg-6').length).toBe(component.education.length);
  });

  it('lists jobs from newest to oldest', () => {
    const periods = component.experience.map((job) => job.period);
    const startYears = periods.map((p) => Number(p.slice(0, 4)));

    expect(startYears).toEqual([...startYears].sort((a, b) => b - a));
  });

  it('offers the resume PDF as a download', () => {
    const link = el.querySelector<HTMLAnchorElement>('a.btn-gradient');

    expect(link?.getAttribute('href')).toBe(component.resumeUrl);
    expect(link?.getAttribute('download')).toMatch(/\.pdf$/);
  });
});
