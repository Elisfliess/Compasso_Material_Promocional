/* ==========================================================
   COMPASSO · MATERIAIS PROMOCIONAIS
   Interações do site (index.html)

   Sumário
   01. Dados das profissões e ícones
   02. Criação das cartas
   03. Virar carta (clique, teclado e botão "Virar todas")
   04. Abas do caderno (celular)
   05. Navegação ativa, cabeçalho e ano do rodapé
   06. Animação de entrada das seções
   ========================================================== */

'use strict';

/* ----------------------------------------------------------
   01. Dados das profissões e ícones
   Para editar um texto, basta alterar as strings abaixo.
   Para trocar um ícone, edite o SVG correspondente em ICONES.
   ---------------------------------------------------------- */
const PROFISSOES = [
  {
    nome: 'Psicólogo',
    icone: 'psicologo',
    dor: 'Faltas e remarcações combinadas por mensagem',
    solucao: 'Agenda com presença registrada e remarcações',
  },
  {
    nome: 'Professor Autônomo',
    icone: 'professor',
    dor: 'Aulas, alunos e pagamentos anotados à mão',
    solucao: 'Cadastro, agenda e cobranças organizados',
  },
  {
    nome: 'Personal Trainer',
    icone: 'personal',
    dor: 'Horários de treino espalhados em conversas',
    solucao: 'Agenda semanal com presença por atendimento',
  },
  {
    nome: 'Cabeleireiro',
    icone: 'cabeleireiro',
    dor: 'Encaixes e cancelamentos de última hora',
    solucao: 'Agendamentos e remarcações sob controle',
  },
  {
    nome: 'Esteticista',
    icone: 'esteticista',
    dor: 'Cobranças e atrasos sem acompanhamento',
    solucao: 'Cobranças com status e lembretes',
  },
  {
    nome: 'Nutricionista',
    icone: 'nutricionista',
    dor: 'Retornos e pagamentos controlados no papel',
    solucao: 'Cadastro de clientes e painel financeiro do mês',
  },
];

/* Ícones em linha (stroke), no mesmo traço da identidade visual */
const ICONES = {
  psicologo: `
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M21 11.4a8.3 8.3 0 0 1-8.4 8.2H4.2l1.6-3.2A8.2 8.2 0 1 1 21 11.4Z"/>
      <circle cx="12.4" cy="9.9" r="2.1"/>
      <path d="M8.7 15.5c.6-1.5 2-2.4 3.7-2.4s3.1.9 3.7 2.4"/>
    </svg>`,

  professor: `
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M2.5 9.4 12 4.8l9.5 4.6L12 14 2.5 9.4Z"/>
      <path d="M6 11.5v4.2c0 1.5 2.7 2.7 6 2.7s6-1.2 6-2.7v-4.2"/>
      <path d="M21.5 9.4v5.2"/>
    </svg>`,

  personal: `
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M4 9.5v5M7 7v10M17 7v10M20 9.5v5M7 12h10"/>
    </svg>`,

  cabeleireiro: `
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="6" cy="6" r="2.4"/>
      <circle cx="6" cy="18" r="2.4"/>
      <path d="M8.1 7.5 20 18M8.1 16.5 20 6"/>
    </svg>`,

  esteticista: `
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M11.5 3c.8 5.1 3 7.3 8.1 8.1-5.1.8-7.3 3-8.1 8.1-.8-5.1-3-7.3-8.1-8.1 5.1-.8 7.3-3 8.1-8.1Z"/>
      <path d="M18.8 3.2v3.2M17.2 4.8h3.2"/>
    </svg>`,

  nutricionista: `
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M12 7.2c-1.4-1.7-3.2-2.3-5-1.7-2.2.8-3.5 3.6-2.8 7 .8 3.9 3.3 6.9 5.6 6.9 1 0 1.6-.4 2.2-.4s1.2.4 2.2.4c2.3 0 4.8-3 5.6-6.9.7-3.4-.6-6.2-2.8-7-1.8-.6-3.6 0-5 1.7Z"/>
      <path d="M12 7.2c0-2 1-3.4 2.8-4.1"/>
    </svg>`,
};

/* ----------------------------------------------------------
   02. Criação das cartas
   ---------------------------------------------------------- */
const baralho = document.getElementById('baralho');

/**
 * Monta o HTML de uma carta.
 * @param {object} profissao item do array PROFISSOES
 * @param {number} indice posição (0 a 5)
 * @returns {HTMLButtonElement}
 */
function criarCarta(profissao, indice) {
  const numero = String(indice + 1).padStart(2, '0');
  const carta = document.createElement('button');

  carta.type = 'button';
  carta.className = 'carta';
  carta.setAttribute('aria-pressed', 'false');
  carta.style.setProperty('--i', indice);

  carta.innerHTML = `
    <span class="carta-miolo">
      <span class="face frente">
        <img class="mini" src="logo.png" alt="" width="728" height="732" loading="lazy">
        <span class="numero" aria-hidden="true">${numero}</span>
        <span class="icone">${ICONES[profissao.icone] || ''}</span>
        <span class="nome">${profissao.nome}</span>
      </span>

      <span class="face verso">
        <span class="verso-topo">
          <img class="mini" src="logo.png" alt="" width="728" height="732" loading="lazy">
          <strong>${profissao.nome}</strong>
        </span>
        <span class="bloco">
          <span class="rotulo">Dor típica</span>
          <span class="texto">${profissao.dor}</span>
        </span>
        <span class="divisor" aria-hidden="true"></span>
        <span class="bloco">
          <span class="rotulo">Solução Compasso</span>
          <span class="texto">${profissao.solucao}</span>
        </span>
      </span>
    </span>
  `;

  return carta;
}

