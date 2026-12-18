import { Component, input, output, ChangeDetectionStrategy } from '@angular/core';
import { MatDialogActions, MatDialogContent } from '@angular/material/dialog';
import { Button } from '@shared/shared-ui/button/button';
import { TranslateFallbackPipe } from '@core/pipes/translate-pipe/translate-pipe';
import { ModalType, ModalTypes } from '@shared/model-ui/modal-configuration/modal-types/modal-types';
import {
  ButtonConfiguration,
  ButtonSizes,
  ButtonVariants,
} from '@shared/model-ui/button-configuration/button-configuration';

@Component({
  selector: 'app-modal-base',
  imports: [Button, MatDialogContent, MatDialogActions, TranslateFallbackPipe],
  templateUrl: './modal-base.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './modal-base.scss',
})
export class ModalBase {
  public modalType = input.required<ModalType | undefined>();
  public modalTitle = input.required<{ title: string; titleFallback: string }>();
  public buttonDisabled = input<boolean | undefined>();

  protected closeButtonConfiguration: ButtonConfiguration = {
    variant: ButtonVariants.transparent,
    size: ButtonSizes.small,
  };

  protected submitOutput = output<void>();
  protected closeOutput = output<void>();
  protected deleteOutput = output<void>();
  protected updateOutput = output<void>();

  protected submitButtonClicked() {
    this.submitOutput.emit();
  }

  protected updateButtonClicked() {
    this.updateOutput.emit();
  }

  protected closeButtonClicked() {
    this.closeOutput.emit();
  }

  protected deleteButtonClicked() {
    this.deleteOutput.emit();
  }

  protected readonly ModalTypes = ModalTypes;
}
