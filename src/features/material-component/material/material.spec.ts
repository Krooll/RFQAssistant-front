import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';

import { Material } from './material';
import { TranslateService } from '@ngx-translate/core';

describe('Material', () => {
  let component: Material;
  let fixture: ComponentFixture<Material>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Material],
      providers: [TranslateService],
    }).compileComponents();

    fixture = TestBed.createComponent(Material);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
