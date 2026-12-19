import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';

import { Supplier } from './supplier';
import { TranslateService } from '@ngx-translate/core';

describe('Supplier', () => {
  let component: Supplier;
  let fixture: ComponentFixture<Supplier>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Supplier],
      providers: [TranslateService],
    }).compileComponents();

    fixture = TestBed.createComponent(Supplier);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
