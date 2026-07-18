const BANCO_CASOS = [
  {
    titulo:"Caso #1", paciente:"Mulher, 24 anos", sintomas:"Cansaço, palidez", exames:"Hb 9,5 g/dL",
    pergunta:"Hipótese?", opcoes:["Policitemia","Anemia ferropriva","Leucemia","Trombocitose"],
    resposta:"B", explicacao:"Anemia ferropriva: comum em mulheres jovens."
  },
  {
    titulo:"Caso #2", paciente:"Adulto, 35 anos", sintomas:"Febre, tosse produtiva", exames:"Cultura: S. pneumoniae",
    pergunta:"Microrganismo?", opcoes:["Vírus","Bactéria Gram+","Fungo","Protozoário"],
    resposta:"B", explicacao:"S. pneumoniae é Gram+."
  },
  {
    titulo:"Caso #3", paciente:"Homem, 55 anos", sintomas:"Fadiga, perda de peso", exames:"Leucocitose c/ blastos, Ph+",
    pergunta:"Diagnóstico?", opcoes:["LLA","LMA","LMC","LLC"],
    resposta:"C", explicacao:"Cromossomo Philadelphia → LMC."
  }
];

let casoAtual = null;

function gerarCasoClinico() {
  const caso = BANCO_CASOS[Math.floor(Math.random() * BANCO_CASOS.length)];
  casoAtual = caso;
  let html = `<strong>🩺 ${caso.titulo}</strong><br>
    👤 ${caso.paciente}<br>🤒 ${caso.sintomas}<br>🔬 ${caso.exames}<br>
    ❓ ${caso.pergunta}<br>`;
  caso.opcoes.forEach((op, i) => {
    const letra = String.fromCharCode(65+i);
    html += `<div class="quiz-opt" onclick="responderCaso('${letra}')">${op}</div>`;
  });
  html += `<div id="casoFeedback" style="display:none;font-weight:bold;"></div>`;
  return html;
}

function responderCaso(letraUsuario) {
  if (!casoAtual) return;
  const fb = document.getElementById('casoFeedback');
  if (!fb) return;
  const opts = fb.parentElement.querySelectorAll('.quiz-opt');
  opts.forEach(op => {
    op.style.pointerEvents = 'none';
    const txt = op.textContent.trim();
    if (txt.startsWith(casoAtual.resposta + ')')) {
      op.style.background = '#d5f5e3'; op.style.borderColor = '#27ae60';
    } else if (txt.startsWith(letraUsuario + ')') && letraUsuario !== casoAtual.resposta) {
      op.style.background = '#fadbd8'; op.style.borderColor = '#e74c3c';
    }
  });
  fb.style.display = 'block';
  fb.style.color = letraUsuario === casoAtual.resposta ? '#27ae60' : '#e74c3c';
  fb.innerHTML = letraUsuario === casoAtual.resposta
    ? `✅ ${casoAtual.explicacao}`
    : `❌ ${casoAtual.explicacao}`;
  casoAtual = null;
}