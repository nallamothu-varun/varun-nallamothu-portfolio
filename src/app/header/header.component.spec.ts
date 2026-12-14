import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { HeaderComponent } from './header.component';

describe('HeaderComponent', () => {
  let fixture: ComponentFixture<HeaderComponent>;
  let el: HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HeaderComponent],
      providers: [provideRouter([])],
    });
    fixture = TestBed.createComponent(HeaderComponent);
    fixture.detectChanges();
    el = fixture.nativeElement as HTMLElement;
  });

  it('links to the resume, projects and contact pages', () => {
    const links = Array.from(el.querySelectorAll<HTMLAnchorElement>('.nav-link'));

    expect(links.map((a) => a.textContent?.trim())).toEqual(['Resume', 'Projects', 'Contact']);
    expect(links.map((a) => a.getAttribute('href'))).toEqual(['/resume', '/projects', '/contact']);
  });

  it('has an accessible navigation landmark and menu toggle', () => {
    expect(el.querySelector('nav')?.getAttribute('aria-label')).toBeTruthy();
    expect(el.querySelector('button.navbar-toggler')?.getAttribute('aria-label')).toBeTruthy();
  });
});
