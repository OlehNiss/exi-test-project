import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UsersGenderFilterComponent } from './users-gender-filter.component';

describe('UsersGenderFilterComponent', () => {
  let component: UsersGenderFilterComponent;
  let fixture: ComponentFixture<UsersGenderFilterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UsersGenderFilterComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UsersGenderFilterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
