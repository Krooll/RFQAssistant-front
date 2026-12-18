import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';

import { SupplierModal } from './supplier-modal';

describe('SupplierModal', () => {
  let component: SupplierModal;
  let fixture: ComponentFixture<SupplierModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SupplierModal],
    }).compileComponents();

    fixture = TestBed.createComponent(SupplierModal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
