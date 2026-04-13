import { Injectable } from '@angular/core';
import { jwtDecode } from 'jwt-decode';

@Injectable({
    providedIn: 'root'
})
export class JwtService {

    decodeToken(token: string): any {
        return jwtDecode(token);
    }

    getRole(): string | null {
        const token = localStorage.getItem('token');
        if (!token) return null;

        const decoded: any = jwtDecode(token);
        return decoded["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"];
    }

    getUserId(): number | null {
        const token = localStorage.getItem('token');
        if (!token) return null;

        const decoded: any = jwtDecode(token);
        return decoded.id;
    }
}