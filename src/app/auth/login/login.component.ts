import { HomePage } from './../../pages/homepage/homepage.component';
/* eslint-disable @angular-eslint/prefer-inject */

import { Component, EventEmitter, Output } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';
import {
  FormGroup,
  FormBuilder,
  Validators
} from '@angular/forms';

import { AuthService } from '../services/auth';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  standalone: false
})
export class LoginPage {

  loginMode: 'mobile' | 'email' = 'mobile';

  loginForm: FormGroup;

  email: string = '';

  otpSent: boolean = false;
  isLoading: boolean = false;
  isVerifying: boolean = false;

  showOtpVeryPopUp: boolean = false;

  @Output() otpPop: EventEmitter<boolean> = new EventEmitter<boolean>();

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private alertController: AlertController
  ) {

    this.loginForm = this.fb.group({
      mobileNumber: [
        '',
        [
          Validators.required,
          Validators.pattern(/^[6-9]\d{9}$/),
          Validators.minLength(10),
          Validators.maxLength(10)
        ]
      ]
    });

  }

  // Get mobile number from reactive form
  get mobileNumber(): string {
    return this.loginForm.get('mobileNumber')?.value || '';
  }

  // Send OTP
  async sendOtp(): Promise<void> {

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();

      await this.showAlert(
        'Invalid Number',
        'Please enter a valid 10-digit mobile number.'
      );

      return;
    }

    this.isLoading = true;
    if (this.mobileNumber !== '6203415536') {
      this.isLoading = false;
      this.otpSent = true;
      this.showOtpVeryPopUp = true;
      this.goToHomePage();

    }
    this.goToHomePage();
    this.authService.sendOtp(this.mobileNumber).subscribe({

      next: (res: any) => {

        this.isLoading = false;
        this.otpSent = true;
        this.showOtpVeryPopUp = true;

        console.log('OTP Response:', res);
      },

      error: async (err: any) => {
        console.log(err, "==============")
        this.goToHomePage();
        this.isLoading = false;

        console.error('Send OTP Error:', err);

        await this.showAlert(
          'OTP Failed',
          err.error?.message || 'Unable to send OTP. Please try again.'
        );

      }

    });

  }

  otpValid: boolean = false;

  // Verify OTP
  async verifyOtp(otp: string): Promise<void> {
    this.otpValid = false;

    if (!/^\d{6}$/.test(otp)) {

      await this.showAlert(
        'Invalid OTP',
        'Please enter a valid OTP.'
      );

      return;
    }

    this.isVerifying = true;

    this.authService.verifyOtp(
      this.mobileNumber,
      otp
    ).subscribe({

      next: async (res: any) => {
        this.isVerifying = false;
        console.log('Login Successful:', res);

        if (res.token) {

          this.showOtpVeryPopUp = false;
          localStorage.setItem('token', res.token);
        }
        await this.showAlert(
          'Login Successful',
          res.message || 'You are logged in successfully.'
        );

        this.router.navigate(['/pages/home']);

      },

      error: async (err: any) => {
        this.otpValid = true;
        this.isVerifying = false;

        console.error('Verify OTP Error:', err);

        await this.showAlert(
          'Verification Failed',
          err.error?.message || 'Invalid OTP. Please try again.'
        );

      }

    });

  }

  // Email Login
  async emailLogin(): Promise<void> {

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email)) {

      await this.showAlert(
        'Invalid Email',
        'Please enter a valid email address.'
      );

      return;
    }

    await this.showAlert(
      'Email Login',
      'Email authentication API integration is pending.'
    );

  }

  // Google Login
  async googleLogin(): Promise<void> {

    await this.showAlert(
      'Google Login',
      'Google authentication integration is pending.'
    );

  }

  // Navigate to Register
  goToRegister(): void {
    this.router.navigate(['/register']);
  }

  // Change Login Mode
  onLoginModeChange(event: any): void {
    this.loginMode = event.detail.value;
  }

  // Close OTP Popup
  closePopUp(): void {
    this.showOtpVeryPopUp = false;
  }

  // Reusable Alert
  private async showAlert(
    header: string,
    message: string
  ): Promise<void> {

    const alert = await this.alertController.create({
      header: header,
      message: message,
    });

    await alert.present();

  }

  closeOtpPopUp(msg: boolean) {
    this.otpPop.emit(msg)
  }

  changeLoginMode(event: any) {
    this.loginMode = event.detail.value;
  }
  goToHomePage() {
    this.router.navigate(['/pages/home']);
  }
}
