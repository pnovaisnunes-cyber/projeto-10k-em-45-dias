const LESSONS = [
  {
    id: "aula-1",
    tag: "AULA 01",
    title: "Aula 1 — Primeiros Passos e Configuração",
    shortTitle: "Aula 1",
    description:
      "Comece com o pé direito: entenda a estrutura da ferramenta, faça os ajustes iniciais e prepare sua conta para vender com consistência.",
    youtubeId: "Vu_k1hZJYhc",
    youtubeUrl: "https://youtu.be/Vu_k1hZJYhc",
    cover: "https://i.ytimg.com/vi/Vu_k1hZJYhc/maxresdefault.jpg",
    fallbackCover: "https://i.ytimg.com/vi/Vu_k1hZJYhc/hqdefault.jpg",
    category: "trilha",
  },
  {
    id: "aula-2",
    tag: "AULA 02",
    title: "Aula 2 — Estratégia de Anúncios e Conversão",
    shortTitle: "Aula 2",
    description:
      "Aprenda como aplicar a ferramenta na prática para destacar seus anúncios, atrair compradores qualificados e aumentar sua taxa de conversão.",
    youtubeId: "HJ2O109-9bM",
    youtubeUrl: "https://youtu.be/HJ2O109-9bM",
    cover: "https://i.ytimg.com/vi/HJ2O109-9bM/maxresdefault.jpg",
    fallbackCover: "https://i.ytimg.com/vi/HJ2O109-9bM/hqdefault.jpg",
    category: "trilha",
  },
  {
    id: "aula-3",
    tag: "AULA 03",
    title: "Aula 3 — Escala, Rotina e Resultados",
    shortTitle: "Aula 3",
    description:
      "Consolide sua operação diária, otimize o que já está funcionando e ganhe velocidade para escalar suas vendas no Mercado Livre.",
    youtubeId: "fqlqj6ITJOc",
    youtubeUrl: "https://youtu.be/fqlqj6ITJOc",
    cover: "https://i.ytimg.com/vi/fqlqj6ITJOc/maxresdefault.jpg",
    fallbackCover: "https://i.ytimg.com/vi/fqlqj6ITJOc/hqdefault.jpg",
    category: "trilha",
  },
  {
    id: "aula-natal",
    tag: "ESPECIAL NATAL",
    title: "Aula Estratégia Natal",
    shortTitle: "Estratégia Natal",
    description:
      "Plano especial para aproveitar o pico de demanda de fim de ano no Mercado Livre: posicionamento de ofertas, ritmo de vendas e execução rápida.",
    youtubeId: "x4TZdcTv_fk",
    youtubeUrl: "https://youtu.be/x4TZdcTv_fk",
    cover: "https://i.ytimg.com/vi/x4TZdcTv_fk/maxresdefault.jpg",
    fallbackCover: "https://i.ytimg.com/vi/x4TZdcTv_fk/hqdefault.jpg",
    category: "sazonal",
  },
];

const STORAGE_KEY = "mercado_pro_watched_v1";
const DAYS_STORAGE_KEY = "projeto_10k_days_v1";
const NOTES_STORAGE_KEY = "projeto_10k_notes_v1";
const AUTH_STORAGE_KEY = "projeto_10k_auth_v1";

