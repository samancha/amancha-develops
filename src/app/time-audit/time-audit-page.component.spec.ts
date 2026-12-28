import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { routes } from '../app.routes';
import { TimeAuditPageComponent } from './time-audit-page.component';

describe('TimeAuditPageComponent', () => {
  beforeEach(async () => {
    const canonical = document.createElement('link');
    canonical.rel = 'canonical';
    canonical.href = 'https://amancha-consulting.netlify.app/';
    document.head.appendChild(canonical);
    await TestBed.configureTestingModule({ imports: [TimeAuditPageComponent], providers: [provideRouter(routes)] }).compileComponents();
  });

  afterEach(() => document.querySelector('link[rel="canonical"]')?.remove());

  it('is lazy routed and sets page metadata', async () => {
    const route = routes.find(item => item.path === 'time-audit');
    expect(route?.loadComponent).toBeTruthy();
    const fixture = TestBed.createComponent(TimeAuditPageComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('h1')?.textContent).toContain('Time Audit');
    expect(document.title).toBe('Time Audit | Amancha Consulting');
    expect(document.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe('https://amancha-consulting.netlify.app/time-audit');
    fixture.destroy();
  });
});
