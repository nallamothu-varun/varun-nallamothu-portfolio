import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContactComponent } from './contact.component';

describe('ContactComponent', () => {
  let fixture: ComponentFixture<ContactComponent>;
  let component: ContactComponent;
  let el: HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [ContactComponent] });
    fixture = TestBed.createComponent(ContactComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    el = fixture.nativeElement as HTMLElement;
  });

  it('renders a link for every contact channel', () => {
    const links = Array.from(el.querySelectorAll<HTMLAnchorElement>('a.channel'));

    expect(links.map((a) => a.getAttribute('href'))).toEqual(component.channels.map((c) => c.href));
  });

  it('opens only external channels in a new tab, with noopener', () => {
    const links = Array.from(el.querySelectorAll<HTMLAnchorElement>('a.channel'));

    links.forEach((a, i) => {
      expect(a.getAttribute('target') === '_blank').toBe(component.channels[i].external);
      expect(a.rel).toContain('noopener');
    });
  });

  it('has a "Say hello" call to action that emails the owner', () => {
    expect(el.querySelector('a.cta')?.getAttribute('href')).toBe(`mailto:${component.email}`);
  });

  it('titles the embedded map for assistive technology', () => {
    expect(el.querySelector('iframe')?.title).toBeTruthy();
  });
});
