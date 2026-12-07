import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AppRegistrationLogin } from './app-registration-login';

describe('AppRegistrationLogin', () => {
  let component: AppRegistrationLogin;
  let fixture: ComponentFixture<AppRegistrationLogin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AppRegistrationLogin]
    }).compileComponents();

    fixture = TestBed.createComponent(AppRegistrationLogin);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
