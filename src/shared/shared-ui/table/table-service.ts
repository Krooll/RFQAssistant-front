import { Injectable } from '@angular/core';
import { Roles } from '@core/core-dtos/roles/roles';
import { ProjectStatuses } from '@features/project-component/types/project-status/project-status';

@Injectable()
export class TableService {
  public getColumnTranslationKey(column: string): string {
    if (column === 'actions') {
      return 'TABLE.actions';
    }

    return `TABLE.${column}`;
  }

  public getEnumTranslationKey(column: string): string {
    switch (column) {
      case Roles.admin:
        return 'TABLE.admin';
      case Roles.manager:
        return 'TABLE.manager';
      case Roles.employee:
        return 'TABLE.employee';
      case Roles.supplier:
        return 'TABLE.supplier';
      case ProjectStatuses.active:
        return 'TABLE.active';
      case ProjectStatuses.inactive:
        return 'TABLE.inactive';
      case ProjectStatuses.suspended:
        return 'TABLE.suspended';
      default:
        return '';
    }
  }

  public isBoolean(value: any): boolean {
    return typeof value === 'boolean';
  }

  public isDateString(value: any): boolean {
    if (typeof value !== 'string') return false;

    const isoDateRegex = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/;
    return isoDateRegex.test(value);
  }
}
