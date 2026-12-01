import { Directive, inject, input, output } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialog } from '../confirm-dialog/confirm-dialog';

@Directive({
  selector: '[appConfirm]',
  host: {
    '(click)': 'ask()',
  },
})
export class Confirm {
  question = input('', { alias: 'appConfirm' });
  confirmed = output<void>();
  private dialog = inject(MatDialog);

  protected ask(): void {
    const message = this.question() || 'Are you sure?';
    this.dialog
      .open(ConfirmDialog, { data: { message } })
      .afterClosed()
      .subscribe(ok => {
        if (ok === true) this.confirmed.emit();
      });
  }
}
