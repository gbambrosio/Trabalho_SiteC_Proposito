// ==========================================
// DADOS CURADOS DA SÉRIE (THE OFFICE US)
// ==========================================

const QUOTES = [
  {
    text: "Às vezes eu começo uma frase e nem sei onde ela vai dar. Só espero encontrá-la no caminho.",
    author: "Michael Scott",
    ep: "T05E12 • The Duel"
  },
  {
    text: "Sempre que estou prestes a fazer algo, penso: 'Um idiota faria isso?' E se a resposta for sim, eu não faço.",
    author: "Dwight Schrute",
    ep: "T03E17 • Business School"
  },
  {
    text: "Eu gostaria que houvesse um jeito de saber que você está nos 'bons velhos tempos' antes de realmente deixá-los.",
    author: "Andy Bernard",
    ep: "T09E23 • Finale"
  },
  {
    text: "O truque é cozinhar demais as cebolas. Todo mundo vai se conhecer dentro da panela.",
    author: "Kevin Malone",
    ep: "T05E26 • Casual Friday"
  },
  {
    text: "Não sou supersticioso, mas sou um pouco 'sticioso'.",
    author: "Michael Scott",
    ep: "T04E01 • Fun Run"
  },
  {
    text: "Fato: ursos comem beterrabas. Ursos. Beterrabas. Battlestar Galactica.",
    author: "Jim Halpert (como Dwight)",
    ep: "T03E20 • Product Recall"
  },
  {
    text: "Há muita beleza nas coisas comuns. Não é esse meio que o ponto?",
    author: "Pam Beesly",
    ep: "T09E23 • Finale"
  },
  {
    text: "Ninguém rouba de Creed Bratton e sai impune. A última pessoa a fazer isso desapareceu. O nome dela: Creed Bratton.",
    author: "Creed Bratton",
    ep: "T04E14 • Chair Model"
  }
];

const TRIVIAS = [
  {
    category: "Bastidores",
    title: "O computador de Jim tinha internet real",
    desc: "Para manter os atores ocupados durante longas cenas de fundo sem falas, os produtores conectaram os computadores da recepção e das mesas à internet de verdade. John Krasinski costumava checar e-mails e navegar enquanto filmava."
  },
  {
    category: "Improvisos",
    title: "O beijo em 'Gay Witch Hunt' não estava no roteiro",
    desc: "Na 3ª temporada, o roteiro previa apenas um abraço constrangedor entre Michael e Oscar. Steve Carell improvisou o beijo na boca, tornando as reações chocadas de Oscar Nuñez e do restante do elenco 100% genuínas."
  },
  {
    category: "Elenco",
    title: "Quatro roteiristas atuavam no anexo",
    desc: "B.J. Novak (Ryan), Mindy Kaling (Kelly), Paul Lieberstein (Toby) e Michael Schur (Mose) eram roteiristas principais e produtores da série — por isso seus personagens ficavam no anexo, longe da ação principal."
  },
  {
    category: "Bastidores",
    title: "A abertura foi filmada por John Krasinski",
    desc: "Antes de começarem as gravações da 1ª temporada, John Krasinski viajou até Scranton com amigos em um Jeep e filmou as imagens reais da cidade (incluindo o letreiro 'Scranton Welcomes You') usadas na abertura."
  },
  {
    category: "Improvisos",
    title: "O riso na cena do Papai Noel",
    desc: "Quando Kevin senta no colo de Michael vestido de Papai Noel no episódio 'Secret Santa', Ed Helms (Andy) e Mindy Kaling não conseguiram segurar o riso e tiveram que se esconder atrás da parede."
  },
  {
    category: "Elenco",
    title: "Phyllis era diretora de elenco",
    desc: "Phyllis Smith trabalhava como assistente de seleção de elenco na série. Os produtores gostaram tanto da leitura que ela fazia com os candidatos que criaram a personagem Phyllis especialmente para ela."
  },
  {
    category: "Bastidores",
    title: "O pedido de casamento mais caro da TV",
    desc: "A cena de 52 segundos em que Jim pede Pam em casamento no posto de gasolina sob chuva custou cerca de US$ 250 mil, pois exigiu a construção de uma réplica completa de um trecho da rodovia Merritt Parkway."
  },
  {
    category: "Improvisos",
    title: "A TV de plasma de Michael",
    desc: "No episódio 'Dinner Party', a cena em que Michael mostra como sua minúscula TV de plasma 'entra na parede' exigiu dezenas de tomadas porque o elenco não parava de rir."
  }
];

