import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface User {
    userId?: number;
    name: string;
    email: string;
    password?: string;
    role: string;
}

@Injectable({
    providedIn: 'root',
})
export class UserService {
    private apiUrl = 'https://shoppingmall-user.onrender.com/api/users';
    private http = inject(HttpClient);

    getUsers(): Observable<User[]> {
        return this.http.get<User[]>(`${this.apiUrl}/getall`);
    }

    getUserById(id: number): Observable<User> {
        return this.http.get<User>(`${this.apiUrl}/getuser/${id}`);
    }

    createUser(user: User): Observable<User> {
        return this.http.post<User>(`${this.apiUrl}/create`, user);
    }

    updateUser(id: number, user: User): Observable<User> {
        return this.http.put<User>(`${this.apiUrl}/updateuser/${id}`, user);
    }

    deleteUser(id: number): Observable<string> {
        return this.http.delete(`${this.apiUrl}/deleteuser/${id}`, { responseType: 'text' });
    }
}
