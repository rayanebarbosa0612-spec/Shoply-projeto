import { Pipe, PipeTransform } from '@angular/core';
import { traduzirCategoria } from '../utils/categorias';

/** "mens-shirts" -> "Camisas masculinas" */
@Pipe({ name: 'categoria' })
export class CategoriaPipe implements PipeTransform {
  transform(slug: string | null | undefined): string {
    return traduzirCategoria(slug);
  }
}
