import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { CitaPruebaComponent } from './cita-prueba.component';

describe('CitaPruebaComponent', () => {
  let component: CitaPruebaComponent;
  let fixture: ComponentFixture<CitaPruebaComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [CitaPruebaComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CitaPruebaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
