import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MascotasListComponent } from './mascotas-list';

describe('MascotasListComponent', () => {
  let component: MascotasListComponent;
  let fixture: ComponentFixture<MascotasListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MascotasListComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(MascotasListComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
