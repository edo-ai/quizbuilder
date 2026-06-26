import { Injectable } from '@angular/core';
import {MatSnackBar, MatSnackBarConfig} from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class SnackbarService {
  constructor(private snackBar: MatSnackBar) {}

  show(message: string, action: string = '', config?: MatSnackBarConfig) {
    const defaultConfig: MatSnackBarConfig = {
      duration: 3000,
      horizontalPosition: 'center',
      verticalPosition: 'bottom',
    };

    this.snackBar.open(message, action, { ...defaultConfig, ...config });
  }

  success(message: string) {
    this.show(message, 'Fermer', { panelClass: ['snackbar-success'] });
  }

  error(message: string) {
    this.show(message, 'Fermer', { panelClass: ['snackbar-error'] });
  }

  info(message: string) {
    this.show(message, 'Fermer', { panelClass: ['snackbar-info'] });
  }
}
