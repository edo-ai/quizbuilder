import {Component, inject, Input, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {MatFormField} from '@angular/material/form-field';
import {MatCard, MatCardModule} from '@angular/material/card';
import {MatButtonModule} from '@angular/material/button';
import {MatInputModule} from '@angular/material/input';
import {User} from '../../models/User';
import {CurrentUserStore} from '../../services/stores/CurrentUserStore';
import {UserService} from '../../services/user.service';
import {SnackbarService} from '../../services/snackbar.service';
import {Router} from '@angular/router';
import {AuthService} from '../../services/auth.service';

@Component({
  selector: 'app-my-info',
  imports: [
    FormsModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    ReactiveFormsModule
  ],
  templateUrl: './my-info.component.html',
  standalone: true,
  styleUrl: './my-info.component.scss'
})
export class MyInfoComponent implements OnInit {
  private currentUserStore = inject(CurrentUserStore);
  private userService = inject(UserService)
  private snackbarService = inject(SnackbarService);
  userForm: FormGroup;
  user: User | null = null;

  private router = inject(Router);
  private readonly authService = inject(AuthService);


  constructor(private fb: FormBuilder) {
    this.userForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      old_password: ['', Validators.required],
      new_password: ['', Validators.required]
    });
  }

  ngOnInit() {
    this.currentUserStore.getCurrentUser$().subscribe((user) => {
      if (user) {
        this.user = user;
        this.userForm.patchValue({
          email: user.mail,
        });
      }
    });
  }

  saveChanges() {
    if (this.userForm.valid) {
      const updatedUser = this.userForm.getRawValue(); // Récupérer les valeurs
      // alert('Les informations ont été mises à jour !');
      if (!this.user)
        return
      this.userService.updateInfo(this.user.id, this.user.mail,updatedUser.email, updatedUser.old_password, updatedUser.new_password).subscribe({
        next: () => {
          this.snackbarService.success('L\'utilisateur a été modifié');
          this.authService.logout();
          this.router.navigate(['/']);
        },
        error: (error) => {
          this.snackbarService.error("La modification a échoué");
        },
      });
      console.log("New :", updatedUser);
      console.log("Ancien :", this.user);
    }
  }
}