function build45DayPlan() {
  return [
    // Fase 1: Fundação (Dias 1 a 7)
    { day: 1, products: 5, phase: 1, type: "post", task: "Aula 1 · Configurar conta e ferramenta", prompt: "Conta e ferramenta configuradas? Qual nicho escolheu?" },
    { day: 2, products: 10, phase: 1, type: "post", task: "Publicar primeiros anúncios", prompt: "Os 10 produtos subiram com título claro?" },
    { day: 3, products: 0, phase: 1, type: "strategy", label: "Otimização", task: "Revisar títulos, fotos e categorias", prompt: "Quais títulos ou fotos você melhorou hoje?" },
    { day: 4, products: 10, phase: 1, type: "post", task: "Validar margem de lucro e preços", prompt: "Sua margem está saudável após taxas do ML?" },
    { day: 5, products: 10, phase: 1, type: "post", task: "Conferir estoque e regra de envio", prompt: "Prazos de envio e estoque conferidos?" },
    { day: 6, products: 0, phase: 1, type: "strategy", label: "Atendimento", task: "Testar busca dos anúncios e dúvidas", prompt: "Seus anúncios aparecem bem na busca?" },
    { day: 7, products: 0, phase: 1, type: "strategy", label: "Balanço", task: "Check-in da 1ª semana: visitas e cliques", prompt: "Quantas visitas ou vendas teve na 1ª semana?" },

    // Fase 2: Otimização e Conversão (Dias 8 a 18)
    { day: 8, products: 15, phase: 2, type: "post", task: "Aula 2 · Estratégia de anúncios", prompt: "O que você aplicou da Aula 2 hoje?" },
    { day: 9, products: 15, phase: 2, type: "post", task: "Preencher ficha técnica completa", prompt: "Todos os campos da ficha técnica preenchidos?" },
    { day: 10, products: 0, phase: 2, type: "strategy", label: "Otimização", task: "Melhorar capas dos anúncios sem clique", prompt: "Quantas capas você atualizou hoje?" },
    { day: 11, products: 15, phase: 2, type: "post", task: "Usar palavras-chave de alta busca", prompt: "Quais termos mais buscados você adicionou?" },
    { day: 12, products: 15, phase: 2, type: "post", task: "Ajustar preços competitivos", prompt: "Como está seu preço frente aos concorrentes?" },
    { day: 13, products: 0, phase: 2, type: "strategy", label: "Atendimento", task: "Responder perguntas e melhorar descrição", prompt: "Alguma dúvida frequente dos clientes virou melhoria?" },
    { day: 14, products: 0, phase: 2, type: "strategy", label: "Análise", task: "Listar os 5 anúncios mais visitados", prompt: "Quais foram seus 5 produtos com mais visitas?" },
    { day: 15, products: 20, phase: 2, type: "post", task: "Expandir categorias que mais giram", prompt: "Qual categoria está trazendo mais cliques?" },
    { day: 16, products: 20, phase: 2, type: "post", task: "Testar kits ou variações de produtos", prompt: "Qual kit ou variação você criou hoje?" },
    { day: 17, products: 0, phase: 2, type: "strategy", label: "Reputação", task: "Revisar envios, embalagens e reputação", prompt: "Tudo certo com o termômetro da conta?" },
    { day: 18, products: 20, phase: 2, type: "post", task: "Consolidar catálogo da Fase 2", prompt: "Quantos anúncios ativos você já soma?" },

    // Fase 3: Ritmo e Escala (Dias 19 a 32)
    { day: 19, products: 20, phase: 3, type: "post", task: "Aula 3 · Aplicar rotina de escala", prompt: "Qual ajuste da Aula 3 acelerou sua rotina?" },
    { day: 20, products: 20, phase: 3, type: "post", task: "Focar em produtos de maior giro", prompt: "Quais itens estão girando mais rápido?" },
    { day: 21, products: 0, phase: 3, type: "strategy", label: "Otimização", task: "Melhorar anúncios com baixa conversão", prompt: "O que travava a conversão nos anúncios revisados?" },
    { day: 22, products: 20, phase: 3, type: "post", task: "Ampliar variedade de modelos", prompt: "Novos modelos publicados dentro do nicho?" },
    { day: 23, products: 20, phase: 3, type: "post", task: "Reforçar estoque dos campeões", prompt: "Os produtos campeões têm estoque garantido?" },
    { day: 24, products: 0, phase: 3, type: "strategy", label: "Balanço", task: "Check-in de meio de jornada (Meta 10K)", prompt: "Qual seu faturamento acumulado até o Dia 24?" },
    { day: 25, products: 25, phase: 3, type: "post", task: "Teto de 25/dia com foco em qualidade", prompt: "Conseguiu manter qualidade nos 25 anúncios?" },
    { day: 26, products: 25, phase: 3, type: "post", task: "Manter cadência de publicação", prompt: "Qual horário teve mais vendas hoje?" },
    { day: 27, products: 0, phase: 3, type: "strategy", label: "Atendimento", task: "Agilizar tempo de resposta no ML", prompt: "Seu tempo médio de resposta está abaixo de 1h?" },
    { day: 28, products: 25, phase: 3, type: "post", task: "Escalar subnichos validados", prompt: "Qual subnicho está vendendo melhor?" },
    { day: 29, products: 25, phase: 3, type: "post", task: "Criar combos de maior ticket médio", prompt: "Qual combo você montou para aumentar o ticket?" },
    { day: 30, products: 0, phase: 3, type: "strategy", label: "Análise", task: "Auditoria de margem e taxas", prompt: "Algum produto precisa de reajuste de preço?" },
    { day: 31, products: 25, phase: 3, type: "post", task: "Repor e duplicar vencedores", prompt: "Quantos anúncios vencedores foram reforçados?" },
    { day: 32, products: 0, phase: 3, type: "strategy", label: "Balanço", task: "Revisão de faturamento da Fase 3", prompt: "Quanto falta para bater a meta dos 10K?" },

    // Fase 4: Nível Avançado & Sazonal (Dias 33 a 45)
    { day: 33, products: 25, phase: 4, type: "post", task: "Ritmo avançado (25/dia máx.)", prompt: "Sua rotina de publicação está no automático?" },
    { day: 34, products: 25, phase: 4, type: "post", task: "Preparar ofertas para datas de pico", prompt: "Quais produtos escolheu para campanhas de pico?" },
    { day: 35, products: 0, phase: 4, type: "strategy", label: "Estratégia", task: "Módulo 02 · Aplicar Estratégia Natal", prompt: "O que você vai aplicar primeiro da Estratégia Natal?" },
    { day: 36, products: 25, phase: 4, type: "post", task: "Publicar ofertas sazonais", prompt: "Ofertas sazonais com título e foto chamativos?" },
    { day: 37, products: 25, phase: 4, type: "post", task: "Ativar promoções e descontos", prompt: "Quais descontos estratégicos ativou hoje?" },
    { day: 38, products: 0, phase: 4, type: "strategy", label: "Logística", task: "Revisar embalagens e prazo de envio", prompt: "Logística pronta para aumento de pedidos?" },
    { day: 39, products: 25, phase: 4, type: "post", task: "Escalar ofertas de alta demanda", prompt: "Qual oferta sazonal já começou a converter?" },
    { day: 40, products: 25, phase: 4, type: "post", task: "Acompanhar conversão diária", prompt: "Como está a taxa de conversão dos últimos dias?" },
    { day: 41, products: 0, phase: 4, type: "strategy", label: "Pós-venda", task: "Atendimento ágil e pós-venda", prompt: "Enviou mensagens de pós-venda para gerar recompra?" },
    { day: 42, products: 25, phase: 4, type: "post", task: "Sprint final de catálogo", prompt: "Últimos itens estratégicos no ar?" },
    { day: 43, products: 25, phase: 4, type: "post", task: "Ajustar estoque para pico de pedidos", prompt: "Estoque dos campeões conferido para o fechamento?" },
    { day: 44, products: 0, phase: 4, type: "strategy", label: "Revisão", task: "Revisão final dos anúncios campeões", prompt: "Quais foram os top 3 produtos do seu projeto?" },
    { day: 45, products: 0, phase: 4, type: "strategy", label: "Fechamento", task: "Check-in final dos 45 dias!", prompt: "Qual foi o seu resultado total nos 45 dias?" },
  ];
}

