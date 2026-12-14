import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { ProjectsComponent } from './projects.component';

describe('ProjectsComponent', () => {
  let fixture: ComponentFixture<ProjectsComponent>;
  let component: ProjectsComponent;
  let el: HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ProjectsComponent],
      providers: [provideRouter([])],
    });
    fixture = TestBed.createComponent(ProjectsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    el = fixture.nativeElement as HTMLElement;
  });

  it('renders a card with its technology tags for every project', () => {
    const cards = el.querySelectorAll('article.project');

    expect(cards.length).toBe(component.projects.length);
    cards.forEach((card, i) => {
      expect(card.querySelectorAll('.tag').length).toBe(component.projects[i].tags.length);
    });
  });

  it('shows an external link only for projects that have one, opened safely', () => {
    const withLink = component.projects.filter((p) => p.link).length;
    const links = el.querySelectorAll<HTMLAnchorElement>('a.link');

    expect(links.length).toBe(withLink);
    links.forEach((a) => expect(a.rel).toContain('noopener'));
  });

  it('gives every project banner image alt text', () => {
    el.querySelectorAll<HTMLImageElement>('.banner img').forEach((img) =>
      expect(img.alt.length).toBeGreaterThan(0),
    );
  });
});
