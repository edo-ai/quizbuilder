import {Component, inject, OnInit} from '@angular/core';
import {MatAnchor, MatButton} from '@angular/material/button';
import {AsyncPipe, NgOptimizedImage, TitleCasePipe} from '@angular/common';
import {Router, RouterLink} from '@angular/router';
import {Role, User} from '../../models/User';
import {AuthService} from '../../services/auth.service';
import {MatProgressSpinner} from '@angular/material/progress-spinner';
import {BreadcrumbComponent} from '../breadcrumb/breadcrumb.component';
import {MatFormField, MatLabel} from '@angular/material/form-field';
import {MatOption} from '@angular/material/core';
import {MatSelect} from '@angular/material/select';
import {CurrentUserStore} from '../../services/stores/CurrentUserStore';
import {MatInputModule} from '@angular/material/input';
import {MatIcon} from '@angular/material/icon';

@Component({
  selector: 'app-header',
  imports: [
    MatButton,
    NgOptimizedImage,
    MatAnchor,
    RouterLink,
    AsyncPipe,
    MatProgressSpinner,
    BreadcrumbComponent,
    MatFormField,
    MatLabel,
    MatOption,
    MatSelect,
    TitleCasePipe,
    MatIcon,
  ],
  templateUrl: './header.component.html',
  standalone: true,
  styleUrl: './header.component.scss'
})
export class HeaderComponent implements OnInit {
  user: User | null = null;
  roles: string[] = [];
  roleSelected: string = Role.ADMIN;

  constructor(
    private currentUserStore: CurrentUserStore,
    private authService: AuthService,
    private router: Router
  ) {
  }

  ngOnInit(): void {
    this.currentUserStore.getCurrentUser$().subscribe((user) => {
      this.user = user;
    });
    this.initializeRoles();
  }

  private initializeRoles(): void {
    this.roles = Object.values(Role);
  }

  onRoleChange(role: string): void {
    this.roleSelected = role;
    if (this.user) {
      this.user.temp_role = role as Role;
      this.currentUserStore.setCurrentUser(this.user)
    }
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  protected readonly Role = Role;
}
