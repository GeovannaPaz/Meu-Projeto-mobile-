import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FirebaseCrudPage } from './firebase-crud.page';

describe('FirebaseCrudPage', () => {
  let component: FirebaseCrudPage;
  let fixture: ComponentFixture<FirebaseCrudPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(FirebaseCrudPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
