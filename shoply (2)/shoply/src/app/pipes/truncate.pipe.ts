import { Pipe, PipeTransform } from '@angular/core';

/** Corta textos longos e acrescenta reticências. */
@Pipe({ name: 'truncate' })
export class TruncatePipe implements PipeTransform {
  transform(text: string | null | undefined, limit = 60): string {
    if (!text) {
      return '';
    }
    return text.length > limit ? text.slice(0, limit).trimEnd() + '…' : text;
  }
}
