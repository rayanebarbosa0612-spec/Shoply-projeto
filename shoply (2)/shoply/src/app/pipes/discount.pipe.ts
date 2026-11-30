import { Pipe, PipeTransform } from '@angular/core';
import { applyDiscount } from '../utils/price';

/** 100 | discount: 15 -> 85 */
@Pipe({ name: 'discount' })
export class DiscountPipe implements PipeTransform {
  transform(price: number, percent: number | null | undefined): number {
    return applyDiscount(price, percent ?? 0);
  }
}
