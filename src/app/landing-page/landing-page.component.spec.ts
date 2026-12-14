import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { LandingPageComponent } from './landing-page.component';

describe('LandingPageComponent', () => {
  let fixture: ComponentFixture<LandingPageComponent>;
  let component: LandingPageComponent;
  let el: HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [LandingPageComponent],
      providers: [provideRouter([])],
    });
    fixture = TestBed.createComponent(LandingPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    el = fixture.nativeElement as HTMLElement;
  });

  it('introduces the developer', () => {
    expect(el.querySelector('.hero-title')?.textContent).toContain('Varun');
    expect(el.querySelector('.hero-role')?.textContent).toContain('AI Full-Stack Developer');
  });

  it('renders the portrait with alt text and intrinsic size', () => {
    const photo = el.querySelector<HTMLImageElement>('img.photo');

    expect(photo?.alt).toContain('Varun Nallamothu');
    expect(photo?.getAttribute('width')).toBeTruthy();
    expect(photo?.getAttribute('height')).toBeTruthy();
  });

  it('renders one card per skill and one block per stat', () => {
    expect(el.querySelectorAll('.skill-card').length).toBe(component.skills.length);
    expect(el.querySelectorAll('.stat').length).toBe(component.stats.length);
  });

  it('links to the projects, resume and contact pages', () => {
    const hrefs = Array.from(el.querySelectorAll('.hero-actions a')).map((a) =>
      a.getAttribute('href'),
    );

    expect(hrefs).toEqual(['/projects', '/resume', '/contact']);
  });
});
