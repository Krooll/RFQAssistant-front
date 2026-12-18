import { Component, DestroyRef, effect, inject, OnDestroy, signal, ChangeDetectionStrategy } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProcessService } from '@features/process-component/process-service';
import { ModalDataConfiguration } from '@shared/model-ui/modal-configuration/modal-data-configuration/modal-data-configuration';
import { CreateProcessRequest, ProcessDto, UpdateProcessRequest } from '@core/dtos';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { NotificationService } from '@core/services/notification-service/notification-service';
import { ModalType, ModalTypes } from '@shared/model-ui/modal-configuration/modal-types/modal-types';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormField } from '@shared/shared-ui/form-field/form-field';
import { ModalBase } from '@shared/shared-ui/modal-base/modal-base';
import { TranslateFallbackPipe } from '@core/pipes/translate-pipe/translate-pipe';

@Component({
  selector: 'app-process-modal',
  imports: [FormField, FormsModule, ModalBase, TranslateFallbackPipe, ReactiveFormsModule],
  templateUrl: './process-modal.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './process-modal.scss',
})
export class ProcessModal implements OnDestroy {
  private readonly _formBuilder = inject(FormBuilder);
  private readonly _processComponentService = inject(ProcessService);
  private readonly _modalData = inject<ModalDataConfiguration<ProcessDto>>(MAT_DIALOG_DATA);
  private readonly _notificationService = inject(NotificationService);

  private readonly _destroyRef = inject(DestroyRef);

  protected formGroup = signal<FormGroup | undefined>(undefined);

  protected data = signal<ProcessDto | undefined>(undefined);
  protected type = signal<ModalType | undefined>(undefined);
  protected title = signal<{ title: string; titleFallback: string }>({
    title: '',
    titleFallback: '',
  });

  constructor() {
    this.loadData();

    this.formGroup.set(
      this._formBuilder.group({
        name: ['', [Validators.required]],
        description: ['', [Validators.required, Validators.maxLength(500)]],
        disable: [''],
      }),
    );

    effect(() => {
      const processDto: ProcessDto | undefined = this.data();

      if (processDto?.id) {
        this.updateStateAndPatchForm();
      }
    });
  }

  ngOnDestroy() {
    this.resetCurrentForm();
  }

  private loadData(): void {
    this.type.set(this._modalData.type);
    this.title.set({
      title: this._modalData.title,
      titleFallback: this._modalData.titleFallback,
    });
    this.data.set(this._modalData.data);
  }

  protected onSubmit(): void {
    const currentModalType = this.type();

    if (!currentModalType || !this.isFormValid()) {
      return;
    }

    const formValue = this.formGroup()?.getRawValue();

    switch (currentModalType) {
      case ModalTypes.create: {
        const createProcessPayload: CreateProcessRequest = {
          ...formValue,
          disable: !!formValue.disable,
        };
        this.createProcess(createProcessPayload);
        break;
      }

      case ModalTypes.update: {
        const updateProcessPayload: UpdateProcessRequest = {
          ...formValue,
          id: this.data()?.id,
        };
        this.updateProcess(updateProcessPayload);
        break;
      }

      case ModalTypes.info: {
        this.onUpdate();
        break;
      }
    }
  }

  private onUpdate(): void {
    this.type.set(ModalTypes.update);
    this.formGroup()?.enable();
  }

  private createProcess(payload: CreateProcessRequest): void {
    this._processComponentService
      .createProcess(payload)
      .pipe(takeUntilDestroyed(this._destroyRef))
      .subscribe({
        next: (response) => {
          if (response) {
            this._notificationService.showSuccess('Sukces');
            this.closeCurrentModal(true);
          }
        },
      });
  }

  private updateProcess(payload: UpdateProcessRequest): void {
    this._processComponentService
      .updateProcess(payload)
      .pipe(takeUntilDestroyed(this._destroyRef))
      .subscribe({
        next: (response) => {
          if (response) {
            this._notificationService.showSuccess('Sukces');
            this.closeCurrentModal(true);
          }
        },
      });
  }

  private updateStateAndPatchForm(): void {
    const processData: ProcessDto | undefined = this.data();

    if (processData?.id) {
      this.formGroup()?.patchValue({
        name: processData?.name,
        description: processData?.description,
        disable: processData?.disable,
      });

      this.formGroup()?.disable();
    }
  }

  protected closeCurrentModal(reloadPage?: boolean): void {
    this._processComponentService.closeCurrentModal(reloadPage ? reloadPage : false);
  }

  private resetCurrentForm(): void {
    this.formGroup()?.reset();
  }

  private isFormValid(): boolean {
    if (this.formGroup()?.invalid) {
      this.formGroup()?.markAllAsTouched();
      return false;
    }

    return true;
  }
}
