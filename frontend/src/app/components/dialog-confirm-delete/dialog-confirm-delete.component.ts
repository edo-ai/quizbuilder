import {Component, Inject} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialogActions, MatDialogContent, MatDialogRef} from '@angular/material/dialog';
import {MatButton} from '@angular/material/button';

class ConfirmDeleteDialogComponent {
}

@Component({
  selector: 'app-dialog-confirm-delete',
  imports: [
    MatDialogContent,
    MatDialogActions,
    MatButton
  ],
  templateUrl: './dialog-confirm-delete.component.html',
  standalone: true,
  styleUrl: './dialog-confirm-delete.component.scss'
})
export class DialogConfirmDeleteComponent {

  constructor(
    public dialogRef: MatDialogRef<ConfirmDeleteDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { itemName: string }
  ) {}

  onConfirm(): void {
    this.dialogRef.close(true); // Renvoie "true" pour confirmer
  }

  onCancel(): void {
    this.dialogRef.close(false); // Renvoie "false" pour annuler
  }
}
