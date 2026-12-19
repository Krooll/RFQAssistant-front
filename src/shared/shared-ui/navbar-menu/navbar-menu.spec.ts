import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';

import { NavbarMenu } from './navbar-menu';
import { TranslateService } from '@ngx-translate/core';

describe('NavbarMenu', () => {
  let component: NavbarMenu;
  let fixture: ComponentFixture<NavbarMenu>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavbarMenu],
      providers: [TranslateService],
    }).compileComponents();

    fixture = TestBed.createComponent(NavbarMenu);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
