
import { Component, inject } from '@angular/core';
import { SecureStorage } from '@aparajita/capacitor-secure-storage';
import {
  FormBuilder,
  Validators,
  FormGroup
} from '@angular/forms';

import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';

import { AuthService } from '../services/auth';
import { Token } from '../../core/services/token';

@Component({
  selector: 'app-app-registration-login',
  standalone: false,
  templateUrl: './app-registration-login.html',
  styleUrl: './app-registration-login.scss'
})
export class AppRegistrationLoginComponent {


  private fb = inject(FormBuilder);
  private router = inject(Router);
  private alertController = inject(AlertController);

  public authService = inject(AuthService);
  private tokenService = inject(Token);

  showPassword = false;
  isLoading = false;
  loginForm!: FormGroup;
  // Reactive Login Form
  constructor() {
    this.loginForm = this.fb.group({
      email: [
        '',
        [
          Validators.required,
          Validators.email
        ]
      ],
      password: [
        '',
        [
          Validators.required,
          Validators.minLength(8)
        ]
      ]
    });
  }


  // Check Field Validation
  isInvalid(controlName: string): boolean {

    const control = this.loginForm.get(controlName);

    return !!control &&
      control.invalid &&
      (control.touched || control.dirty);
  }


  // Login API
  login() {

    this.loginForm.markAllAsTouched();

    if (this.loginForm.invalid) {
      return;
    }

    this.isLoading = true;

    const payload = this.loginForm.getRawValue();

    this.authService.loginUser(payload).subscribe({

      next: async (response: any) => {

        try {

          // Save JWT Token Securely
          this.tokenService.setToken(response.token);
          this.isLoading = false;

          await this.showAlert(
            'Welcome Back!',
            'You have logged in successfully.'
          );

          // Navigate to Home
          this.router.navigate(['/pages/home']);

        } catch (error) {

          this.isLoading = false;

          console.error('Token Storage Error:', error);

          await this.showAlert(
            'Error',
            'Unable to save authentication token.'
          );
        }

      },

      error: async (error) => {

        this.isLoading = false;

        console.error('Login Error:', error);

        await this.showAlert(
          'Login Failed',
          error?.error?.message ||
          'Invalid email or password. Please try again.'
        );

      }

    });

  }


  // Forgot Password
  forgotPassword() {

    this.router.navigate(['/auth/forgot-password']);

  }


  // Navigate to Registration
  goToRegister() {

    this.router.navigate(['/auth/register']);

  }


  // Google / Apple Login Placeholder
  async socialLoginUnavailable(provider: string) {

    await this.showAlert(
      `${provider} Login`,
      `${provider} authentication is not configured yet.`
    );

  }


  // Common Alert
  private async showAlert(
    header: string,
    message: string
  ) {

    const alert = await this.alertController.create({

      header,
      message,
      buttons: ['OK'],

      cssClass: 'custom-alert'

    });

    await alert.present();

  }

}

