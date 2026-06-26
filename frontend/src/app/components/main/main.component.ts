import {Component, inject, OnInit} from '@angular/core';
import {QuizTableComponent} from '../quiz-table/quiz-table.component';
import {Role, User} from '../../models/User';
import {AuthService} from '../../services/auth.service';
import {AsyncPipe} from '@angular/common';
import {MatAnchor, MatButton} from '@angular/material/button';
import {RouterLink} from '@angular/router';
import {EspaceProfComponent} from '../espace-prof/espace-prof.component';
import {EspaceEleveComponent} from '../espace-eleve/espace-eleve.component';
import {EspaceAdminComponent} from '../espace-admin/espace-admin.component';
import {LoginComponent} from '../login/login.component';
import {CurrentUserStore} from '../../services/stores/CurrentUserStore';

@Component({
    selector: 'app-main',
    imports: [
        QuizTableComponent,
        AsyncPipe,
        MatAnchor,
        MatButton,
        RouterLink,
        EspaceProfComponent,
        EspaceEleveComponent,
        EspaceAdminComponent,
        LoginComponent
    ],
    templateUrl: './main.component.html',
    styleUrl: './main.component.scss'
})
export class MainComponent implements OnInit {
  protected readonly Role = Role;
  private currentUserStore = inject(CurrentUserStore);

  user: User | null = null;
  ngOnInit(): void {
    this.currentUserStore.getCurrentUser$().subscribe((user) => {
      this.user = user;
    });
  }
}
