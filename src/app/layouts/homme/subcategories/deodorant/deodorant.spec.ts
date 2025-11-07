import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Deodorant } from './deodorant';

describe('Deodorant', () => {
  let component: Deodorant;
  let fixture: ComponentFixture<Deodorant>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Deodorant]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Deodorant);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
