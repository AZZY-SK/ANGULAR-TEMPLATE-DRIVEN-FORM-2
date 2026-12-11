import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Templatedrivenform2Component } from './templatedrivenform2.component';

describe('Templatedrivenform2Component', () => {
  let component: Templatedrivenform2Component;
  let fixture: ComponentFixture<Templatedrivenform2Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Templatedrivenform2Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Templatedrivenform2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
