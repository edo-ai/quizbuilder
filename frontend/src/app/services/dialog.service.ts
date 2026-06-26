import { Injectable } from '@angular/core';
import { MatDialog, MatDialogConfig, MatDialogRef } from '@angular/material/dialog';
import { ComponentType } from '@angular/cdk/portal';

@Injectable({
  providedIn: 'root'
})
export class DialogService {

  // Configuration pour les petites modales
  private readonly smallConfig: MatDialogConfig = {
    width: '30%',
    maxWidth: '600px'
  };

  // Configuration pour les grandes modales
  private readonly largeConfig: MatDialogConfig = {
    width: '80%',
    maxWidth: '1200px'
  };

  constructor(private dialog: MatDialog) {}

  /**
   * Ouvre une modale avec la configuration par défaut
   */
  open<T, D = any>(
    component: ComponentType<T>,
    config: Partial<MatDialogConfig<D>> = {}
  ): MatDialogRef<T> {
    return this.dialog.open(component, {
      ...config
    });
  }

  /**
   * Ouvre une petite modale
   */
  openSmall<T, D = any>(
    component: ComponentType<T>,
    config: Partial<MatDialogConfig<D>> = {}
  ): MatDialogRef<T> {
    return this.dialog.open(component, {
      ...this.smallConfig,
      ...config
    });
  }

  /**
   * Ouvre une grande modale
   */
  openLarge<T, D = any>(
    component: ComponentType<T>,
    config: Partial<MatDialogConfig<D>> = {}
  ): MatDialogRef<T> {
    return this.dialog.open(component, {
      ...this.largeConfig,
      ...config
    });
  }

  /**
   * Ouvre une modale de confirmation
   */
  openConfirmation<T, D = any>(
    component: ComponentType<T>,
    config: Partial<MatDialogConfig<D>> = {}
  ): MatDialogRef<T> {
    return this.dialog.open(component, {
      ...this.smallConfig,
      disableClose: true, // Empêche la fermeture en cliquant à l'extérieur
      width: '400px',
      ...config
    });
  }

  /**
   * Ouvre une modale en plein écran
   */
  openFullscreen<T, D = any>(
    component: ComponentType<T>,
    config: Partial<MatDialogConfig<D>> = {}
  ): MatDialogRef<T> {
    return this.dialog.open(component, {
      width: '100%',
      maxWidth: '100vw',
      height: '100%',
      maxHeight: '100vh',
      ...config
    });
  }

  /**
   * Ouvre une modale de formulaire
   */
  openForm<T, D = any>(
    component: ComponentType<T>,
    config: Partial<MatDialogConfig<D>> = {}
  ): MatDialogRef<T> {
    return this.dialog.open(component, {
      width: '600px',
      disableClose: true, // Empêche la perte accidentelle des données du formulaire
      ...config
    });
  }

  /**
   * Ferme toutes les modales ouvertes
   */
  closeAll(): void {
    this.dialog.closeAll();
  }
}
