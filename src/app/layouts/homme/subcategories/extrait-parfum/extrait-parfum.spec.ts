import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExtraitParfum } from './extrait-parfum';

describe('ExtraitParfum', () => {
  let component: ExtraitParfum;
  let fixture: ComponentFixture<ExtraitParfum>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ExtraitParfum]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExtraitParfum);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
