import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EauDeToilette } from './eau-de-toilette';

describe('EauDeToilette', () => {
  let component: EauDeToilette;
  let fixture: ComponentFixture<EauDeToilette>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EauDeToilette]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EauDeToilette);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
