import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';

import { LanguageModal } from './language-modal';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

describe('LanguageModal', () => {
  let component: LanguageModal;
  let fixture: ComponentFixture<LanguageModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LanguageModal, MAT_DIALOG_DATA],
    }).compileComponents();

    fixture = TestBed.createComponent(LanguageModal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