if (baralho) {
  const fragmento = document.createDocumentFragment();
  PROFISSOES.forEach((profissao, indice) => {
    fragmento.appendChild(criarCarta(profissao, indice));
  });
  baralho.appendChild(fragmento);
}

/* ----------------------------------------------------------
   03. Virar carta
   - Clique/toque: alterna o estado da carta.
   - Teclado: Enter e Espaço disparam o clique nativo do botão.
   - Mouse: o CSS também vira a carta no hover.
   ---------------------------------------------------------- */
const botaoTodas = document.getElementById('virar-todas');

/**
 * Vira (ou desvira) uma carta e mantém o estado acessível.
 * @param {HTMLElement} carta
 * @param {boolean} [forcar] estado desejado; se omitido, alterna
 */
function virarCarta(carta, forcar) {
  const deveVirar = typeof forcar === 'boolean'
    ? forcar
    : !carta.classList.contains('virada');

  carta.classList.toggle('virada', deveVirar);
  carta.setAttribute('aria-pressed', String(deveVirar));
}

/* Sincroniza o botão "Virar todas" com o estado real das cartas */
function sincronizarBotaoTodas() {
  if (!botaoTodas) return;

  const cartas = Array.from(document.querySelectorAll('.carta'));
  const todasViradas = cartas.length > 0 && cartas.every((c) => c.classList.contains('virada'));

  botaoTodas.setAttribute('aria-pressed', String(todasViradas));
  const rotulo = botaoTodas.querySelector('span');
  if (rotulo) rotulo.textContent = todasViradas ? 'Desvirar todas' : 'Virar todas';
}

if (baralho) {
  baralho.addEventListener('click', (evento) => {
    const carta = evento.target.closest('.carta');
    if (!carta) return;

    virarCarta(carta);
    sincronizarBotaoTodas();
  });
}

if (botaoTodas) {
  botaoTodas.addEventListener('click', () => {
    const virarTodas = botaoTodas.getAttribute('aria-pressed') !== 'true';

    document.querySelectorAll('.carta').forEach((carta) => {
      virarCarta(carta, virarTodas);
    });

    sincronizarBotaoTodas();
  });
}

/* ----------------------------------------------------------
   04. Abas do caderno (celular)
   No computador as duas páginas aparecem lado a lado e as
   abas ficam escondidas pelo CSS.
   ---------------------------------------------------------- */
const caderno = document.getElementById('caderno-vista');
const abas = Array.from(document.querySelectorAll('.aba'));

/**
 * Mostra a página escolhida ("antes" ou "depois").
 * @param {'antes'|'depois'} ver
 */
function mostrarPagina(ver) {
  if (!caderno || !ver) return;

  caderno.dataset.ver = ver;
  abas.forEach((aba) => {
    aba.setAttribute('aria-pressed', String(aba.dataset.ver === ver));
  });
}

abas.forEach((aba) => {
  aba.addEventListener('click', () => mostrarPagina(aba.dataset.ver));

  /* Setas do teclado também trocam de aba */
  aba.addEventListener('keydown', (evento) => {
    if (evento.key !== 'ArrowLeft' && evento.key !== 'ArrowRight') return;

    evento.preventDefault();
    const passo = evento.key === 'ArrowRight' ? 1 : -1;
    const indiceAtual = abas.indexOf(aba);
    const proxima = abas[(indiceAtual + passo + abas.length) % abas.length];

    proxima.focus();
    mostrarPagina(proxima.dataset.ver);
  });
});

/* ----------------------------------------------------------
   05. Navegação ativa, cabeçalho e ano do rodapé
   ---------------------------------------------------------- */
const topo = document.getElementById('topo');
const linksMenu = Array.from(document.querySelectorAll('.menu-link'));

/* Marca o link da seção visível no centro da tela */
if ('IntersectionObserver' in window && linksMenu.length) {
  const linksPorId = new Map();
  const secoes = [];

  linksMenu.forEach((link) => {
    const id = link.getAttribute('href').replace('#', '');
    const secao = document.getElementById(id);
    if (!secao) return;

    linksPorId.set(id, link);
    secoes.push(secao);
  });

  const observadorSecoes = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (!entrada.isIntersecting) return;

        const linkAtivo = linksPorId.get(entrada.target.id);
        if (!linkAtivo) return;

        linksMenu.forEach((link) => link.removeAttribute('aria-current'));
        linkAtivo.setAttribute('aria-current', 'true');
      });
    },
    { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
  );

  secoes.forEach((secao) => observadorSecoes.observe(secao));
}

/* Sombra no cabeçalho ao rolar a página */
function atualizarCabecalho() {
  if (!topo) return;
  topo.classList.toggle('rolado', window.scrollY > 10);
}

atualizarCabecalho();
window.addEventListener('scroll', atualizarCabecalho, { passive: true });

/* Ano atual no rodapé */
const ano = document.getElementById('ano');
if (ano) ano.textContent = String(new Date().getFullYear());

/* ----------------------------------------------------------
   06. Animação de entrada das seções
   Respeita a preferência "reduzir movimento" do sistema.
   ---------------------------------------------------------- */
const prefereMenosMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if ('IntersectionObserver' in window && !prefereMenosMovimento) {
  const alvos = document.querySelectorAll(
    '[data-reveal], .secao-topo, .caderno, .caderno-nota, .faixa-estrela, .faixa-frase, .faixa-assinatura'
  );

  const observadorEntrada = new IntersectionObserver(
    (entradas, observador) => {
      entradas.forEach((entrada) => {
        if (!entrada.isIntersecting) return;

        entrada.target.classList.add('visivel');
        observador.unobserve(entrada.target);
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
  );

  alvos.forEach((alvo) => {
    alvo.classList.add('revelar');
    observadorEntrada.observe(alvo);
  });
}
