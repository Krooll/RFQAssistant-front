import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { UserModal } from './user-modal';
import { UserService } from '@features/user-component/user-service';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ModalTypes } from '@shared/model-ui/modal-configuration/modal-types/modal-types';
import { TranslateModule } from '@ngx-translate/core';

describe('UserModal', () => {
  let component: UserModal;
  let fixture: ComponentFixture<UserModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserModal, TranslateModule.forRoot()],
      providers: [
        UserService,
        {
          provide: MAT_DIALOG_DATA,
          useValue: {
            type: ModalTypes.create,
            title: 'Utwórz użytkownika',
            titleFallback: 'Create user',
            data: null,
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(UserModal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
