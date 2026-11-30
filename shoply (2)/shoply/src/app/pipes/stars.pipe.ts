import { Pipe, PipeTransform } from '@angular/core';

/** 4.3 -> "★★★★☆" (arredonda para a estrela mais próxima, de 0 a 5). */
@Pipe({ name: 'stars' })
export class StarsPipe implements PipeTransform {
  transform(rating: number | null | undefined, max = 5): string {
    const full = Math.min(Math.max(Math.round(rating ?? 0), 0), max);
    return '★'.repeat(full) + '☆'.repeat(max - full);
  }
}
