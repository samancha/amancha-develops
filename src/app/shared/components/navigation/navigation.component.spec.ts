import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { NavigationComponent } from './navigation.component';

describe('NavigationComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [NavigationComponent], providers: [provideRouter([{ path: 'next', component: NavigationComponent }])] }).compileComponents();
  });

  it('opens by click and closes on Escape, outside click, and navigation', async () => {
    const fixture = TestBed.createComponent(NavigationComponent);
    fixture.detectChanges();
    const button = fixture.nativeElement.querySelector('[aria-controls="services-menu"]') as HTMLButtonElement;
    button.click();
    fixture.detectChanges();
    expect(button.getAttribute('aria-expanded')).toBe('true');
    expect(fixture.nativeElement.querySelector('#services-menu')).toBeTruthy();

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    fixture.detectChanges();
    expect(button.getAttribute('aria-expanded')).toBe('false');

    button.click();
    document.body.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    fixture.detectChanges();
    expect(button.getAttribute('aria-expanded')).toBe('false');

    button.click();
    await TestBed.inject(Router).navigateByUrl('/next');
    fixture.detectChanges();
    expect(fixture.componentInstance.servicesOpen).toBeFalse();
  });
});
