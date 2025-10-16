import { HttpClient } from "@angular/common/http";
import { inject, Inject, Injectable, signal } from "@angular/core";
import { LoginRequest, LoginResponse, User } from "../models/auth.model";
import { catchError, map, Observable, of } from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:3000/auth';

  private readonly _isLoggedIn = signal<boolean>(false);
  private readonly _currentUser = signal<User | null>(null);

  readonly isLoggedIn = this._isLoggedIn.asReadonly();
  readonly currentUser = this._currentUser.asReadonly();

  private generateFakeToken(): string {
    return 'fake-jwt-token-' + Date.now() + '-' + Math.random();
  }

  login(credentials: LoginRequest): Observable<LoginResponse> {
    return this.http.get<any>(this.apiUrl).pipe(
      map(authData => {
        const user = authData.users.find((u: any) => u.email === credentials.email && u.password === credentials.password);

        if (user) {
          const token = this.generateFakeToken();

          localStorage.setItem('authToken', token);
          localStorage.setItem('currentUser', JSON.stringify(user));

          this._isLoggedIn.set(true);
          this._currentUser.set(user);

          const respone: LoginResponse = {
            success: true,
            token,
            user,
            message: 'dang nhap thanh cong'
          };
          return respone;
        } else {
          throw new Error('email hoac mat khau khong dung');
        }
      }),
      catchError(() => {
        const errResponse: LoginResponse = {
          success: false,
          token: '',
          user: {} as User,
          message: 'dang nhap that bai: '
        };
        return of(errResponse);
      })
    );
  }

  logout(): void {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('current_user');

    this._isLoggedIn.set(false);
    this._currentUser.set(null);
  }

  private checkStoredAuth(): void {
    const token = localStorage.getItem('auth_token');
    const userStr = localStorage.getItem('current_user');

    if( token && userStr ) {
      try {
        const user: User = JSON.parse(userStr) as User;
        this._isLoggedIn.set(true);
        this._currentUser.set(user);
      } catch (error) {
        this.logout();
      }
    }
  }

  constructor() {
    this.checkStoredAuth(); //check localStg
  }
}


