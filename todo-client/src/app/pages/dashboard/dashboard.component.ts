import { DecimalPipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { catchError, of } from 'rxjs';
import { MatIconModule } from '@angular/material/icon';
import { DashboardService } from '@/app/services/api/dashboard.service';
import { HeaderComponent } from '@/app/components/header/header.component';
import { MatProgressBar } from '@angular/material/progress-bar';
import { MatTooltip } from '@angular/material/tooltip';
import { AuthService } from '@/app/services/api/auth.service';
import { HttpErrorResponse } from '@angular/common/http';
import { CustomSnackBarService } from '@/app/services/custom-snackbar.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [DecimalPipe, RouterLink, MatIconModule, HeaderComponent, MatProgressBar, MatTooltip],
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent {
  private readonly api = inject(DashboardService);
  private readonly authApi = inject(AuthService);
  private readonly snackBar = inject(CustomSnackBarService);

  readonly userResource = rxResource({
    stream: () =>
      this.authApi.me().pipe(
        catchError((httpError: HttpErrorResponse) => {
          this.snackBar.error(httpError.error?.message || 'Erro ao carregar dados do usuário');
          return of(null);
        }),
      ),
  });

  readonly summary = toSignal(
    this.api.getSummary().pipe(
      catchError((httpError: HttpErrorResponse) => {
        this.snackBar.error(
          httpError.error.message || 'Não foi possível carregar os dados do dashboard.',
        );
        return of(null);
      }),
    ),
    { initialValue: null },
  );
}
