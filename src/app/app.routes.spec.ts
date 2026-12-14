import { routes } from './app.routes';

describe('app routes', () => {
  const paths = routes.map((r) => r.path);

  it('defines the four pages', () => {
    expect(paths).toEqual(jasmine.arrayContaining(['', 'resume', 'projects', 'contact']));
  });

  it('gives every page a unique title', () => {
    const titles = routes.filter((r) => r.path !== '**').map((r) => r.title as string);

    expect(titles.every((t) => typeof t === 'string' && t.length > 0)).toBeTrue();
    expect(new Set(titles).size).toBe(titles.length);
  });

  it('lazy-loads every page component', async () => {
    const pages = routes.filter((r) => r.loadComponent);

    expect(pages.length).toBe(4);
    for (const page of pages) {
      expect(await page.loadComponent?.()).toBeDefined();
    }
  });

  it('redirects unknown URLs to the home page', () => {
    const wildcard = routes.find((r) => r.path === '**');

    expect(wildcard?.redirectTo).toBe('');
  });
});