const FORTY_FIVE_DAYS = build45DayPlan();

let watchedSet = loadSet(STORAGE_KEY);
let completedDaysSet = loadSet(DAYS_STORAGE_KEY);
let dayNotes = loadNotes();
let activePhaseFilter = "all";
let selectedDayNum = null;
let activeLessonId = null;

function loadNotes() {
  try {
    const raw = localStorage.getItem(NOTES_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function saveNotes() {
  try {
    localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(dayNotes));
  } catch {
    // Ignore storage errors
  }
}

function loadSet(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? new Set(parsed) : new Set();
  } catch {
    return new Set();
  }
}

function saveWatchedState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...watchedSet]));
  } catch {
    // Ignore storage errors in restricted environments
  }
}

function saveDaysState() {
  try {
    localStorage.setItem(DAYS_STORAGE_KEY, JSON.stringify([...completedDaysSet]));
  } catch {
    // Ignore storage errors in restricted environments
  }
}

function toggleDayDone(dayNum) {
  const num = Number(dayNum);
  if (completedDaysSet.has(num)) {
    completedDaysSet.delete(num);
  } else {
    completedDaysSet.add(num);
    if (selectedDayNum === num) {
      selectedDayNum = null;
    }
  }
  saveDaysState();
  renderAll();
}