const QUIZ_QUESTIONS = [
  {
    q: "1. Durante um treinamento de segurança contra incêndio conduzido por Dwight, o que você faz?",
    options: [
      "Mantenho a calma e sigo as rotas de evacuação sinalizadas.",
      "Jogo o projetor pela janela para pedir socorro.",
      "Salvo meu gato escondido na gaveta e o jogo pelo forro do teto.",
      "Aproveito a confusão para arrombar a máquina de salgadinhos."
    ],
    correct: 0,
    explanation: "Correto! Pânico só leva a gatos voando pelo teto e Kevin saqueando a máquina de doces."
  },
  {
    q: "2. Qual é o lema não-oficial mais famoso da Dunder Mifflin segundo Michael Scott?",
    options: [
      "Papel sem limites em um mundo sem papel.",
      "Isso foi o que ela disse (That's what she said).",
      "Sempre venda mais que a Staples.",
      "Ursos, beterrabas, Battlestar Galactica."
    ],
    correct: 1,
    explanation: "Exato! Nenhuma reunião no escritório termina sem um 'That's what she said' fora de hora."
  },
  {
    q: "3. Onde você encontra seu grampeador na segunda-feira de manhã?",
    options: [
      "Organizado milimetricamente na minha mesa.",
      "Preso dentro de uma forma gigante de gelatina amarela.",
      "No almoxarifado com o Darryl.",
      "Emprestado para o Creed (e provavelmente vendido)."
    ],
    correct: 1,
    explanation: "Clássico do Jim! O primeiro grande trote da série logo no episódio piloto."
  },
  {
    q: "4. Qual bebida especial Michael prepara para receber visitas em casa no episódio 'Dinner Party'?",
    options: [
      "Vinho tinto com um toque sutil de carvalho.",
      "Suco de beterraba orgânico da Fazenda Schrute.",
      "Leite com açúcar (Milk and sugar).",
      "Cerveja amanteigada."
    ],
    correct: 0,
    explanation: "Um delicioso vinho tinto com 'um toque sutil de carvalho' (sort of an oaky afterbirth)."
  },
  {
    q: "5. Qual música os funcionários usam para manter o ritmo da massagem cardíaca (RCP)?",
    options: [
      "Stayin' Alive — Bee Gees",
      "I Will Survive — Gloria Gaynor",
      "The Scarn — Michael Scarn",
      "Country Roads — John Denver"
    ],
    correct: 0,
    explanation: "'First I was afraid, I was petrified...' — Kelly dançando ao lado do boneco sem rosto é inesquecível."
  },
  {
    q: "6. Qual prêmio do Dundies Pam Beesly ganhou na 2ª temporada?",
    options: [
      "Melhor Recepcionista do Condado de Lackawanna",
      "Tênis Mais Brancos (Whitest Sneakers)",
      "Rainha da Geladeira",
      "Artista Mais Promissora"
    ],
    correct: 1,
    explanation: "Pam ganhou o prêmio 'Whitest Sneakers' no Chili's antes de ser banida da rede."
  }
];

