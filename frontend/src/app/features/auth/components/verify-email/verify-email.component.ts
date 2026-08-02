import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { AuthService } from '../../../../core/services/auth.service';

type VerifyState = 'pending' | 'loading' | 'success' | 'expired' | 'invalid';

@Component({
  selector: 'app-verify-email',
  standalone: true,
  imports: [CommonModule, RouterLink, MatCardModule, MatButtonModule, MatIconModule, MatProgressSpinnerModule],
  templateUrl: './verify-email.component.html',
  styleUrl: './verify-email.component.scss',
})
export class VerifyEmailComponent implements OnInit {
  state: VerifyState = 'pending';
  /** Email mostrado en el estado 'pending' (viene del registro). */
  registeredEmail = '';

  constructor(
    private readonly route: ActivatedRoute,
    private readonly authService: AuthService,
  ) {}

  ngOnInit(): void {
    this.registeredEmail = this.route.snapshot.queryParamMap.get('email') ?? '';
    const token = this.route.snapshot.queryParamMap.get('token');
    if (token) {
      this.verifyToken(token);
    }
  }

  private verifyToken(token: string): void {
    this.state = 'loading';
    this.authService.verifyEmail(token).subscribe({
      next: () => { this.state = 'success'; },
      error: (err: unknown) => {
        const code = (err as { error?: { code?: string } }).error?.code;
        this.state = code === 'TOKEN_EXPIRED' ? 'expired' : 'invalid';
      },
    });
  }
}
