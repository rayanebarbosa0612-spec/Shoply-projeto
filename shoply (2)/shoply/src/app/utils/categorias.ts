/** Tradução dos slugs de categoria da API (em inglês) para português. */
const CATEGORIAS: Record<string, string> = {
  beauty: 'Beleza',
  fragrances: 'Fragrâncias',
  furniture: 'Móveis',
  groceries: 'Mercearia',
  'home-decoration': 'Decoração',
  'kitchen-accessories': 'Acessórios de cozinha',
  laptops: 'Notebooks',
  'mens-shirts': 'Camisas masculinas',
  'mens-shoes': 'Sapatos masculinos',
  'mens-watches': 'Relógios masculinos',
  'mobile-accessories': 'Acessórios para celular',
  motorcycle: 'Motos',
  'skin-care': 'Cuidados com a pele',
  smartphones: 'Celulares',
  'sports-accessories': 'Acessórios esportivos',
  sunglasses: 'Óculos de sol',
  tablets: 'Tablets',
  tops: 'Blusas',
  vehicle: 'Veículos',
  'womens-bags': 'Bolsas femininas',
  'womens-dresses': 'Vestidos',
  'womens-jewellery': 'Joias femininas',
  'womens-shoes': 'Sapatos femininos',
  'womens-watches': 'Relógios femininos',
};

export function traduzirCategoria(slug: string | null | undefined): string {
  if (!slug) {
    return '';
  }
  const known = CATEGORIAS[slug];
  if (known) {
    return known;
  }
  // Categoria nova na API: deixa legível ("minha-categoria" -> "Minha categoria").
  const texto = slug.replace(/-/g, ' ');
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}