const STAFF = [
  {
    initials: "MS",
    name: "Michael Scott",
    role: "Gerente Regional",
    dept: "Gerência",
    quote: "Prefiro ser temido ou amado? Fácil. Ambos. Quero que as pessoas tenham medo do quanto me amam.",
    patience: 25
  },
  {
    initials: "DS",
    name: "Dwight K. Schrute",
    role: "Assistente do Gerente Regional",
    dept: "Vendas / Segurança",
    quote: "Sempre que estou prestes a fazer algo, penso: um idiota faria isso?",
    patience: 15
  },
  {
    initials: "JH",
    name: "Jim Halpert",
    role: "Representante de Vendas",
    dept: "Vendas",
    quote: "*Olha diretamente para a câmera com expressão de quem não acredita no que ouviu*",
    patience: 85
  },
  {
    initials: "PB",
    name: "Pam Beesly",
    role: "Recepcionista / Administradora",
    dept: "Recepção",
    quote: "Dunder Mifflin, aqui é a Pam.",
    patience: 90
  },
  {
    initials: "KM",
    name: "Kevin Malone",
    role: "Contador",
    dept: "Contabilidade",
    quote: "Por que gastar tempo falando muitas palavras quando poucas palavras fazem o truque?",
    patience: 75
  },
  {
    initials: "AM",
    name: "Angela Martin",
    role: "Chefe de Contabilidade",
    dept: "Contabilidade",
    quote: "Não gosto de surpresas. A única surpresa que já gostei foi quando descobri que meus gatos tinham filhotes.",
    patience: 10
  },
  {
    initials: "SH",
    name: "Stanley Hudson",
    role: "Representante de Vendas",
    dept: "Vendas",
    quote: "Você perdeu a sua cabeça, garoto? Porque eu te ajudo a encontrar!",
    patience: 5
  },
  {
    initials: "CB",
    name: "Creed Bratton",
    role: "Garantia de Qualidade",
    dept: "Controle de Qualidade",
    quote: "Se eu não puder mergulhar, qual é o sentido de tudo isso?",
    patience: 100
  }
];

// ==========================================
// INICIALIZAÇÃO E LÓGICA DE INTERFACE
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initSafetyCounter();
  initQuotes();
  initTrivias();
  initQuiz();
  initPoll();
  initCorkboard();
  initStaff();
});

// 1. NAVEGAÇÃO ENTRE ABAS
function initNavigation() {
  const tabs = document.querySelectorAll(".nav-tab");
  const contents = document.querySelectorAll(".tab-content");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("active"));
      contents.forEach((c) => c.classList.remove("active"));

      tab.classList.add("active");
      const target = document.getElementById(`tab-${tab.dataset.tab}`);
      if (target) target.classList.add("active");
    });
  });
}

// 2. CONTADOR DE DIAS SEM ACIDENTES
function initSafetyCounter() {
  const countEl = document.getElementById("safety-days");
  const resetBtn = document.getElementById("btn-reset-safety");

  let days = localStorage.getItem("dm_safety_days");
  if (days === null) {
    days = 14;
    localStorage.setItem("dm_safety_days", days);
  }
  countEl.textContent = days;

  resetBtn.addEventListener("click", () => {
    days = 0;
    localStorage.setItem("dm_safety_days", days);
    countEl.textContent = days;
    alert("⚠️ INCIDENTE REGISTRADO! Dwight atualizou o placar para 0 dias sem acidentes.");
  });
}

// 3. GERADOR DE CITAÇÕES
function initQuotes() {
  const textEl = document.getElementById("quote-text");
  const authorEl = document.getElementById("quote-author");
  const epEl = document.getElementById("quote-ep");
  const btn = document.getElementById("btn-new-quote");

  let currentIndex = 0;

  btn.addEventListener("click", () => {
    let nextIndex;
    do {
      nextIndex = Math.floor(Math.random() * QUOTES.length);
    } while (nextIndex === currentIndex && QUOTES.length > 1);

    currentIndex = nextIndex;
    const item = QUOTES[currentIndex];
    textEl.textContent = `"${item.text}"`;
    authorEl.textContent = `— ${item.author}`;
    epEl.textContent = item.ep;
  });
}

