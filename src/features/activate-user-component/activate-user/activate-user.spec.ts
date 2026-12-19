import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { ActivateUser } from './activate-user';
import { ActivatedRoute } from '@angular/router';

describe('ActivateUser', () => {
  let component: ActivateUser;
  let fixture: ComponentFixture<ActivateUser>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ActivateUser, ActivatedRoute],
    }).compileComponents();

    fixture = TestBed.createComponent(ActivateUser);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
