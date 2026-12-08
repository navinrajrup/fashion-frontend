import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SideComponent } from './sideComponent';

describe('SideComponent', () => {
  let component: SideComponent;
  let fixture: ComponentFixture<SideComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SideComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(SideComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
