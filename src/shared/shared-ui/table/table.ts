import { Component, effect, inject, input, NgZone, output, signal, ChangeDetectionStrategy } from '@angular/core';
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatRow,
  MatRowDef,
  MatTable,
} from '@angular/material/table';
import { TranslateService } from '@ngx-translate/core';
import { MatPaginator, MatPaginatorIntl, PageEvent } from '@angular/material/paginator';
import { PageRequestParams } from '@core/core-dtos/page-request-params/page-request-params';
import { MatSort, MatSortHeader, Sort } from '@angular/material/sort';
import {
  ButtonConfiguration,
  ButtonSizes,
  ButtonTypes,
  ButtonVariants,
} from '@shared/model-ui/button-configuration/button-configuration';
import { TranslateFallbackPipe } from '@core/pipes/translate-pipe/translate-pipe';
import { customPaginatorTranslate } from '@shared/shared-ui/table/fn/custom-paginator-translate';
import { Button } from '@shared/shared-ui/button/button';
import { MatCheckbox } from '@angular/material/checkbox';
import { TableActionButtons } from '@shared/model-ui/table-action-buttons/table-action-buttons';
import { DateService } from '@core/services/date-service/date-service';
import { TableService } from '@shared/shared-ui/table/table-service';

@Component({
  selector: 'app-table',
  imports: [
    MatTable,
    MatHeaderRow,
    MatRow,
    MatHeaderRowDef,
    MatRowDef,
    MatColumnDef,
    MatCellDef,
    MatHeaderCell,
    MatHeaderCellDef,
    MatCell,
    MatPaginator,
    MatSortHeader,
    MatSort,
    TranslateFallbackPipe,
    Button,
    MatCheckbox,
  ],
  providers: [
    { provide: MatPaginatorIntl, useFactory: customPaginatorTranslate, deps: [TranslateService] },
    { provide: TableService },
  ],
  templateUrl: './table.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './table.scss',
})
export class Table<T extends Record<string, any>> {
  private readonly _tableComponentService = inject(TableService);
  private readonly _dateService = inject(DateService);
  private readonly _ngZone = inject(NgZone);

  public dataSource = input.required<T[]>();
  public pageParams = input.required<PageRequestParams>();
  public totalElements = input.required<number>();
  public pageSizeOptions = input<number[]>([5, 10, 15, 20, 25, 50, 100]);

  protected displayedColumns = signal<string[] | []>([]);
  protected firstItem = signal<T | null>(null);

  public pageChange = output<PageRequestParams>();
  public infoClick = output<number>();
  public deleteClick = output<number>();
  public previewClick = output<number>();
  public downloadClick = output<number>();
  public uploadClick = output<number>();
  public deleteDocumentClick = output<number>();

  private filterTimeout: number | undefined;

  protected actionButtons: TableActionButtons<T>[] = [
    {
      icon: 'bi bi-info-circle',
      onClick: (element) => this.onInfoButtonClick(element),
    },
    {
      icon: 'bi bi-trash3',
      onClick: (element) => this.onDeleteClick(element),
    },
  ];

  protected actionDocumentButtons: TableActionButtons<T>[] = [
    {
      icon: 'bi bi-box-arrow-in-down',
      onClick: (id) => this.onUploadDocument(Number(id)),
    },
    {
      icon: 'bi bi-eye',
      onClick: (id) => this.onPreviewDocument(Number(id)),
    },
    {
      icon: 'bi bi-download',
      onClick: (id) => this.onDownloadDocument(Number(id)),
    },
    {
      icon: 'bi bi-trash3',
      onClick: (id) => this.onDeleteDocument(Number(id)),
    },
  ];

  actionButtonConfiguration: ButtonConfiguration = {
    variant: ButtonVariants.transparent,
    size: ButtonSizes.small,
  };

  constructor() {
    effect(() => {
      const dataSource = this.dataSource();

      if (dataSource && dataSource.length > 0) {
        this.firstItem.set(dataSource[0]);
        this.getDisplayColumnKeys();
      } else {
        this.firstItem.set(null);
      }
    });
  }

