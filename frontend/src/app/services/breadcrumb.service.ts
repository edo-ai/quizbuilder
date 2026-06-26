// breadcrumb.service.ts
import { Injectable } from '@angular/core';
import { Router, NavigationEnd, ActivatedRoute } from '@angular/router';
import { filter, map } from 'rxjs/operators';
import {Breadcrumb} from '../models/Breadcrumb';
import {BehaviorSubject} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BreadcrumbService {
  private breadcrumbsSubject = new BehaviorSubject<Breadcrumb[]>([]); // Observable des breadcrumbs
  breadcrumbs$ = this.breadcrumbsSubject.asObservable(); // Exposer l'observable

  constructor(private router: Router, private activatedRoute: ActivatedRoute) {
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => {
        this.updateBreadcrumbs(this.activatedRoute.root);
      });
  }

  private updateBreadcrumbs(route: ActivatedRoute, url: string = '', breadcrumbs: Breadcrumb[] = []): void {
    const children: ActivatedRoute[] = route.children;
    if (children.length === 0) {
      let b=  [...breadcrumbs]
      b.unshift({label:"Accueil",url:''});
      this.breadcrumbsSubject.next(b);
      return;
    }

    for (const child of children) {
      const routeURL: string = child.snapshot.url.map((segment) => segment.path).join('/');
      if (routeURL !== '') {
        const label = child.snapshot.data['label'] || routeURL;
        breadcrumbs.push({ label, url: `${url}/${routeURL}` });
      }
      this.updateBreadcrumbs(child, `${url}/${routeURL}`, breadcrumbs);
    }
  }
}
