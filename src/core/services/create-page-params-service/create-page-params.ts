import { Injectable } from '@angular/core';
import { HttpParams } from '@angular/common/http';
import { PageRequestParams } from '@core/core-dtos/page-request-params/page-request-params';

@Injectable({ providedIn: 'root' })
export class CreatePageParamsService {
  public createPageParams(options?: PageRequestParams): HttpParams {
    let params = new HttpParams();

    if (!options) {
      return params;
    }

    if (options.page !== undefined && options.page !== null) {
      params = params.set('page', options.page.toString());
    }

    if (options.size !== undefined && options.size !== null) {
      params = params.set('size', options.size.toString());
    }

    if (options.sort) {
      params = params.set('sort', options.sort);
    }

    if (options.spec) {
      Object.entries(options.spec).forEach(([key, value]) => {
        if (value !== null && value !== undefined && value !== '' && value !== false) {
          params = params.set(key, value.toString());
        }
      });
    }

    return params;
  }
}
