import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegistroMatricula } from './registro-matricula.component';

describe('RegistroMatricula', () => {
  let component: RegistroMatricula;
  let fixture: ComponentFixture<RegistroMatricula>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistroMatricula],
    }).compileComponents();

    fixture = TestBed.createComponent(RegistroMatricula);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
