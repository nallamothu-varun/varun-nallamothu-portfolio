import { TestBed } from '@angular/core/testing';

import { FooterComponent } from './footer.component';

describe('FooterComponent', () => {
  it('shows the current year in the copyright line', () => {
    const fixture = TestBed.createComponent(FooterComponent);
    fixture.detectChanges();
    const copyright = (fixture.nativeElement as HTMLElement).querySelector('.copyright');

    expect(copyright?.textContent).toContain(String(new Date().getFullYear()));
  });

  it('opens external links safely', () => {
    const fixture = TestBed.createComponent(FooterComponent);
    fixture.detectChanges();
    const external = (fixture.nativeElement as HTMLElement).querySelectorAll('a[target="_blank"]');

    expect(external.length).toBeGreaterThan(0);
    external.forEach((a) => expect(a.getAttribute('rel')).toContain('noopener'));
  });
});
