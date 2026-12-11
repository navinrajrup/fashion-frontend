
import { Component, inject, signal, computed } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { NavController } from '@ionic/angular';

// ===============================
// ADDRESS INTERFACE
// ===============================

export interface DeliveryAddress {
  id: number;
  type: 'Home' | 'Work' | 'Other';
  fullName: string;
  mobile: string;
  house: string;
  area: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
}

// ===============================
// PAYMENT TYPE
// ===============================

type PaymentMethod =
  | 'upi'
  | 'card'
  | 'netbanking'
  | 'cod';

// ===============================
// COMPONENT
// ===============================

@Component({
  selector: 'app-checkout',
  templateUrl: './checkoutComponent.html',
  styleUrls: ['./checkoutComponent.scss'],
  standalone: false,
})
export class CheckoutPage {

  private fb = inject(FormBuilder);
  private navCtrl = inject(NavController);

  // ===============================
  // ADDRESS MANAGEMENT
  // ===============================

  addresses = signal<DeliveryAddress[]>([
    {
      id: 1,
      type: 'Home',
      fullName: 'Navin Kumar',
      mobile: '9876543210',
      house: 'House No. 101',
      area: 'Main Road',
      city: 'Patna',
      state: 'Bihar',
      pincode: '800001',
      isDefault: true
    },
    {
      id: 2,
      type: 'Work',
      fullName: 'Navin Kumar',
      mobile: '9876543210',
      house: 'Office No. 202',
      area: 'Sector 62',
      city: 'Noida',
      state: 'Uttar Pradesh',
      pincode: '201301',
      isDefault: false
    }
  ]);

  selectedAddressId = signal<number | null>(1);

  selectedAddress = computed(() =>
    this.addresses().find(
      address => address.id === this.selectedAddressId()
    ) ?? null
  );

  selectAddress(id: number | null) {
    if (id === null) return;

    const addressExists = this.addresses().some(
      address => address.id === id
    );

    if (addressExists) {
      this.selectedAddressId.set(id);
    }
  }

  // ===============================
  // ADDRESS MODAL
  // ===============================

  isAddressModalOpen = false;

  selectedAddressType: 'Home' | 'Work' | 'Other' = 'Home';

  addressForm = this.fb.group({
    fullName: ['', Validators.required],
    mobile: [
      '',
      [Validators.required, Validators.pattern(/^[6-9]\d{9}$/)]
    ],
    pincode: [
      '',
      [Validators.required, Validators.pattern(/^\d{6}$/)]
    ],
    house: ['', Validators.required],
    area: ['', Validators.required],
    city: ['', Validators.required],
    state: ['', Validators.required]
  });

  openAddressModal() {
    this.addressForm.reset();
    this.selectedAddressType = 'Home';
    this.isAddressModalOpen = true;
  }

  closeAddressModal() {
    this.isAddressModalOpen = false;
  }

  setAddressType(type: 'Home' | 'Work' | 'Other') {
    this.selectedAddressType = type;
  }

  // ===============================
  // SAVE NEW ADDRESS
  // ===============================

  saveAddress() {

    if (this.addressForm.invalid) {
      this.addressForm.markAllAsTouched();
      return;
    }

    const formValue = this.addressForm.getRawValue();

    const newAddress: DeliveryAddress = {
      id: Date.now(),
      type: this.selectedAddressType,
      fullName: formValue.fullName!,
      mobile: formValue.mobile!,
      house: formValue.house!,
      area: formValue.area!,
      city: formValue.city!,
      state: formValue.state!,
      pincode: formValue.pincode!,
      isDefault: this.addresses().length === 0
    };

    this.addresses.update(current => [
      ...current,
      newAddress
    ]);

    // Automatically select newly added address
    this.selectedAddressId.set(newAddress.id);

    this.closeAddressModal();
  }

  // ===============================
  // TRY AT HOME
  // ===============================

  isTryAtHomeSelected = false;

  convenienceFee = 99;

  toggleTryAtHome(event: CustomEvent<{ checked: boolean }>) {

    this.isTryAtHomeSelected = event.detail.checked;

    // COD is not available for Try at Home
    if (this.isTryAtHomeSelected && this.selectedPayment === 'cod') {
      this.selectedPayment = 'upi';
    }
  }

  get isCodDisabled(): boolean {
    return this.isTryAtHomeSelected;
  }

  // ===============================
  // PAYMENT SELECTION
  // ===============================

  selectedPayment: PaymentMethod = 'upi';

  selectPayment(method: PaymentMethod) {

    if (method === 'cod' && this.isCodDisabled) {
      return;
    }

    this.selectedPayment = method;
  }

  // ===============================
  // UPI FORM
  // ===============================

  upiForm = this.fb.group({
    upiId: [
      '',
      [
        Validators.required,
        Validators.pattern(/^[\w.-]+@[\w.-]+$/)
      ]
    ]
  });

  verifyUpi() {

    if (this.upiForm.invalid) {
      this.upiForm.markAllAsTouched();
      return;
    }

    // Integrate UPI verification API here
    console.log('UPI ID:', this.upiForm.value.upiId);
  }

  // ===============================
  // CARD FORM
  // ===============================

  cardForm = this.fb.group({
    cardNumber: [
      '',
      [
        Validators.required,
        Validators.pattern(/^\d{16}$/)
      ]
    ],
    expiry: [
      '',
      [
        Validators.required,
        Validators.pattern(/^(0[1-9]|1[0-2])\/\d{2}$/)
      ]
    ],
    cvv: [
      '',
      [
        Validators.required,
        Validators.pattern(/^\d{3,4}$/)
      ]
    ]
  });

  // ===============================
  // NET BANKING
  // ===============================

  banks: string[] = [
    'State Bank of India',
    'HDFC Bank',
    'ICICI Bank',
    'Axis Bank',
    'Punjab National Bank',
    'Bank of Baroda',
    'Kotak Mahindra Bank',
    'Canara Bank'
  ];

  selectedBank = '';

  // ===============================
  // ORDER SUMMARY
  // ===============================

  itemTotal = 2499;

  deliveryCharges = 0;

  get totalPayable(): number {

    return this.itemTotal
      + (this.isTryAtHomeSelected ? this.convenienceFee : 0)
      + this.deliveryCharges;

  }

  // ===============================
  // ORDER PROCESSING
  // ===============================

  isProcessing = false;

  placeOrder() {

    const address = this.selectedAddress();

    if (!address) {
      console.error('Please select a delivery address.');
      return;
    }

    if (this.selectedPayment === 'upi' && this.upiForm.invalid) {
      this.upiForm.markAllAsTouched();
      return;
    }

    if (this.selectedPayment === 'card' && this.cardForm.invalid) {
      this.cardForm.markAllAsTouched();
      return;
    }

    if (
      this.selectedPayment === 'netbanking' &&
      !this.selectedBank
    ) {
      console.error('Please select your bank.');
      return;
    }

    if (this.isProcessing) return;

    this.isProcessing = true;

    const orderPayload = {
      deliveryAddress: address,
      paymentMethod: this.selectedPayment,
      tryAtHome: this.isTryAtHomeSelected,
      itemTotal: this.itemTotal,
      convenienceFee: this.isTryAtHomeSelected
        ? this.convenienceFee
        : 0,
      deliveryCharges: this.deliveryCharges,
      totalPayable: this.totalPayable
    };

    console.log('Checkout Order Payload:', orderPayload);

    // Connect your order API here.
    // Reset isProcessing after API success/error.

    this.isProcessing = false;
  }

  // ===============================
  // NAVIGATION
  // ===============================

  goBack() {
    this.navCtrl.back();
  }

}
