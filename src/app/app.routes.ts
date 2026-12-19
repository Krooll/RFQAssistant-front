import { Routes } from '@angular/router';
import { roleGuard } from '@core/guards/role-guard/role-guard';
import { loggedGuard } from '@core/guards/logged-guard/logged-guard';
import { projectResolver } from '@features/project-component/resolver/project-resolver';
import { Roles } from '@core/core-dtos/roles/roles';
import { activateUserResolver } from '@features/activate-user-component/resolver/activate-user-resolver';
import { ActivateUserService } from '@features/activate-user-component/activate-user-service';
import { activateUserGuard } from '@core/guards/activate-user-guard/activate-user-guard';
import { supplierProjectResolver } from '@features/supplier-project/resolver/supplier-project-resolver';
import { dashboardRedirectGuard } from '@core/guards/dashboard-redirect-guard/dashboard-redirect-guard';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'auth/login',
  },
  {
    path: 'auth/login',
    loadComponent: () => import('@features/auth-component/login/login').then((m) => m.Login),
    canActivate: [loggedGuard],
  },
  {
    path: 'activate-user',
    loadComponent: () =>
      import('@features/activate-user-component/activate-user/activate-user').then((m) => m.ActivateUser),
    canActivate: [activateUserGuard],
    providers: [ActivateUserService],
    resolve: { userData: activateUserResolver },
  },
  {
    path: 'unauthorized',
    loadComponent: () =>
      import('@features/unauthorized-component/unauthorized/unauthorized').then((m) => m.Unauthorized),
  },
  {
    path: 'dashboard',
    loadComponent: () => import('@features/dashboard-component/dashboard/dashboard').then((m) => m.Dashboard),
    canActivate: [roleGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: dashboardRedirectGuard,
      },
      {
        path: 'project',
        loadComponent: () => import('@features/project-component/project/project').then((m) => m.Project),
        canActivate: [roleGuard],
        data: { roles: [Roles.admin, Roles.manager, Roles.employee] },
      },
      {
        path: 'supplier-project',
        loadComponent: () =>
          import('@features/supplier-project/supplier-project/supplier-project').then((m) => m.SupplierProject),
        canActivate: [roleGuard],
        resolve: { supplierData: supplierProjectResolver },
        data: { roles: [Roles.supplier] },
      },
      {
        path: 'project/form/:id',
        loadComponent: () => import('@features/project-component/project-form/project-form').then((m) => m.ProjectForm),
        canActivate: [roleGuard],
        resolve: { projectData: projectResolver },
        data: { roles: [Roles.admin, Roles.manager, Roles.employee] },
      },
      {
        path: 'user',
        loadComponent: () => import('@features/user-component/user/user').then((m) => m.User),
        canActivate: [roleGuard],
        data: { roles: [Roles.admin, Roles.manager] },
      },
      {
        path: 'material',
        loadComponent: () => import('@features/material-component/material/material').then((m) => m.Material),
        canActivate: [roleGuard],
        data: { roles: [Roles.admin, Roles.manager] },
      },
      {
        path: 'process',
        loadComponent: () => import('@features/process-component/process/process').then((m) => m.Process),
        canActivate: [roleGuard],
        data: { roles: [Roles.admin, Roles.manager] },
      },
      {
        path: 'supplier',
        loadComponent: () => import('@features/supplier-component/supplier/supplier').then((m) => m.Supplier),
        canActivate: [roleGuard],
        data: { roles: [Roles.admin, Roles.manager] },
      },
    ],
  },
];
