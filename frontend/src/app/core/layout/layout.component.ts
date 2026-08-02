import { Component, signal } from '@angular/core';
import { Router, RouterModule, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { filter } from 'rxjs/operators';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDividerModule } from '@angular/material/divider';
import { AuthService } from '../services/auth.service';

interface NavItem {
  label: string;
  icon: string;
  route: string;
}

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatSidenavModule,
    MatToolbarModule,
    MatListModule,
    MatIconModule,
    MatButtonModule,
    MatMenuModule,
    MatTooltipModule,
    MatDividerModule,
  ],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.scss',
})
export class LayoutComponent {
  sidebarOpen = signal(true);

  readonly navItems: NavItem[] = [
    { label: 'Inicio',       icon: 'dashboard',   route: '/dashboard' },
    { label: 'Matrículas',   icon: 'school',           route: '/matriculas' },
    { label: 'Carreras',     icon: 'account_balance',  route: '/carreras' },
    { label: 'Materias',     icon: 'menu_book',        route: '/materias' },
    { label: 'Estudiantes',  icon: 'group',            route: '/estudiantes' },
    { label: 'Profesores',   icon: 'person_pin',       route: '/profesores' },
  ];

  pageTitle = signal('Inicio');

  constructor(
    readonly authService: AuthService,
    private readonly router: Router,
  ) {
    // Actualizar el título según la ruta activa
    this.router.events
      .pipe(filter(e => e instanceof NavigationEnd))
      .subscribe(() => {
        const url = this.router.url;
        const match = this.navItems.find(i => url.startsWith(i.route));
        this.pageTitle.set(match?.label ?? 'EduFlow');
      });
  }

  toggleSidebar(): void {
    this.sidebarOpen.update(v => !v);
  }

  logout(): void {
    this.authService.logout();
  }

  get userInitials(): string {
    const user = this.authService.currentUser();
    if (!user) return 'U';
    return `${user.nombres[0] ?? ''}${user.apellidos[0] ?? ''}`.toUpperCase();
  }

  get userFullName(): string {
    const user = this.authService.currentUser();
    return user ? `${user.nombres} ${user.apellidos}` : '';
  }

  get userRole(): string {
    const roleMap: Record<string, string> = {
      ADMIN: 'Administrador',
      PROFESOR: 'Profesor',
      ALUMNO: 'Estudiante',
    };
    const rol = this.authService.currentUser()?.rol ?? '';
    return roleMap[rol] ?? rol;
  }
}