// 4. TRIVIAS & FILTROS
function initTrivias() {
  const container = document.getElementById("trivia-container");
  const filterBtns = document.querySelectorAll(".filter-btn");

  function render(filter = "todos") {
    container.innerHTML = "";
    const filtered = filter === "todos"
      ? TRIVIAS
      : TRIVIAS.filter((t) => t.category === filter);

    filtered.forEach((item) => {
      const card = document.createElement("div");
      card.className = "trivia-card";
      card.innerHTML = `
        <div>
          <span class="trivia-cat">${item.category}</span>
          <h4>${item.title}</h4>
        </div>
        <p>${item.desc}</p>
      `;
      container.appendChild(card);
    });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      render(btn.dataset.filter);
    });
  });

  render();
}

// 5. QUIZ INTERATIVO
function initQuiz() {
  let step = 0;
  let score = 0;
  let answered = false;

  const quizBox = document.getElementById("quiz-box");
  const resultBox = document.getElementById("quiz-result");
  const stepEl = document.getElementById("quiz-step");
  const scoreEl = document.getElementById("quiz-score-live");
  const qEl = document.getElementById("quiz-question");
  const optionsEl = document.getElementById("quiz-options");
  const feedbackEl = document.getElementById("quiz-feedback");
  const nextBtn = document.getElementById("btn-next-question");
  const restartBtn = document.getElementById("btn-restart-quiz");

  function loadQuestion() {
    answered = false;
    nextBtn.classList.add("hidden");
    feedbackEl.textContent = "";

    const current = QUIZ_QUESTIONS[step];
    stepEl.textContent = `Pergunta ${step + 1} de ${QUIZ_QUESTIONS.length}`;
    scoreEl.textContent = `Pontos: ${score}`;
    qEl.textContent = current.q;

    optionsEl.innerHTML = "";
    current.options.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.className = "quiz-option-btn";
      btn.textContent = opt;
      btn.addEventListener("click", () => handleAnswer(idx, btn));
      optionsEl.appendChild(btn);
    });
  }

  function handleAnswer(selectedIdx, btnClicked) {
    if (answered) return;
    answered = true;

    const current = QUIZ_QUESTIONS[step];
    const allBtns = optionsEl.querySelectorAll(".quiz-option-btn");
    allBtns.forEach((b) => (b.disabled = true));

    if (selectedIdx === current.correct) {
      btnClicked.classList.add("correct");
      score += 10;
      scoreEl.textContent = `Pontos: ${score}`;
      feedbackEl.style.color = "#15803D";
      feedbackEl.textContent = `✅ ${current.explanation}`;
    } else {
      btnClicked.classList.add("wrong");
      allBtns[current.correct].classList.add("correct");
      feedbackEl.style.color = "#B91C1C";
      feedbackEl.textContent = `❌ ${current.explanation}`;
    }

    nextBtn.classList.remove("hidden");
  }

  nextBtn.addEventListener("click", () => {
    step++;
    if (step < QUIZ_QUESTIONS.length) {
      loadQuestion();
    } else {
      showResult();
    }
  });

  function showResult() {
    quizBox.classList.add("hidden");
    resultBox.classList.remove("hidden");

    const titleEl = document.getElementById("result-title");
    const descEl = document.getElementById("result-desc");

    if (score >= 50) {
      titleEl.textContent = "🏆 Gerente Regional de Scranton";
      descEl.textContent = `Você fez ${score} de 60 pontos! Conhece cada detalhe da Dunder Mifflin e já merece sua própria caneca de 'World's Best Boss'.`;
    } else if (score >= 30) {
      titleEl.textContent = "💼 Representante de Vendas Sênior";
      descEl.textContent = `Você fez ${score} de 60 pontos! Tem bom senso para sobreviver às reuniões do Michael sem perder suas comissões.`;
    } else {
      titleEl.textContent = "📎 Estagiário Temporário (Ryan)";
      descEl.textContent = `Você fez ${score} de 60 pontos! Cuidado ao usar o forno da cozinha para esquentar pão de queijo.`;
    }
  }

  restartBtn.addEventListener("click", () => {
    step = 0;
    score = 0;
    resultBox.classList.add("hidden");
    quizBox.classList.remove("hidden");
    loadQuestion();
  });

  loadQuestion();
}

