let modoAtual = 'pesquisar'; // 'pesquisar' | 'aprender' | 'quiz' | 'caso' | 'revisao'
let trilhaAtual = null;

function toggleChat() {
  const win = document.getElementById('chatWindow');
  if (!win) return;
  win.classList.toggle('aberto');
  if (win.classList.contains('aberto')) {
    document.getElementById('chatInput')?.focus();
    atualizarChipsIniciais();
  }
}

function enviarMensagem(texto) {
  const input = document.getElementById('chatInput');
  const msg = texto || input?.value.trim();
  if (!msg) return;
  const container = document.getElementById('chatMessages');
  if (!container) return;

  // mensagem do usuário
  const userDiv = document.createElement('div');
  userDiv.className = 'chat-msg user';
  userDiv.innerHTML = msg + '<span class="msg-time">Agora</span>';
  container.appendChild(userDiv);
  if (input) input.value = '';
  container.scrollTop = container.scrollHeight;

  setTimeout(() => processarMensagem(msg, container), 400);
}

function processarMensagem(msg, container) {
  const txt = normalizar(msg);

  // Comandos de modo
  if (txt.includes('📖 aprender') || txt.includes('estudar')) {
    modoAtual = 'aprender';
    return adicionarResposta(container, menuModos() + '<br>Escolha uma disciplina: Hematologia, Bioquímica, Imunologia, Microbiologia, Urinálise.');
  }
  if (txt.includes('📝 quiz') || txt.includes('quiz')) {
    modoAtual = 'quiz';
    return adicionarResposta(container, gerarQuiz());
  }
  if (txt.includes('🩺 caso') || txt.includes('caso clínico')) {
    modoAtual = 'caso';
    return adicionarResposta(container, gerarCasoClinico());
  }
  if (txt.includes('modo resumido')) {
    modoDetalhado = false;
    return adicionarResposta(container, '🎯 Modo resumido ativado.');
  }
  if (txt.includes('modo detalhado')) {
    modoDetalhado = true;
    return adicionarResposta(container, '📚 Modo detalhado ativado.');
  }

  // Modo aprender: listar tópicos da disciplina
  if (modoAtual === 'aprender') {
    const cat = identificarCategoria(txt);
    if (cat) {
      const topicos = Object.keys(BASE_CONHECIMENTO[cat].termos);
      trilhaAtual = topicos;
      let resposta = `<strong>📖 Trilha de ${BASE_CONHECIMENTO[cat].titulo}</strong><br>`;
      resposta += topicos.map((t,i) => `${i+1}️⃣ ${BASE_CONHECIMENTO[cat].termos[t].titulo}`).join('<br>');
      resposta += '<br><br>Deseja fazer um quiz ao final?';
      return adicionarResposta(container, resposta, cat);
    }
  }

  // Busca padrão
  const resultado = buscarTermo(msg);
  if (resultado.encontrado) {
    let resp = formatarResposta(resultado.dados, resultado.categoriaInfo);
    resp += gerarChipsRelacionados(resultado.dados);
    return adicionarResposta(container, resp, resultado.categoria);
  }

  const correcao = encontrarTermoProximo(msg);
  if (correcao) {
    let resp = `💡 Você quis dizer <strong>${correcao.dados.titulo}</strong>?<br>`;
    resp += formatarResposta(correcao.dados, correcao.categoriaInfo);
    resp += gerarChipsRelacionados(correcao.dados);
    return adicionarResposta(container, resp, correcao.categoria);
  }

  adicionarResposta(container, `🤔 Não entendi. Tente: 📖 Aprender, 📝 Quiz, 🩺 Caso Clínico, ou digite um termo.`);
}

function identificarCategoria(txt) {
  const map = { hematologia:'hematologia', bioquimica:'bioquímica', bioquímica:'bioquimica',
                imunologia:'imunologia', microbiologia:'microbiologia', urinalise:'urinálise', urinálise:'urinalise' };
  for (const [k, v] of Object.entries(map)) {
    if (txt.includes(k)) return v;
  }
  return null;
}

function formatarResposta(dados, catInfo) {
  return `
    <strong>${catInfo.icone} ${dados.titulo}</strong><br>
    ${dados.definicao ? '📖 '+dados.definicao+'<br>' : ''}
    ${dados.valores ? '📊 '+dados.valores+'<br>' : ''}
    ${dados.classificacao ? '📋 '+dados.classificacao+'<br>' : ''}
    ${dados.tipos ? '🔢 '+dados.tipos+'<br>' : ''}
    ${dados.fases ? '📝 '+dados.fases+'<br>' : ''}
    ${dados.etapas ? '🔢 '+dados.etapas+'<br>' : ''}
    <a href="${catInfo.link}">📖 Ver matéria completa →</a>`;
}

function adicionarResposta(container, html, categoria = null) {
  const botDiv = document.createElement('div');
  botDiv.className = 'chat-msg bot';
  botDiv.innerHTML = html + '<span class="msg-time">Agora</span>';
  container.appendChild(botDiv);
  container.scrollTop = container.scrollHeight;
  registrar(html, 'bot', categoria);
}

// Integração com busca
function configurarBusca() {
  const btn = document.getElementById('searchBtn');
  const inp = document.getElementById('searchInput');
  if (!btn || !inp) return;
  btn.addEventListener('click', () => {
    const termo = inp.value.trim();
    if (termo) {
      document.getElementById('chatWindow')?.classList.add('aberto');
      enviarMensagem(termo);
      inp.value = '';
    }
  });
  inp.addEventListener('keypress', e => { if (e.key === 'Enter') btn.click(); });
}

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
  configurarBusca();
  atualizarChipsIniciais();
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      document.getElementById('chatWindow')?.classList.remove('aberto');
      const modal = document.getElementById('modalSimples');
      if (modal) modal.style.display = 'none';
    }
  });
  console.log('✅ Tutor LabEnsina ativo');
});