function toggleWatched(lessonId) {
  if (watchedSet.has(lessonId)) {
    watchedSet.delete(lessonId);
  } else {
    watchedSet.add(lessonId);
  }
  saveWatchedState();
  renderAll();
  if (activeLessonId === lessonId) {
    syncModalDoneButton();
  }
}

function getNextUnwatchedLesson() {
  return LESSONS.find((l) => !watchedSet.has(l.id)) || LESSONS[0];
}

function createCheckIcon() {
  return `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
}

function createPlayIcon(size = 16) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>`;
}

function createExternalIcon() {
  return `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>`;
}

function renderTrilhaGrid() {
  const container = document.getElementById("trilha-grid");
  const trilhaLessons = LESSONS.filter((l) => l.category === "trilha");

  container.innerHTML = trilhaLessons
    .map((lesson) => {
      const isWatched = watchedSet.has(lesson.id);
      return `
        <article class="episode-card ${isWatched ? "is-watched" : ""}" data-lesson-id="${lesson.id}">
          <div class="episode-thumb-wrap" data-preview-id="${lesson.id}">
            <img src="${lesson.cover}" onerror="this.onerror=null;this.src='${lesson.fallbackCover}';" alt="Prévia da ${lesson.title}" class="episode-thumb" loading="lazy" />
            <div class="episode-thumb-overlay">
              <button class="card-play-circle" type="button" data-action="play" data-id="${lesson.id}" aria-label="Assistir ${lesson.title}">
                ${createPlayIcon(22)}
              </button>
            </div>
            <span class="ep-tag">${lesson.tag}</span>
            <span class="preview-badge">Prévia do vídeo</span>
            <span class="ep-done-badge">${createCheckIcon()} Concluída</span>
            <div class="ep-progress-bar" aria-hidden="true">
              <div class="ep-progress-fill"></div>
            </div>
          </div>

          <div class="episode-body">
            <h3 class="episode-title">${lesson.title}</h3>
            <p class="episode-desc">${lesson.description}</p>

            <div class="episode-actions">
              <button class="btn-card-watch" type="button" data-action="play" data-id="${lesson.id}">
                ${createPlayIcon(14)}
                <span>${isWatched ? "Assistir Novamente" : "Assistir Agora"}</span>
              </button>

              <div class="card-icon-actions">
                <button
                  class="btn-card-icon ${isWatched ? "is-active" : ""}"
                  type="button"
                  data-action="toggle-done"
                  data-id="${lesson.id}"
                  title="${isWatched ? "Desmarcar conclusão" : "Marcar como concluída"}"
                  aria-label="${isWatched ? "Desmarcar conclusão" : "Marcar como concluída"}"
                >
                  ${createCheckIcon()}
                </button>
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderNatalSpotlight() {
  const container = document.getElementById("natal-grid");
  const natalLesson = LESSONS.find((l) => l.id === "aula-natal");
  if (!natalLesson) return;

  const isWatched = watchedSet.has(natalLesson.id);
  container.innerHTML = `
    <article class="spotlight-card ${isWatched ? "is-watched" : ""}" data-lesson-id="${natalLesson.id}">
      <div class="spotlight-media" data-preview-id="${natalLesson.id}">
        <img src="${natalLesson.cover}" onerror="this.onerror=null;this.src='${natalLesson.fallbackCover}';" alt="Prévia da ${natalLesson.title}" class="spotlight-thumb" loading="lazy" />
        <div class="episode-thumb-overlay">
          <button class="card-play-circle" type="button" data-action="play" data-id="${natalLesson.id}" aria-label="Assistir ${natalLesson.title}">
            ${createPlayIcon(24)}
          </button>
        </div>
        <span class="preview-badge">Prévia do vídeo</span>
        <span class="ep-done-badge">${createCheckIcon()} Concluída</span>
        <div class="ep-progress-bar" aria-hidden="true">
          <div class="ep-progress-fill"></div>
        </div>
      </div>

      <div class="spotlight-body">
        <span class="spotlight-badge">Módulo 02 · Edição Especial</span>
        <h3 class="spotlight-title">${natalLesson.title}</h3>
        <p class="spotlight-desc">${natalLesson.description}</p>

        <div class="spotlight-actions">
          <button class="btn-play" type="button" data-action="play" data-id="${natalLesson.id}">
            ${createPlayIcon(18)}
            <span>${isWatched ? "Reassistir Estratégia Natal" : "Assistir Estratégia Natal"}</span>
          </button>
          <button
            class="btn-secondary"
            type="button"
            data-action="toggle-done"
            data-id="${natalLesson.id}"
          >
            ${createCheckIcon()}
            <span>${isWatched ? "Concluída" : "Marcar Concluída"}</span>
          </button>
        </div>
      </div>
    </article>
  `;
}

function renderChecklist() {
  const list = document.getElementById("checklist-items");
  list.innerHTML = LESSONS.map((lesson) => {
    const isDone = watchedSet.has(lesson.id);
    return `
      <li class="checklist-item ${isDone ? "is-done" : ""}">
        <div class="checklist-left">
          <button
            class="checklist-toggle"
            type="button"
            data-action="toggle-done"
            data-id="${lesson.id}"
            aria-pressed="${isDone}"
            aria-label="Marcar ${lesson.shortTitle} como praticada"
          >
            ${isDone ? createCheckIcon() : ""}
          </button>
          <span class="checklist-name">${lesson.title}</span>
        </div>
        <button class="checklist-watch-link" type="button" data-action="play" data-id="${lesson.id}">
          Assistir
        </button>
      </li>
    `;
  }).join("");
}

function renderProgressUI() {
  const count = watchedSet.size;
  const total = LESSONS.length;
  const daysDone = completedDaysSet.size;
  const totalSteps = total + FORTY_FIVE_DAYS.length;
  const overallPct = Math.round(((count + daysDone) / totalSteps) * 100);

  const publishedProducts = FORTY_FIVE_DAYS.reduce(
    (sum, d) => (completedDaysSet.has(d.day) ? sum + d.products : sum),
    0
  );
  const nextDay = FORTY_FIVE_DAYS.find((d) => !completedDaysSet.has(d.day));

  document.getElementById("nav-progress-text").textContent = `${count} de ${total} aulas`;
  document.getElementById("nav-progress-bar").style.width = `${Math.round((count / total) * 100)}%`;
  document.getElementById("checklist-ratio").textContent = `${overallPct}%`;
  const journeyMeter = document.getElementById("journey-meter-fill");
  if (journeyMeter) {
    journeyMeter.style.width = `${overallPct}%`;
  }

  document.getElementById("stat-lessons").textContent = `${count} / ${total}`;
  document.getElementById("stat-days").textContent = `${daysDone} / 45`;
  document.getElementById("stat-products").textContent = `${publishedProducts.toLocaleString("pt-BR")}`;
  document.getElementById("stat-today").textContent = nextDay
    ? nextDay.products > 0
      ? `Dia ${String(nextDay.day).padStart(2, "0")} · ${nextDay.products} produtos`
      : `Dia ${String(nextDay.day).padStart(2, "0")} · ${nextDay.label}`
    : "45 dias concluídos!";

  const nextLesson = getNextUnwatchedLesson();
  const heroBtnLabel = document.getElementById("hero-play-label");
  if (count === total) {
    heroBtnLabel.textContent = "Reassistir Aula 1";
  } else if (count > 0) {
    heroBtnLabel.textContent = `Continuar: ${nextLesson.shortTitle}`;
  } else {
    heroBtnLabel.textContent = "Assistir Aula 1";
  }
}

function renderDaysRoadmap() {
  const banner = document.getElementById("next-day-banner");
  const grid = document.getElementById("days-grid");
  const nextDay = FORTY_FIVE_DAYS.find((d) => !completedDaysSet.has(d.day));
  const selectedPending =
    selectedDayNum && !completedDaysSet.has(selectedDayNum)
      ? FORTY_FIVE_DAYS.find((d) => d.day === selectedDayNum)
      : null;
  const focusDay = selectedPending || nextDay;

  if (focusDay) {
    const savedNote = dayNotes[focusDay.day] || "";
    const metaLabel =
      focusDay.products > 0
        ? `Postar ${focusDay.products} produtos`
        : `Sem novos anúncios (${focusDay.label})`;

    banner.innerHTML = `
      <div class="next-day-top">
        <div class="next-day-info">
          <span class="next-day-title">Dia ${String(focusDay.day).padStart(2, "0")} — ${metaLabel}</span>
          <span class="next-day-sub">Foco do dia: ${focusDay.task}</span>
        </div>
        <button class="next-day-btn" type="button" data-action="toggle-day" data-day="${focusDay.day}">
          Concluir Dia ${String(focusDay.day).padStart(2, "0")}
        </button>
      </div>
      <form class="next-day-checkin" data-checkin-day="${focusDay.day}">
        <input
          class="checkin-input"
          id="day-checkin-input"
          type="text"
          placeholder="${focusDay.prompt}"
          value="${savedNote.replace(/"/g, "&quot;")}"
          aria-label="Resposta do Dia ${focusDay.day}"
        />
        <button class="checkin-save-btn" type="submit">Salvar Resposta</button>
      </form>
    `;
  } else {
    banner.innerHTML = `
      <div class="next-day-top">
        <div class="next-day-info">
          <span class="next-day-title">Jornada de 45 dias concluída!</span>
          <span class="next-day-sub">Você concluiu todas as metas diárias até o nível máximo de 25 produtos/dia.</span>
        </div>
      </div>
    `;
  }

  const visibleDays =
    activePhaseFilter === "all"
      ? FORTY_FIVE_DAYS
      : FORTY_FIVE_DAYS.filter((d) => String(d.phase) === String(activePhaseFilter));

  grid.innerHTML = visibleDays
    .map((item) => {
      const isDone = completedDaysSet.has(item.day);
      const isNext = nextDay && nextDay.day === item.day;
      const isStrategy = item.products === 0;
      const hasNote = Boolean(dayNotes[item.day]);
      return `
        <button
          class="day-card ${isDone ? "is-done" : ""} ${isNext ? "is-next" : ""} ${isStrategy ? "is-strategy" : ""}"
          type="button"
          data-action="toggle-day"
          data-day="${item.day}"
          aria-pressed="${isDone}"
        >
          <div class="day-card-top">
            <span class="day-num">DIA ${String(item.day).padStart(2, "0")}</span>
            <span class="day-check">${isDone ? createCheckIcon() : ""}</span>
          </div>
          <span class="day-target">${isStrategy ? item.label : `${item.products} prod.`}</span>
          <span class="day-task">${item.task}</span>
          ${hasNote ? `<span class="day-note-dot">Respondido</span>` : ""}
        </button>
      `;
    })
    .join("");
}

function renderAll() {
  renderTrilhaGrid();
  renderNatalSpotlight();
  renderChecklist();
  renderDaysRoadmap();
  renderProgressUI();
}

/* Modal Player */
function openPlayer(lessonId) {
  const lesson = LESSONS.find((l) => l.id === lessonId);
  if (!lesson) return;

  activeLessonId = lesson.id;

  const modal = document.getElementById("player-modal");
  const iframe = document.getElementById("youtube-iframe");
  document.getElementById("modal-lesson-tag").textContent = lesson.tag;
  document.getElementById("modal-lesson-title").textContent = lesson.title;
  document.getElementById("modal-lesson-desc").textContent = lesson.description;

  iframe.src = `https://www.youtube-nocookie.com/embed/${lesson.youtubeId}?autoplay=1&rel=0&modestbranding=1&iv_load_policy=3`;

  const currentIdx = LESSONS.findIndex((l) => l.id === lesson.id);
  const nextBtn = document.getElementById("modal-next-btn");
  if (currentIdx >= 0 && currentIdx < LESSONS.length - 1) {
    const nextLesson = LESSONS[currentIdx + 1];
    nextBtn.hidden = false;
    nextBtn.dataset.nextId = nextLesson.id;
    nextBtn.querySelector("span").textContent = `Próxima: ${nextLesson.shortTitle}`;
  } else {
    nextBtn.hidden = true;
  }

  syncModalDoneButton();
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  document.getElementById("player-close-btn").focus();
}