// 6. ENQUETE DUNDIES
function initPoll() {
  const container = document.getElementById("poll-options");
  const totalEl = document.getElementById("poll-total");

  const defaultPoll = [
    { id: 0, label: "Grampeador na gelatina", votes: 42 },
    { id: 1, label: "Jim imitando Dwight ('Bears. Beets.')", votes: 68 },
    { id: 2, label: "Fio vermelho falso subindo o poste", votes: 31 },
    { id: 3, label: "Jim asiático (Ator amigo no lugar dele)", votes: 54 }
  ];

  let pollData = JSON.parse(localStorage.getItem("dm_poll_data")) || defaultPoll;
  let userVoted = localStorage.getItem("dm_poll_voted");

  function renderPoll() {
    const totalVotes = pollData.reduce((acc, item) => acc + item.votes, 0);
    totalEl.textContent = `Total de votos computados: ${totalVotes}`;
    container.innerHTML = "";

    pollData.forEach((item) => {
      const pct = totalVotes > 0 ? Math.round((item.votes / totalVotes) * 100) : 0;
      const div = document.createElement("div");
      div.className = "poll-item";
      div.innerHTML = `
        <div class="poll-bar" style="width: ${pct}%"></div>
        <div class="poll-content">
          <span>${item.label}</span>
          <strong>${pct}% (${item.votes})</strong>
        </div>
      `;

      div.addEventListener("click", () => {
        if (userVoted !== null) {
          alert("Você já registrou seu voto no Dundies desta semana!");
          return;
        }
        item.votes += 1;
        userVoted = item.id;
        localStorage.setItem("dm_poll_data", JSON.stringify(pollData));
        localStorage.setItem("dm_poll_voted", userVoted);
        renderPoll();
      });

      container.appendChild(div);
    });
  }

  renderPoll();
}

// 7. MURAL DE POST-ITS (COMUNIDADE)
function initCorkboard() {
  const board = document.getElementById("corkboard");
  const form = document.getElementById("postit-form");

  const initialNotes = [
    {
      id: 1,
      name: "Prison Mike",
      fav: "The Convict (T03E09)",
      msg: "A pior coisa sobre a prisão eram os Dementadores! Eles voavam por toda parte e sugavam a sua alma!",
      color: "yellow",
      likes: 19
    },
    {
      id: 2,
      name: "Chili Lover",
      fav: "Casual Friday (T05E26)",
      msg: "Até hoje sinto dor física vendo o Kevin tentando juntar o chili do chão com uma pasta de papelão.",
      color: "pink",
      likes: 14
    },
    {
      id: 3,
      name: "Beets Farmer",
      fav: "Stress Relief (T05E14)",
      msg: "Hoje o cigarro vai salvar vidas! A abertura de incêndio do Dwight é a melhor cena da história da TV.",
      color: "green",
      likes: 27
    },
    {
      id: 4,
      name: "LittleKidLover",
      fav: "Goodbye, Michael (T07E22)",
      msg: "9.986.000 minutos... impossível assistir a essa despedida sem chorar junto com o elenco.",
      color: "blue",
      likes: 33
    }
  ];

  let notes = JSON.parse(localStorage.getItem("dm_notes")) || initialNotes;

  function renderNotes() {
    board.innerHTML = "";
    notes.forEach((note) => {
      const card = document.createElement("div");
      card.className = `postit-note ${note.color}`;
      card.innerHTML = `
        <div>
          <div class="postit-pin"></div>
          <p class="postit-body">"${escapeHTML(note.msg)}"</p>
        </div>
        <div class="postit-footer">
          <div>
            <strong>${escapeHTML(note.name)}</strong><br>
            <span>🎬 ${escapeHTML(note.fav)}</span>
          </div>
          <button class="btn-like" data-id="${note.id}">❤️ ${note.likes}</button>
        </div>
      `;

      const likeBtn = card.querySelector(".btn-like");
      likeBtn.addEventListener("click", () => {
        note.likes += 1;
        localStorage.setItem("dm_notes", JSON.stringify(notes));
        renderNotes();
      });

      board.appendChild(card);
    });
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("fan-name").value.trim();
    const fav = document.getElementById("fan-fav").value.trim();
    const msg = document.getElementById("fan-msg").value.trim();
    const color = document.querySelector('input[name="note-color"]:checked').value;

    if (!name || !fav || !msg) return;

    notes.unshift({
      id: Date.now(),
      name,
      fav,
      msg,
      color,
      likes: 1
    });

    localStorage.setItem("dm_notes", JSON.stringify(notes));
    form.reset();
    renderNotes();
  });

  renderNotes();
}