  private getDisplayColumnKeys(): void {
    const item = this.firstItem();
    if (item) {
      const keys = Object.keys(item);

      if (keys.length > 0 && !keys.includes('actions')) {
        keys.push('actions');
      }

      this.displayedColumns.set(keys);
    }
  }

  protected onPageChange(event: PageEvent): void {
    this.pageChange.emit({
      ...this.pageParams(),
      page: event.pageIndex,
      size: event.pageSize,
    });
  }

  protected onSortPageChange(sort: Sort) {
    const sortParam = sort.direction ? `${sort.active},${sort.direction}` : undefined;

    this.pageChange.emit({
      ...this.pageParams(),
      page: 0,
      sort: sortParam,
    });
  }

  public onFilterChange(columnKey: string, value: any): void {
    const currentParams = this.pageParams();
    let targetKey = columnKey;
    const item = this.firstItem();

    if (item && Array.isArray(item[columnKey])) {
      targetKey = `${columnKey}.name`;
    }

    const updatedSpec = {
      ...currentParams.spec,
      [targetKey]: value === '' ? undefined : value,
    };

    this.pageChange.emit({
      ...currentParams,
      page: 0,
      spec: updatedSpec,
    });
  }

  public onInputFilterChange(columnKey: string, event: Event): void {
    const target = event.target as HTMLInputElement | null;
    const value = target ? target.value : '';

    if (this.filterTimeout) {
      clearTimeout(this.filterTimeout);
    }

    this._ngZone.runOutsideAngular(() => {
      this.filterTimeout = window.setTimeout(() => {
        this._ngZone.run(() => {
          this.onFilterChange(columnKey, value);
        });
      }, 500);
    });
  }

  protected onInfoButtonClick(element: T): void {
    const id = Number(element['id']);
    this.infoClick.emit(id);
  }

  protected onPreviewDocument(id: number): void {
    this.previewClick.emit(id);
  }

  protected onDownloadDocument(id: number): void {
    this.downloadClick.emit(id);
  }

  protected onUploadDocument(id: number): void {
    this.uploadClick.emit(id);
  }

  protected onDeleteDocument(id: number): void {
    this.deleteDocumentClick.emit(id);
  }

  protected onDeleteClick(element: T): void {
    const id = Number(element['id']);
    this.deleteClick.emit(id);
  }

  // protected dropColumn(event: CdkDragDrop<string>): void {
  //   const currentColumns = [...this.displayedColumns()];
  //
  //   const previousIndex = currentColumns.indexOf(event.item.data);
  //   const currentIndex = currentColumns.indexOf(event.container.data); // lub event.currentIndex
  //
  //   if (previousIndex !== -1 && currentIndex !== -1) {
  //     moveItemInArray(currentColumns, previousIndex, currentIndex);
  //     this.displayedColumns.set(currentColumns);
  //   }
  // }

  protected getCellContent(element: T, column: string): any {
    const value = element[column];

    switch (true) {
      case column === 'documents':
        return Array.isArray(value) ? value : [];
      case Array.isArray(value):
        return value.map((v) => v.name || v).join(', ');
      case this.isDateString(value):
        return this._dateService.formatIsoToInputDate(value);
      case Boolean(this.getEnumTranslationKey(value)):
        return this.getEnumTranslationKey(value);
      default:
        return value;
    }
  }

  protected getColumnTranslationKey(column: string): string {
    return this._tableComponentService.getColumnTranslationKey(column);
  }

  protected getEnumTranslationKey(column: string): string {
    return this._tableComponentService.getEnumTranslationKey(column);
  }

  protected isDateString(value: any): boolean {
    return this._tableComponentService.isDateString(value);
  }

  protected isBoolean(value: any): boolean {
    return this._tableComponentService.isBoolean(value);
  }

  protected isColumnSortable(column: string): boolean {
    const item = this.firstItem();

    if (column === 'actions') {
      return false;
    }

    if (!item) {
      return false;
    }

    const value = item[column];

    return !Array.isArray(value);
  }

  protected readonly ButtonTypes = ButtonTypes;
}
