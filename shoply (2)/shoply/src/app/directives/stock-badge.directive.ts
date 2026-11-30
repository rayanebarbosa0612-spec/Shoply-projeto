import { Directive, HostBinding, Input } from '@angular/core';

/**
 * Diretiva personalizada 2.
 * Colore o texto conforme o estoque: verde (ok), laranja (acabando), vermelho (esgotado).
 */
@Directive({
  selector: '[appStockBadge]',
})
export class StockBadgeDirective {
  @Input({ required: true }) appStockBadge!: number;

  @HostBinding('style.fontWeight') readonly fontWeight = '600';

  @HostBinding('style.color') get color(): string {
    if (this.appStockBadge <= 0) return '#c92a2a';
    if (this.appStockBadge <= 10) return '#c2570c';
    return '#2b8a3e';
  }
}