// ==========================================
// AVATARES SVG ESTILIZADOS (DIRETÓRIO RH)
// ==========================================

const AVATARS = {
  // Michael Scott: cabelo penteado para trás, terno escuro e gravata azul
  MS: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <rect width="100" height="100" fill="#DBEAFE"/>
    <path d="M20 100 C20 75, 80 75, 80 100 Z" fill="#1E293B"/>
    <polygon points="43,78 57,78 50,96" fill="#FFFFFF"/>
    <polygon points="48,79 52,79 53,95 50,99 47,95" fill="#2563EB"/>
    <rect x="44" y="62" width="12" height="16" rx="4" fill="#FDBA74"/>
    <ellipse cx="50" cy="46" rx="18" ry="22" fill="#FED7AA"/>
    <path d="M32 42 C32 22, 68 22, 68 42 C66 30, 56 26, 46 28 C38 29, 34 34, 32 42 Z" fill="#334155"/>
    <circle cx="43" cy="46" r="2.2" fill="#1E293B"/>
    <circle cx="57" cy="46" r="2.2" fill="#1E293B"/>
    <path d="M44 56 Q50 61 56 56" stroke="#9A3412" stroke-width="2" fill="none" stroke-linecap="round"/>
  </svg>`,

  // Dwight K. Schrute: cabelo partido ao meio, óculos grandes e camisa mostarda
  DS: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <rect width="100" height="100" fill="#FEF3C7"/>
    <path d="M20 100 C20 75, 80 75, 80 100 Z" fill="#CA8A04"/>
    <polygon points="43,78 57,78 50,95" fill="#A16207"/>
    <rect x="44" y="62" width="12" height="16" rx="4" fill="#FDBA74"/>
    <ellipse cx="50" cy="46" rx="18" ry="22" fill="#FED7AA"/>
    <path d="M31 44 C30 22, 49 20, 50 32 C51 20, 70 22, 69 44 C67 31, 56 28, 50 34 C44 28, 33 31, 31 44 Z" fill="#78350F"/>
    <rect x="35" y="41" width="13" height="9" rx="2" fill="rgba(255,255,255,0.35)" stroke="#713F12" stroke-width="2"/>
    <rect x="52" y="41" width="13" height="9" rx="2" fill="rgba(255,255,255,0.35)" stroke="#713F12" stroke-width="2"/>
    <line x1="48" y1="45" x2="52" y2="45" stroke="#713F12" stroke-width="2"/>
    <circle cx="41.5" cy="45.5" r="1.8" fill="#1E293B"/>
    <circle cx="58.5" cy="45.5" r="1.8" fill="#1E293B"/>
    <line x1="44" y1="57" x2="56" y2="57" stroke="#9A3412" stroke-width="2" stroke-linecap="round"/>
  </svg>`,

  // Jim Halpert: cabelo bagunçado, camisa social azul clara e olhar de lado
  JH: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <rect width="100" height="100" fill="#E0F2FE"/>
    <path d="M20 100 C20 75, 80 75, 80 100 Z" fill="#93C5FD"/>
    <polygon points="44,78 56,78 50,94" fill="#FFFFFF"/>
    <polygon points="48,79 52,79 52,96 48,96" fill="#1E3A8A"/>
    <rect x="44" y="62" width="12" height="16" rx="4" fill="#FDBA74"/>
    <ellipse cx="50" cy="46" rx="17" ry="22" fill="#FED7AA"/>
    <path d="M31 43 C29 22, 71 20, 69 43 C66 32, 60 27, 52 29 C45 26, 36 30, 31 43 Z" fill="#5C3A21"/>
    <circle cx="41" cy="46" r="2.2" fill="#1E293B"/>
    <circle cx="55" cy="46" r="2.2" fill="#1E293B"/>
    <path d="M44 56 Q51 58 56 54" stroke="#9A3412" stroke-width="2" fill="none" stroke-linecap="round"/>
  </svg>`,

  // Pam Beesly: cabelo ondulado preso meio-solto e cardigã rosa claro
  PB: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <rect width="100" height="100" fill="#FCE7F3"/>
    <path d="M28 45 C24 68, 28 84, 34 86 L66 86 C72 84, 76 68, 72 45 Z" fill="#92400E"/>
    <path d="M22 100 C22 76, 78 76, 78 100 Z" fill="#F472B6"/>
    <path d="M40 78 L50 92 L60 78 Z" fill="#FFFFFF"/>
    <rect x="45" y="62" width="10" height="16" rx="4" fill="#FDBA74"/>
    <ellipse cx="50" cy="46" rx="16" ry="21" fill="#FED7AA"/>
    <path d="M33 44 C33 24, 67 24, 67 44 C62 32, 54 29, 46 31 C39 33, 35 38, 33 44 Z" fill="#92400E"/>
    <circle cx="43" cy="46" r="2.1" fill="#1E293B"/>
    <circle cx="57" cy="46" r="2.1" fill="#1E293B"/>
    <path d="M44 55 Q50 60 56 55" stroke="#BE185D" stroke-width="2" fill="none" stroke-linecap="round"/>
  </svg>`,

  // Kevin Malone: entradas bem marcadas, rosto redondo e sorriso simpático
  KM: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <rect width="100" height="100" fill="#E2E8F0"/>
    <path d="M16 100 C16 74, 84 74, 84 100 Z" fill="#334155"/>
    <polygon points="43,78 57,78 50,95" fill="#FFFFFF"/>
    <polygon points="48,79 52,79 53,96 47,96" fill="#475569"/>
    <rect x="43" y="63" width="14" height="15" rx="4" fill="#FDBA74"/>
    <ellipse cx="50" cy="47" rx="21" ry="22" fill="#FED7AA"/>
    <path d="M29 44 C29 35, 33 32, 35 38 L35 45 Z" fill="#475569"/>
    <path d="M71 44 C71 35, 67 32, 65 38 L65 45 Z" fill="#475569"/>
    <circle cx="42" cy="46" r="2.2" fill="#1E293B"/>
    <circle cx="58" cy="46" r="2.2" fill="#1E293B"/>
    <path d="M43 56 Q50 62 57 56" stroke="#9A3412" stroke-width="2.2" fill="none" stroke-linecap="round"/>
  </svg>`,

  // Angela Martin: cabelo loiro preso com coque alto, gola fechada e expressão séria
  AM: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <rect width="100" height="100" fill="#F3E8FF"/>
    <circle cx="50" cy="21" r="10" fill="#FACC15"/>
    <path d="M24 100 C24 77, 76 77, 76 100 Z" fill="#64748B"/>
    <path d="M42 78 Q50 84 58 78 L58 84 Q50 88 42 84 Z" fill="#FFFFFF"/>
    <rect x="46" y="62" width="8" height="16" rx="3" fill="#FDBA74"/>
    <ellipse cx="50" cy="47" rx="15" ry="20" fill="#FED7AA"/>
    <path d="M35 45 C35 26, 65 26, 65 45 C61 34, 39 34, 35 45 Z" fill="#FACC15"/>
    <circle cx="44" cy="47" r="2" fill="#1E293B"/>
    <circle cx="56" cy="47" r="2" fill="#1E293B"/>
    <line x1="45" y1="56" x2="55" y2="56" stroke="#9A3412" stroke-width="1.8" stroke-linecap="round"/>
  </svg>`,

  // Stanley Hudson: bigode característico, cabelo curto e expressão cansada
  SH: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <rect width="100" height="100" fill="#FEF9C3"/>
    <path d="M18 100 C18 75, 82 75, 82 100 Z" fill="#475569"/>
    <polygon points="43,78 57,78 50,95" fill="#E2E8F0"/>
    <polygon points="48,79 52,79 52,96 48,96" fill="#7F1D1D"/>
    <rect x="43" y="62" width="14" height="16" rx="4" fill="#78350F"/>
    <ellipse cx="50" cy="46" rx="19" ry="22" fill="#92400E"/>
    <path d="M32 38 C33 23, 67 23, 68 38 C63 30, 37 30, 32 38 Z" fill="#1E293B"/>
    <line x1="39" y1="42" x2="46" y2="43" stroke="#1E293B" stroke-width="2"/>
    <line x1="54" y1="43" x2="61" y2="42" stroke="#1E293B" stroke-width="2"/>
    <circle cx="43" cy="46" r="2.1" fill="#0F172A"/>
    <circle cx="57" cy="46" r="2.1" fill="#0F172A"/>
    <path d="M41 55 Q50 51 59 55 Q55 57 45 57 Z" fill="#1E293B"/>
  </svg>`,

  // Creed Bratton: cabelo grisalho espetado e sorriso misterioso
  CB: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <rect width="100" height="100" fill="#DCFCE7"/>
    <path d="M20 100 C20 75, 80 75, 80 100 Z" fill="#374151"/>
    <polygon points="43,78 57,78 50,94" fill="#F3F4F6"/>
    <rect x="44" y="62" width="12" height="16" rx="4" fill="#FDBA74"/>
    <ellipse cx="50" cy="46" rx="17" ry="22" fill="#FED7AA"/>
    <path d="M31 44 L33 27 L40 31 L46 24 L52 30 L59 25 L66 30 L69 44 C65 34, 35 34, 31 44 Z" fill="#CBD5E1"/>
    <circle cx="43" cy="46" r="2.3" fill="#1E293B"/>
    <circle cx="57" cy="46" r="2.3" fill="#1E293B"/>
    <path d="M43 56 Q50 61 57 55" stroke="#78350F" stroke-width="2" fill="none" stroke-linecap="round"/>
  </svg>`
};

