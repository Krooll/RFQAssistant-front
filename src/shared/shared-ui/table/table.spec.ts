import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { Table } from './table';
import { TranslateModule } from '@ngx-translate/core';

describe('Table', () => {
  let component: Table<Record<string, any>>;
  let fixture: ComponentFixture<Table<Record<string, any>>>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Table, TranslateModule.forRoot()],
    }).compileComponents();

    fixture = TestBed.createComponent(Table);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
