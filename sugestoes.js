function gerarChipsRelacionados(dados) {
  if (!dados || !dados.topicosRelacionados) return '';
  const chips = dados.topicosRelacionados.slice(0,4).map(t =>
    `<span class="chip" onclick="enviarMensagem('${t}')">📚 ${t}</span>`
  ).join('');
  return `<div class="sugestoes">💡 <strong>Veja também:</strong> ${chips}</div>`;
}

function atualizarChipsIniciais() {
  const container = document.getElementById('chatSuggestionsContainer');
  if (!container) return;
  container.innerHTML = `
    <button onclick="enviarMensagem('Hemograma')">🩸 Hemograma</button>
    <button onclick="enviarMensagem('Glicose')">🧪 Glicose</button>
    <button onclick="enviarMensagem('Vacinas')">💉 Vacinas</button>
    <button onclick="enviarMensagem('Bactérias')">🦠 Bactérias</button>
    <button onclick="enviarMensagem('Proteinúria')">🧫 Urinálise</button>
  `;
}

function menuModos() {
  return `
    <div class="modos-chat">
      <button onclick="enviarMensagem('📖 Aprender')">📖 Aprender</button>
      <button onclick="enviarMensagem('📝 Quiz')">📝 Quiz</button>
      <button onclick="enviarMensagem('🩺 Caso Clínico')">🩺 Caso</button>
    </div>`;
}
