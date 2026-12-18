import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';

import { DocumentCard } from './document-card';
import { TranslateService } from '@ngx-translate/core';

describe('DocumentCard', () => {
  let component: DocumentCard;
  let fixture: ComponentFixture<DocumentCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DocumentCard],
      providers: [TranslateService],
    }).compileComponents();

    fixture = TestBed.createComponent(DocumentCard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
