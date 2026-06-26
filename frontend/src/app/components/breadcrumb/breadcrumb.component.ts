import {Component, OnInit} from '@angular/core';
import {RouterLink} from '@angular/router';
import {BreadcrumbService} from '../../services/breadcrumb.service';
import {Breadcrumb} from '../../models/Breadcrumb';
import {MatIcon} from '@angular/material/icon';

@Component({
  selector: 'app-breadcrumb',
  imports: [
    RouterLink,
    MatIcon
  ],
  templateUrl: './breadcrumb.component.html',
  standalone: true,
  styleUrl: './breadcrumb.component.scss'
})
export class BreadcrumbComponent implements OnInit {
  breadcrumbs: Breadcrumb[] = [];

  constructor(private breadcrumbService: BreadcrumbService) {}

  ngOnInit(): void {
    this.breadcrumbService.breadcrumbs$.subscribe((breadcrumbs) => {
      this.breadcrumbs = breadcrumbs;
    });
  }
}
