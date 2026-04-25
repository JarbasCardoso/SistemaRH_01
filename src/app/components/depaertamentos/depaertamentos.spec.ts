import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Depaertamentos } from './depaertamentos';

describe('Depaertamentos', () => {
  let component: Depaertamentos;
  let fixture: ComponentFixture<Depaertamentos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Depaertamentos]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Depaertamentos);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
