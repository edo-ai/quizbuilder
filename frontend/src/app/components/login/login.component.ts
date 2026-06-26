import {Component, inject} from '@angular/core';
import {MatError, MatFormField, MatLabel} from '@angular/material/form-field';
import {MatInput} from '@angular/material/input';
import {MatIcon} from '@angular/material/icon';
import {MatCard, MatCardContent, MatCardModule} from '@angular/material/card';
import {MatButton} from '@angular/material/button';
import {AuthService} from '../../services/auth.service';
import {Router} from '@angular/router';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {MatProgressSpinner} from '@angular/material/progress-spinner';
import {MatOption} from "@angular/material/core";
import {MatSelect} from "@angular/material/select";

@Component({
  selector: 'app-login',
  imports: [
    MatFormField,
    MatInput,
    MatLabel,
    MatIcon,
    MatCard,
    MatCardContent,
    MatCardModule,
    MatButton,
    FormsModule,
    MatProgressSpinner,
    MatError,
    MatOption,
    MatSelect,
    ReactiveFormsModule
  ],
  templateUrl: './login.component.html',
  standalone: true,
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  email: string = '';
  password: string = '';
  errorMessage: string = '';
  isLoading = false;
  private authService = inject(AuthService);
  private router = inject(Router);
  form: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]],
    });
  }

  onLogin(): void {
    if (this.form.invalid) return;
    this.resetState();
    this.isLoading = true;
    this.authService.login(this.form.value.email, this.form.value.password).subscribe({
      next: this.handleLoginSuccess.bind(this),
      error: this.handleLoginError.bind(this),
    });
  }

  private resetState(): void {
    this.errorMessage = '';
  }

  private handleLoginSuccess(): void {
    this.router.navigate(['/']);
    this.isLoading = false;
  }

  private handleLoginError(): void {
    this.errorMessage = 'Erreur lors de la connexion';
    this.isLoading = false;
  }
}