function closePlayer() {
  const modal = document.getElementById("player-modal");
  const iframe = document.getElementById("youtube-iframe");
  iframe.src = "";
  modal.hidden = true;
  activeLessonId = null;
  document.body.style.overflow = "";
}

function syncModalDoneButton() {
  if (!activeLessonId) return;
  const btn = document.getElementById("modal-done-btn");
  const label = document.getElementById("modal-done-label");
  const isDone = watchedSet.has(activeLessonId);
  btn.classList.toggle("is-done", isDone);
  label.textContent = isDone ? "Aula concluída" : "Marcar como concluída";
}

/* Unified Tab Navigation (Desktop Top Pills + Mobile Bottom Tab Bar) */
function setupModeFilters() {
  const tabButtons = document.querySelectorAll("[data-tab]");
  const hero = document.querySelector(".hero");
  const catalog = document.querySelector(".catalog");
  const shelves = document.querySelectorAll(".shelf");

  const applyTab = (tabName) => {
    tabButtons.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.tab === tabName);
    });

    if (tabName === "inicio") {
      hero.classList.remove("is-hidden");
      catalog.classList.remove("is-tab-view");
      shelves.forEach((s) => s.classList.remove("is-hidden"));
    } else if (tabName === "modulos") {
      hero.classList.add("is-hidden");
      catalog.classList.add("is-tab-view");
      shelves.forEach((s) => {
        const sec = s.dataset.section;
        s.classList.toggle("is-hidden", sec !== "trilha" && sec !== "sazonal");
      });
    } else if (tabName === "plano") {
      hero.classList.add("is-hidden");
      catalog.classList.add("is-tab-view");
      shelves.forEach((s) => {
        s.classList.toggle("is-hidden", s.dataset.section !== "checklist");
      });
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyTab(btn.dataset.tab);
    });
  });

  const brandLink = document.querySelector(".brand");
  if (brandLink) {
    brandLink.addEventListener("click", (e) => {
      e.preventDefault();
      applyTab("inicio");
    });
  }
}

