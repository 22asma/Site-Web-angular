import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Homme } from './homme';

describe('Homme', () => {
  let component: Homme;
  let fixture: ComponentFixture<Homme>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Homme]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Homme);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
