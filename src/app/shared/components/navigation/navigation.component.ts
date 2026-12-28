import { Component, ElementRef, HostListener, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavigationEnd, Router, RouterModule } from '@angular/router';
import { Subscription } from 'rxjs';
import { siteConfig, toTelHref } from '../../config/site.config';

@Component({
  selector: 'app-navigation',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navigation.component.html',
  styleUrls: ['./navigation.component.css']
})
export class NavigationComponent implements OnDestroy {
  mobileMenuOpen = false;
  servicesOpen = false;
  readonly phoneHref = toTelHref(siteConfig.publicPhoneNumber);
  readonly phoneLabel = siteConfig.publicPhoneNumber || 'Call/text coming soon';
  private readonly navigationSubscription: Subscription;

  constructor(private readonly element: ElementRef<HTMLElement>, router: Router) {
    this.navigationSubscription = router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.servicesOpen = false;
        this.mobileMenuOpen = false;
      }
    });
  }

  ngOnDestroy(): void { this.navigationSubscription.unsubscribe(); }
  toggleServices(): void { this.servicesOpen = !this.servicesOpen; }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (!this.element.nativeElement.contains(event.target as Node)) this.servicesOpen = false;
  }

  @HostListener('document:keydown.escape')
  onEscape(): void { this.servicesOpen = false; this.mobileMenuOpen = false; }

  toggleMobileMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen = false;
  }
}
