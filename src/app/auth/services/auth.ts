import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'https://fashion-backend-for-deployement.onrender.com/api/auth';

  // eslint-disable-next-line @angular-eslint/prefer-inject
  constructor(private http: HttpClient) { }

  sendOtp(mobileNumber: string): Observable<any> {
    return this.http.post(
      `${this.apiUrl}/send-otp`,
      { mobileNumber }
    );
  }

  verifyOtp(mobileNumber: string, otp: string): Observable<any> {
    return this.http.post(
      `${this.apiUrl}/verify-otp`,
      { mobileNumber, otp }
    );
  }

  registerUser(userData: any): Observable<any> {
    return this.http.post(
      `${this.apiUrl}/register`,
      userData
    );
  }
  loginUser(credentials: any): Observable<any> {
    return this.http.post(
      `${this.apiUrl}/login`,
      credentials
    );
  }

  getcurrentUser(): Observable<any> {
    return this.http.get(
      `${this.apiUrl}/current-user`
    );
  }
}