// 8. DIRETÓRIO RH
function initStaff() {
  const container = document.getElementById("staff-container");

  STAFF.forEach((person) => {
    const avatarSVG = AVATARS[person.initials] || person.initials;
    const card = document.createElement("div");
    card.className = "badge-card";
    card.innerHTML = `
      <div class="badge-top">
        <span>DUNDER MIFFLIN</span>
        <span>${person.dept.toUpperCase()}</span>
      </div>
      <div class="badge-body">
        <div class="badge-avatar" aria-label="Avatar de ${person.name}">${avatarSVG}</div>
        <h4>${person.name}</h4>
        <div class="badge-role">${person.role}</div>
        <p class="badge-quote">"${person.quote}"</p>
        <div class="patience-meter">
          <label>Nível de Paciência: ${person.patience}%</label>
          <div class="meter-bar">
            <div class="meter-fill" style="width: ${person.patience}%"></div>
          </div>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

// 8. DIRETÓRIO RH
function initStaff() {
  const container = document.getElementById("staff-container");

  STAFF.forEach((person) => {
    const card = document.createElement("div");
    card.className = "badge-card";
    card.innerHTML = `
      <div class="badge-top">
        <span>DUNDER MIFFLIN</span>
        <span>${person.dept.toUpperCase()}</span>
      </div>
      <div class="badge-body">
        <div class="badge-avatar">${person.initials}</div>
        <h4>${person.name}</h4>
        <div class="badge-role">${person.role}</div>
        <p class="badge-quote">"${person.quote}"</p>
        <div class="patience-meter">
          <label>Nível de Paciência: ${person.patience}%</label>
          <div class="meter-bar">
            <div class="meter-fill" style="width: ${person.patience}%"></div>
          </div>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

// UTILITÁRIO CONTRA XSS NOS POST-ITS
function escapeHTML(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}