import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { MatIcon } from '@angular/material/icon';
import { MatDialog } from '@angular/material/dialog';
import { AuthService } from '@/app/services/api/auth.service';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { ChangePasswordDialog } from '@/app/components/dialogs/change-password/change-password.component';
import { rxResource } from '@angular/core/rxjs-interop';
import { catchError, of } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';
import { CustomSnackBarService } from '@/app/services/custom-snackbar.service';

@Component({
  selector: 'header-component',
  templateUrl: 'header.component.html',
  imports: [MatIcon, MatMenuModule, MatButtonModule, RouterLink],
})
export class HeaderComponent {
  private readonly api = inject(AuthService);
  private readonly router = inject(Router);
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(CustomSnackBarService);

  readonly userResource = rxResource({
    stream: () =>
      this.api.me().pipe(
        catchError((httpError: HttpErrorResponse) => {
          this.snackBar.error(httpError.error?.message || 'Erro ao carregar dados do usuário');
          return of(null);
        }),
      ),
  });

  logout() {
    this.api.logout().subscribe({
      next: () => {
        this.router.navigate(['/login']);
      },
    });
  }

  openDialog() {
    this.dialog.open(ChangePasswordDialog, {
      width: '300px',
      enterAnimationDuration: '500ms',
      exitAnimationDuration: '300ms',
    });
  }
}
