import {
  Component, OnInit, OnDestroy, ViewChildren, QueryList, ElementRef,
  Input, Output, EventEmitter
} from '@angular/core';
@Component({
  selector: 'app-otp-verify-modal',
  templateUrl: './verify-otp.component.html',
  styleUrls: ['./verify-otp.component.scss'],
  standalone: false
})
export class OtpVerifyModalComponent implements OnInit, OnDestroy {

  @Input() mobileNumber = '';
  @Input() invalidOtp: boolean = false;
  @Input() isVerifying: boolean = false;
  @ViewChildren('otpInput') otpInputs!: QueryList<ElementRef>;

  // eslint-disable-next-line @angular-eslint/no-output-native
  @Output() close = new EventEmitter<void>();
  @Output() resend = new EventEmitter<void>();
  @Output() verify = new EventEmitter<string>();

  otpArray = [1, 2, 3, 4, 5, 6];
  otp: string[] = ['', '', '', '', '', ''];

  timer = 30;
  interval: any;

  ngOnInit() {
    this.startTimer();
  }

  startTimer() {
    this.timer = 30;

    this.interval = setInterval(() => {
      if (this.timer > 0) {
        this.timer--;
        this.resend.emit();
      } else {
        clearInterval(this.interval);
      }
    }, 1000);
  }

  onOtpInput(event: any, index: number) {
    const value = event.target.value.replace(/\D/g, '');
    this.otp[index] = value.slice(-1);
    event.target.value = this.otp[index];

    if (this.otp[index] && index < 5) {
      this.otpInputs.get(index + 1)?.nativeElement.focus();
    }
  }

  onOtpKeydown(event: KeyboardEvent, index: number) {
    if (event.key === 'Backspace' && !this.otp[index] && index > 0) {
      this.otpInputs.get(index - 1)?.nativeElement.focus();
    }
  }

  verifyOtp() {
    const enteredOtp = this.otp.join('');

    if (enteredOtp.length !== 6) {
      alert('Please enter complete OTP');
      return;
    }

    this.verify.emit(enteredOtp);
  }

  moveNext(event: any, index: number) {

    const input = event.target as HTMLInputElement;

    // Only numeric values
    const value = input.value.replace(/\D/g, '');

    // Set only one digit
    this.otp[index] = value.slice(-1);
    input.value = this.otp[index];

    // Move to next input
    if (this.otp[index] && index < 5) {
      this.otpInputs.get(index + 1)?.nativeElement.focus();
    }
  }

  resendOtp() {
    this.otp = ['', '', '', '', '', ''];
    this.startTimer();

    // Call backend resend OTP API here
  }

  closePopup() {
    this.close.emit();
  }
  handleOtpPopup() {

  }
  ngOnDestroy() {
    clearInterval(this.interval);
  }
}
