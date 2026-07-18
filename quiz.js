const BANCO_QUIZZES = [
  { pergunta:"Qual Ig é produzida primeiro?", opcoes:["IgA","IgG","IgM","IgD"], resposta:"C", explicacao:"IgM é a primeira na resposta primária." },
  { pergunta:"Via que produz ATP da glicose no citoplasma?", opcoes:["Krebs","Glicólise","β-oxidação","Gliconeogênese"], resposta:"B", explicacao:"Glicólise (saldo 2 ATP)." },
  { pergunta:"Microrganismo acelular?", opcoes:["Fungos","Protozoários","Vírus","Bactérias"], resposta:"C", explicacao:"Vírus não possuem estrutura celular." },
  { pergunta:"Vida média da hemácia?", opcoes:["30d","60d","120d","365d"], resposta:"C", explicacao:"Hemácias vivem ~120 dias." },
  { pergunta:"Parâmetro que sugere ITU?", opcoes:["Glicose","Bilirrubina","Nitrito","Creatinina"], resposta:"C", explicacao:"Nitrito indica bactérias redutoras de nitrato." }
];

let quizAtual = null;

function gerarQuiz() {
  const quiz = BANCO_QUIZZES[Math.floor(Math.random() * BANCO_QUIZZES.length)];
  quizAtual = quiz;
  let html = `<strong>❓ Quiz rápido:</strong><br>${quiz.pergunta}<br>`;
  quiz.opcoes.forEach((op, i) => {
    const letra = String.fromCharCode(65+i);
    html += `<div class="quiz-opt" onclick="responderQuiz('${letra}')">${op}</div>`;
  });
  html += `<div id="quizFeedback" style="display:none;font-weight:bold;"></div>`;
  return html;
}

function responderQuiz(letraUsuario) {
  if (!quizAtual) return;
  const fb = document.getElementById('quizFeedback');
  if (!fb) return;
  const opts = fb.parentElement.querySelectorAll('.quiz-opt');
  opts.forEach(op => {
    op.style.pointerEvents = 'none';
    const txt = op.textContent.trim();
    if (txt.startsWith(quizAtual.resposta + ')')) {
      op.style.background = '#d5f5e3'; op.style.borderColor = '#27ae60';
    } else if (txt.startsWith(letraUsuario + ')') && letraUsuario !== quizAtual.resposta) {
      op.style.background = '#fadbd8'; op.style.borderColor = '#e74c3c';
    }
  });
  fb.style.display = 'block';
  fb.style.color = letraUsuario === quizAtual.resposta ? '#27ae60' : '#e74c3c';
  fb.innerHTML = letraUsuario === quizAtual.resposta
    ? `✅ ${quizAtual.explicacao}`
    : `❌ ${quizAtual.explicacao}`;
  quizAtual = null;
}