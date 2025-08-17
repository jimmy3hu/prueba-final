export function filtrarYOrdenar(lista: any[], filtros: any): any[] {
  const { texto, categoria, orden } = filtros;
  let resultado = [...lista];

  if (texto) {
    const busqueda = texto.toLowerCase();
    resultado = resultado.filter(item =>
      item.title.toLowerCase().includes(busqueda) ||
      item.brand.toLowerCase().includes(busqueda)
    );
  }

  if (categoria) {
    resultado = resultado.filter(item => item.category === categoria);
  }

  switch (orden) {
    case 'precio-asc':
      resultado.sort((a, b) => a.price - b.price);
      break;
    case 'precio-desc':
      resultado.sort((a, b) => b.price - a.price);
      break;
    case 'nombre-asc':
      resultado.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case 'nombre-desc':
      resultado.sort((a, b) => b.title.localeCompare(a.title));
      break;
  }

  return resultado;
}
