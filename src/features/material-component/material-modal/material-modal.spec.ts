import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';

import { MaterialModal } from './material-modal';
import { MaterialService } from '@features/material-component/material-service';

describe('MaterialModal', () => {
  let component: MaterialModal;
  let fixture: ComponentFixture<MaterialModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MaterialModal, MaterialService],
    }).compileComponents();

    fixture = TestBed.createComponent(MaterialModal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
