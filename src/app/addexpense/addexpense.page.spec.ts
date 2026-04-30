import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AddexpensePage } from './addexpense.page';

describe('AddexpensePage', () => {
  let component: AddexpensePage;
  let fixture: ComponentFixture<AddexpensePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(AddexpensePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
