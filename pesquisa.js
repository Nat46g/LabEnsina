function buscarTermo(texto) {
  const txt = normalizar(texto);
  for (const categoria in BASE_CONHECIMENTO) {
    const termos = BASE_CONHECIMENTO[categoria].termos;
    for (const chave in termos) {
      const termo = termos[chave];
      const palavras = termo.palavras || [chave];
      for (const p of palavras) {
        if (txt.includes(p)) {
          return {
            encontrado: true,
            categoria: categoria,
            chave: chave,
            dados: termo,
            categoriaInfo: BASE_CONHECIMENTO[categoria]
          };
        }
      }
    }
  }
  return { encontrado: false };
}

function encontrarTermoProximo(texto) {
  const palavra = normalizar(texto);
  if (palavra.length < 4) return null;

  let melhorTermo = null;
  let menorDist = Infinity;

  for (const categoria in BASE_CONHECIMENTO) {
    const termos = BASE_CONHECIMENTO[categoria].termos;
    for (const chave in termos) {
      const termo = termos[chave];
      const palavras = termo.palavras || [chave];
      for (const p of palavras) {
        const dist = distanciaLevenshtein(palavra, p);
        if (dist < menorDist && dist <= 2) {
          menorDist = dist;
          melhorTermo = { chave, dados: termo, categoriaInfo: BASE_CONHECIMENTO[categoria], categoria };
        }
      }
    }
  }
  return melhorTermo;
}