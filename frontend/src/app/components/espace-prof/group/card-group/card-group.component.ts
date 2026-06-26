import {Component, EventEmitter, inject, Input, Output} from '@angular/core';
import {User} from '../../../../models/User';
import {Group} from '../../../../models/Group';
import {MatIcon} from '@angular/material/icon';
import {MatIconButton} from '@angular/material/button';
import {DialogConfirmDeleteComponent} from '../../../dialog-confirm-delete/dialog-confirm-delete.component';
import {MatDialog} from '@angular/material/dialog';
import {MatSnackBar} from '@angular/material/snack-bar';
import {ModalGroupComponent} from '../modal-group/modal-group.component';
import {GroupService} from '../../../../services/group.service';
import {DialogService} from '../../../../services/dialog.service';

@Component({
  selector: 'app-card-group',
  imports: [
    MatIcon,
    MatIconButton
  ],
  templateUrl: './card-group.component.html',
  standalone: true,
  styleUrl: './card-group.component.scss'
})
export class CardGroupComponent {
  @Input() group!: Group;
  @Output() delete = new EventEmitter<number>()
  @Output() update = new EventEmitter<{ value: number, data: any }>();
  private readonly dialogService = inject(DialogService);


  checkRolePresence(users: User[], role: string): boolean {
    return users.some(user => user.role === role);
  }


  editGroup(group: Group): void {
    const dialogRef = this.dialogService.openLarge(ModalGroupComponent, {
      data: group,
    });

    dialogRef.afterClosed().subscribe((groupUpdated) => {
      if (groupUpdated) {
        const baseGroup = group
        let request;
        if (!baseGroup) {
          request = {
            name: groupUpdated.groupName,
            usersToAdd: groupUpdated.users.map((user: User) => user.id),
            usersToRemove: []
          };
        }

        // Récupérer les IDs des utilisateurs précédents et nouveaux
        const previousUserIds = baseGroup.users.map((user: User) => user.id);
        const newUserIds = groupUpdated.users.map((user: User) => user.id);

        // Trouver les utilisateurs à ajouter (présents dans le nouveau mais pas dans l'ancien)
        const usersToAdd = newUserIds.filter((id: number) => !previousUserIds.includes(id));

        // Trouver les utilisateurs à supprimer (présents dans l'ancien mais pas dans le nouveau)
        const usersToRemove = previousUserIds.filter((id: number) => !newUserIds.includes(id));

        request = {
          name: groupUpdated.groupName,
          usersToAdd,
          usersToRemove
        };
        this.update.emit({value: group.id, data: request});
      }
    });
  }

  openConfirmDialog(): void {
    const dialogRef = this.dialogService.open(DialogConfirmDeleteComponent, {
      data: {itemName: this.group.name},
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.delete.emit(this.group.id); // Émet l'ID du groupe à supprimer
      } else {
        console.log('Suppression annulée.');
      }
    });
  }
}
