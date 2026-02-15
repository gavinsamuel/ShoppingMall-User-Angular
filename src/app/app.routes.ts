import { Routes } from '@angular/router';
import { UserList } from './components/user-list/user-list';
import { UserForm } from './components/user-form/user-form';
import { Login } from './components/login/login';
import { authGuard } from './auth.guard';

export const routes: Routes = [
    { path: 'login', component: Login },
    {
        path: '',
        canActivate: [authGuard],
        children: [
            { path: '', component: UserList },
            { path: 'add', component: UserForm },
            { path: 'edit/:id', component: UserForm },
        ]
    },
    { path: '**', redirectTo: '' }
];
