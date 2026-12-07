
import { Component, inject } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ValidationErrors,
  Validators
} from '@angular/forms';

import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { AuthService } from '../services/auth';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss'],
  standalone: false,
})
export class RegisterComponent {

  private fb = inject(FormBuilder);
  private router = inject(Router);
  private alertController = inject(AlertController);
  public authService = inject(AuthService);

  showPassword = false;
  isLoading = false;

  // Custom Password Match Validator
  passwordMatchValidator(control: AbstractControl): ValidationErrors | null {

    const password = control.get('password')?.value;
    const confirmPassword = control.get('confirmPassword')?.value;
    if (!confirmPassword) {
      return null;
    }

    return password === confirmPassword
      ? null
      : { passwordMismatch: true };
  }

  // Reactive Form
  registerForm = this.fb.group(
    {
      fullName: ['', [
        Validators.required,
        Validators.minLength(3)
      ]],

      mobileNumber: ['', [
        Validators.required,
        Validators.pattern(/^[6-9]\d{9}$/)
      ]],

      email: ['', [
        Validators.required,
        Validators.email
      ]],

      password: ['', [
        Validators.required,
        Validators.minLength(8)
      ]],

      confirmPassword: ['', [
        Validators.required
      ]],

      agreeTerms: [false, [
        Validators.requiredTrue
      ]]
    },
    {
      validators: this.passwordMatchValidator
    }
  );

  // Check Individual Field Validation
  isInvalid(controlName: string): boolean {

    const control = this.registerForm.get(controlName);

    return !!control &&
      control.invalid &&
      (control.touched || control.dirty);
  }

  // Register API
  async register() {

    this.registerForm.markAllAsTouched();

    if (this.registerForm.invalid) {
      return;
    }

    // Get complete form data
    const formData = this.registerForm.getRawValue();

    // Remove confirmPassword and agreeTerms from API payload
    const { confirmPassword, agreeTerms, ...payload } = formData;

    console.log('Registration Data:', payload);

    this.isLoading = true;
    const registrationFormData = this.registerForm.value;
    this.authService.registerUser(registrationFormData).subscribe({

      next: async (response) => {

        this.isLoading = false;

        this.router.navigate(['/app-login']);

        await this.showAlert(
          'Success',
          'Your account has been created successfully!'
        );


      },

      error: async (error) => {

        this.isLoading = false;

        console.error('Registration Error:', error);

        await this.showAlert(
          'Registration Failed',
          error?.error?.message || 'Something went wrong. Please try again.'
        );
      }

    });
  }

  goToLogin() {
    this.router.navigate(['/auth/login']);
  }

  private async showAlert(header: string, message: string) {

    const alert = await this.alertController.create({
      header,
      message,
      buttons: ['OK']
    });

    await alert.present();
  }
  onTermsChecked(event: any) {
    console.log('Terms checked:', event);
    const isChecked = event.detail.checked;
    this.registerForm.get('agreeTerms')?.setValue(isChecked);
  }
}