/* Navbar Scroll State */
function setupScrollHeader() {
  const navbar = document.getElementById("navbar");
  const onScroll = () => {
    navbar.classList.toggle("is-scrolled", window.scrollY > 36);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* Delegated Clicks & Controls */
function setupEvents() {
  document.addEventListener("click", (e) => {
    const actionBtn = e.target.closest("[data-action]");
    if (!actionBtn) return;

    const action = actionBtn.dataset.action;
    const id = actionBtn.dataset.id;

    if (action === "play" && id) {
      openPlayer(id);
    } else if (action === "toggle-done" && id) {
      toggleWatched(id);
    } else if (action === "toggle-day" && actionBtn.dataset.day) {
      toggleDayDone(actionBtn.dataset.day);
    }
  });

  document.querySelectorAll(".phase-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      activePhaseFilter = tab.dataset.phase || "all";
      document.querySelectorAll(".phase-tab").forEach((t) => t.classList.remove("is-active"));
      tab.classList.add("is-active");
      renderDaysRoadmap();
    });
  });

  document.getElementById("hero-play-btn").addEventListener("click", () => {
    const nextLesson = getNextUnwatchedLesson();
    openPlayer(nextLesson.id);
  });

  document.getElementById("player-close-btn").addEventListener("click", closePlayer);
  document.getElementById("player-backdrop").addEventListener("click", closePlayer);

  document.getElementById("modal-done-btn").addEventListener("click", () => {
    if (activeLessonId) {
      toggleWatched(activeLessonId);
    }
  });

  document.getElementById("modal-next-btn").addEventListener("click", (e) => {
    const nextId = e.currentTarget.dataset.nextId;
    if (nextId) openPlayer(nextId);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && activeLessonId) {
      closePlayer();
    }
  });

  document.addEventListener("submit", (e) => {
    const form = e.target.closest(".next-day-checkin");
    if (!form) return;
    e.preventDefault();
    const dayNum = Number(form.dataset.checkinDay);
    const input = form.querySelector(".checkin-input");
    const val = input ? input.value.trim() : "";
    if (val) {
      dayNotes[dayNum] = val;
    } else {
      delete dayNotes[dayNum];
    }
    saveNotes();
    selectedDayNum = dayNum;
    renderAll();
  });

  document.getElementById("reset-progress-btn").addEventListener("click", () => {
    watchedSet.clear();
    completedDaysSet.clear();
    dayNotes = {};
    selectedDayNum = null;
    saveWatchedState();
    saveDaysState();
    saveNotes();
    renderAll();
  });
}

