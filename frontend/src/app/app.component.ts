import {Component, inject, OnInit} from '@angular/core';
import {RouterLink, RouterLinkActive, RouterOutlet} from '@angular/router';
import {CommonModule} from '@angular/common';
import {HeaderComponent} from './components/header/header.component';
import {AuthService} from './services/auth.service';
import {MatSortModule} from '@angular/material/sort';
import {BreadcrumbComponent} from './components/breadcrumb/breadcrumb.component';
import {LlmService} from './services/llm.service';

@Component({
    selector: 'app-root',
    imports: [CommonModule, RouterOutlet, MatSortModule, RouterLink, RouterLinkActive, HeaderComponent, BreadcrumbComponent],
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'routing-app';
  private authService = inject(AuthService);
  private readonly llmService = inject(LlmService)

  ngOnInit() {
    this.authService.autoLogin().subscribe();
    this.llmService.getLLM().subscribe()
  }
}
