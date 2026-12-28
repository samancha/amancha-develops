import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';
import { NavigationComponent } from '../shared/components/navigation/navigation.component';
import { FooterComponent } from '../shared/components/footer/footer.component';
import { ExpertiseComponent } from '../home/sections/expertise/expertise.component';
import { ServicesComponent } from '../home/sections/services/services.component';
import { ProofComponent } from '../home/sections/proof/proof.component';

@Component({
  selector: 'app-time-audit-page',
  standalone: true,
  imports: [NavigationComponent, FooterComponent, ExpertiseComponent, ServicesComponent, ProofComponent],
  template: `<app-navigation></app-navigation>
    <main class="pt-16">
      <header class="bg-gradient-to-br from-blue-50 to-indigo-100 py-20 text-center px-4">
        <h1 class="text-4xl md:text-5xl font-bold text-gray-900 mb-5">The Time Audit</h1>
        <p class="text-xl text-gray-700 max-w-3xl mx-auto">Find the work slowing your team down and start with a practical improvement.</p>
      </header>
      <app-expertise></app-expertise><app-services></app-services><app-proof></app-proof>
    </main><app-footer></app-footer>`
})
export class TimeAuditPageComponent implements OnInit, OnDestroy {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);
  private readonly homeTitle = this.title.getTitle();
  private readonly homeDescription = this.meta.getTag('name="description"')?.content ?? '';
  private readonly homeCanonical = this.document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href ?? '';

  ngOnInit(): void {
    this.title.setTitle('Time Audit | Amancha Consulting');
    this.meta.updateTag({ name: 'description', content: 'Explore the Time Audit: map your workflows, rank opportunities, and begin with one working improvement.' });
    this.setCanonical('https://amancha-consulting.netlify.app/time-audit');
  }

  ngOnDestroy(): void {
    this.title.setTitle(this.homeTitle);
    this.meta.updateTag({ name: 'description', content: this.homeDescription });
    this.setCanonical(this.homeCanonical);
  }

  private setCanonical(url: string): void {
    const link = this.document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (link) link.href = url;
  }
}