/* Simple Member Login (Email Only) */
function getAuthSession() {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && (parsed.email || parsed.identity) ? parsed : null;
  } catch {
    return null;
  }
}

function setAuthSession(email) {
  try {
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify({ email }));
  } catch {
    // Ignore storage errors
  }
}

function clearAuthSession() {
  try {
    localStorage.removeItem(AUTH_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

function syncAuthUI() {
  const session = getAuthSession();
  const gate = document.getElementById("login-gate");
  const app = document.getElementById("app-shell");
  if (session) {
    gate.hidden = true;
    app.hidden = false;
  } else {
    gate.hidden = false;
    app.hidden = true;
  }
}

function setupAuth() {
  const form = document.getElementById("login-form");
  const emailInput = document.getElementById("login-email");
  const errorEl = document.getElementById("login-error");
  const logoutBtn = document.getElementById("logout-btn");
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = emailInput.value.trim();

    if (!emailRegex.test(email)) {
      errorEl.textContent = "Informe um e-mail válido para continuar.";
      emailInput.focus();
      return;
    }

    errorEl.textContent = "";
    setAuthSession(email);
    syncAuthUI();
    window.scrollTo({ top: 0, behavior: "instant" });
  });

  logoutBtn.addEventListener("click", () => {
    clearAuthSession();
    form.reset();
    errorEl.textContent = "";
    syncAuthUI();
  });

  syncAuthUI();
}

/* Netflix-Style Muted Video Preview on Hover */
function setupHoverPreviews() {
  let hoverTimer = null;

  const stopPreview = (wrap) => {
    clearTimeout(hoverTimer);
    if (!wrap) return;
    wrap.classList.remove("is-previewing");
    const existing = wrap.querySelector(".preview-iframe");
    if (existing) existing.remove();
  };

  document.addEventListener("pointerenter", (e) => {
    if (!(e.target instanceof Element)) return;
    const card = e.target.closest(".episode-card, .spotlight-card");
    if (!card) return;
    const wrap = card.querySelector("[data-preview-id]");
    if (!wrap || wrap.querySelector(".preview-iframe")) return;

    const lesson = LESSONS.find((l) => l.id === wrap.dataset.previewId);
    if (!lesson) return;

    clearTimeout(hoverTimer);
    hoverTimer = setTimeout(() => {
      if (!card.matches(":hover")) return;
      const iframe = document.createElement("iframe");
      iframe.className = "preview-iframe";
      iframe.title = `Prévia ${lesson.shortTitle}`;
      iframe.allow = "autoplay; encrypted-media";
      iframe.src = `https://www.youtube-nocookie.com/embed/${lesson.youtubeId}?autoplay=1&mute=1&controls=0&start=0&end=15&loop=1&playlist=${lesson.youtubeId}&modestbranding=1&iv_load_policy=3&rel=0`;
      wrap.appendChild(iframe);
      wrap.classList.add("is-previewing");
    }, 240);
  }, true);

  document.addEventListener("pointerleave", (e) => {
    if (!(e.target instanceof Element)) return;
    const card = e.target.closest(".episode-card, .spotlight-card");
    if (!card) return;
    if (e.relatedTarget && card.contains(e.relatedTarget)) return;
    stopPreview(card.querySelector("[data-preview-id]"));
  }, true);
}

setupAuth();
renderAll();
setupModeFilters();
setupScrollHeader();
setupHoverPreviews();
setupEvents();
