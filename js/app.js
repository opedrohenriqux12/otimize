/* ============================================
   OTIMIZE — Premium Wellbeing & Focus Logic
   ============================================ */

const STORAGE_KEY = 'otimize_app_state';

function cloneData(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/* ---------- Official Catalogs ---------- */
const MEC_OFFICIAL_CATALOG = [
  {
    id: 'mec-ti-01',
    provider: 'mec',
    title: 'Lógica de Programação e Algoritmos',
    category: 'ti',
    institution: 'IFRN — Instituto Federal do Rio Grande do Norte',
    hours: 40,
    badgeText: 'MEC',
    url: 'https://aprendamais.mec.gov.br/course/view.php?id=101',
    description: 'Princípios fundamentais da lógica de programação, variáveis, estruturas condicionais e laços de repetição.',
    modules: [
      { id: 'm1', title: 'Módulo 1: Introdução aos Algoritmos e Fluxogramas', completed: true, pts: 75 },
      { id: 'm2', title: 'Módulo 2: Variáveis, Tipos de Dados e Operadores', completed: true, pts: 75 },
      { id: 'm3', title: 'Módulo 3: Estruturas Condicionais (Se-Senão)', completed: true, pts: 75 },
      { id: 'm4', title: 'Módulo 4: Laços de Repetição e Avaliação MEC', completed: false, pts: 100 }
    ]
  },
  {
    id: 'mec-gestao-01',
    provider: 'mec',
    title: 'Fundamentos de Marketing Digital',
    category: 'gestao',
    institution: 'IFB — Instituto Federal de Brasília',
    hours: 30,
    badgeText: 'MEC',
    url: 'https://aprendamais.mec.gov.br/course/view.php?id=103',
    description: 'Estratégias de presença digital, criação de conteúdo e métricas de conversão para jovens e empreendedores.',
    modules: [
      { id: 'm1', title: 'Módulo 1: Conceitos de Marketing e Persona', completed: true, pts: 75 },
      { id: 'm2', title: 'Módulo 2: Criação de Conteúdo Estratégico', completed: true, pts: 75 },
      { id: 'm3', title: 'Módulo 3: Métricas e Funil de Conversão', completed: true, pts: 75 }
    ]
  },
  {
    id: 'mec-idiomas-01',
    provider: 'mec',
    title: 'Inglês Aplicado ao Mercado de Trabalho',
    category: 'idiomas',
    institution: 'IFSP — Instituto Federal de São Paulo',
    hours: 40,
    badgeText: 'MEC',
    url: 'https://aprendamais.mec.gov.br/course/view.php?id=108',
    description: 'Comunicação profissional, vocabulário corporativo, entrevistas técnicas e leitura de documentação.',
    modules: [
      { id: 'm1', title: 'Módulo 1: Apresentação Pessoal e Entrevistas', completed: true, pts: 75 },
      { id: 'm2', title: 'Módulo 2: Vocabulário Corporativo e E-mails', completed: true, pts: 75 },
      { id: 'm3', title: 'Módulo 3: Leitura Técnica e Reuniões', completed: false, pts: 150 },
      { id: 'm4', title: 'Módulo 4: Simulação de Pitch Profissional', completed: false, pts: 100 },
      { id: 'm5', title: 'Avaliação Final e Certificado MEC', completed: false, pts: 150 }
    ]
  },
  {
    id: 'mec-ti-02',
    provider: 'mec',
    title: 'HTML5 e CSS3: Desenvolvimento Web',
    category: 'ti',
    institution: 'IFSP — Instituto Federal de São Paulo',
    hours: 30,
    badgeText: 'MEC',
    url: 'https://aprendamais.mec.gov.br/course/view.php?id=102',
    description: 'Páginas web modernas, responsivas e acessíveis utilizando HTML5 semântico e folha de estilos CSS3.',
    modules: [
      { id: 'm1', title: 'Módulo 1: Estrutura HTML5 Semântica', completed: false, pts: 100 },
      { id: 'm2', title: 'Módulo 2: Estilização com CSS3 e Flexbox', completed: false, pts: 100 },
      { id: 'm3', title: 'Módulo 3: Layouts Responsivos e Media Queries', completed: false, pts: 100 },
      { id: 'm4', title: 'Projeto Prático e Certificação MEC', completed: false, pts: 150 }
    ]
  },
  {
    id: 'mec-saude-01',
    provider: 'mec',
    title: 'Ergonomia e Saúde Mental Digital',
    category: 'saude',
    institution: 'IFRS — Instituto Federal do Rio Grande do Sul',
    hours: 20,
    badgeText: 'MEC',
    url: 'https://aprendamais.mec.gov.br/course/view.php?id=114',
    description: 'Higiene digital, pausas ativas, prevenção de fadiga ocular e equilíbrio entre estudos e bem-estar.',
    modules: [
      { id: 'm1', title: 'Módulo 1: Neurociência da Atenção e Telas', completed: false, pts: 100 },
      { id: 'm2', title: 'Módulo 2: Ergonomia no Ambiente de Estudos', completed: false, pts: 100 },
      { id: 'm3', title: 'Módulo 3: Plano Prático de Pausas Ativas', completed: false, pts: 120 }
    ]
  },
  {
    id: 'alura-ti-01',
    provider: 'alura',
    title: 'Formação Python & Data Science',
    category: 'ti',
    institution: 'Alura — Escola de Tecnologia',
    hours: 60,
    badgeText: 'ALURA',
    url: 'https://www.alura.com.br/formacao-python',
    description: 'Domine a linguagem Python, tratamento de dados com Pandas/NumPy e visualização para tomada de decisão.',
    modules: [
      { id: 'm1', title: 'Módulo 1: Python para Data Science Essentials', completed: false, pts: 150 },
      { id: 'm2', title: 'Módulo 2: Análise de Dados com Pandas & Matplotlib', completed: false, pts: 150 },
      { id: 'm3', title: 'Módulo 3: Estatística Aplicada e Projetos Práticos', completed: false, pts: 300 }
    ]
  },
  {
    id: 'alura-ti-02',
    provider: 'alura',
    title: 'React com TypeScript & Front-End Moderno',
    category: 'ti',
    institution: 'Alura — Front-End Masters',
    hours: 50,
    badgeText: 'ALURA',
    url: 'https://www.alura.com.br/formacao-react',
    description: 'Construa aplicações web modernas com componentes reutilizáveis, gerenciamento de estado e tipagem forte.',
    modules: [
      { id: 'm1', title: 'Módulo 1: Fundamentos do React e Hooks', completed: false, pts: 150 },
      { id: 'm2', title: 'Módulo 2: TypeScript no Front-End Moderno', completed: false, pts: 150 },
      { id: 'm3', title: 'Módulo 3: Consumo de APIs REST e Testes', completed: false, pts: 200 }
    ]
  },
  {
    id: 'udemy-ti-01',
    provider: 'udemy',
    title: 'Desenvolvimento Web Completo (Full Stack)',
    category: 'ti',
    institution: 'Udemy — Tech Academy',
    hours: 80,
    badgeText: 'UDEMY',
    url: 'https://www.udemy.com/course/desenvolvimento-web-completo/',
    description: 'Aprenda HTML5, CSS3, JavaScript ES6+, Node.js, Express e banco de dados do zero ao profissional.',
    modules: [
      { id: 'm1', title: 'Módulo 1: HTML5, CSS3 e Layouts Responsivos', completed: false, pts: 200 },
      { id: 'm2', title: 'Módulo 2: JavaScript Moderno (ES6+) e DOM', completed: false, pts: 200 },
      { id: 'm3', title: 'Módulo 3: Node.js e Banco de Dados', completed: false, pts: 300 }
    ]
  },
  {
    id: 'udemy-gestao-01',
    provider: 'udemy',
    title: 'Gestão de Projetos Ágeis & Scrum Master',
    category: 'gestao',
    institution: 'Udemy — Agile Institute',
    hours: 25,
    badgeText: 'UDEMY',
    url: 'https://www.udemy.com/course/scrum-master/',
    description: 'Framework Scrum, papéis do Product Owner, planejamento de sprints, retrospectivas e Kanban.',
    modules: [
      { id: 'm1', title: 'Módulo 1: Manifesto Ágil e Fundamentos do Scrum', completed: false, pts: 100 },
      { id: 'm2', title: 'Módulo 2: Sprints, Retrospectivas e Kanban', completed: false, pts: 150 }
    ]
  },
  {
    id: 'coursera-ti-01',
    provider: 'coursera',
    title: 'Google Data Analytics Professional Certificate',
    category: 'ti',
    institution: 'Google / Coursera',
    hours: 100,
    badgeText: 'COURSERA',
    url: 'https://www.coursera.org/professional-certificates/google-data-analytics',
    description: 'Certificação profissional cobrindo análise de dados, SQL, R, planilhas avançadas e visualização.',
    modules: [
      { id: 'm1', title: 'Módulo 1: Fundamentos de Dados (Google)', completed: false, pts: 250 },
      { id: 'm2', title: 'Módulo 2: Limpeza e Organização com SQL', completed: false, pts: 250 },
      { id: 'm3', title: 'Módulo 3: Visualização e Projeto Final', completed: false, pts: 350 }
    ]
  },
  {
    id: 'coursera-ti-02',
    provider: 'coursera',
    title: 'Meta Front-End Developer Specialization',
    category: 'ti',
    institution: 'Meta / Coursera',
    hours: 90,
    badgeText: 'COURSERA',
    url: 'https://www.coursera.org/specializations/meta-front-end-developer',
    description: 'Especialização prática em HTML, CSS, JavaScript, React e princípios de UI/UX.',
    modules: [
      { id: 'm1', title: 'Módulo 1: Web Development Fundamentals', completed: false, pts: 250 },
      { id: 'm2', title: 'Módulo 2: React Basics e UI Components', completed: false, pts: 300 },
      { id: 'm3', title: 'Módulo 3: Capstone Project', completed: false, pts: 300 }
    ]
  }
];

const REWARDS_CATALOG = [
  {
    id: 'rew-ifood-uber',
    type: 'digital',
    categoryLabel: 'Voucher Digital',
    title: 'Gift Card iFood / Uber (R$ 30)',
    description: 'Desconto em entregas ou viagens para facilitar sua rotina de estudos e trabalho.',
    cost: 300,
    codePrefix: 'IFU'
  },
  {
    id: 'rew-spotify-steam',
    type: 'digital',
    categoryLabel: 'Assinatura & Games',
    title: 'Assinatura Spotify / Steam Voucher',
    description: 'Meses de música sem anúncios para estudar ou créditos na sua conta de jogos.',
    cost: 450,
    codePrefix: 'SPT'
  },
  {
    id: 'rew-sophia-tokens',
    type: 'digital',
    categoryLabel: 'IA & Produtividade',
    title: '10x Tokens IA Sophia PRO',
    description: 'Sessões avançadas de revisão de redação e cronogramas de estudo personalizados.',
    cost: 500,
    codePrefix: 'SPH'
  },
  {
    id: 'rew-udemy-coupon',
    type: 'digital',
    categoryLabel: 'Educação',
    title: 'Cupom 20% Desconto Udemy',
    description: 'Desconto exclusivo válido para qualquer curso de tecnologia, negócios ou idiomas.',
    cost: 800,
    codePrefix: 'UDM'
  },
  {
    id: 'rew-habitos-atomicos',
    type: 'physical',
    categoryLabel: 'Entrega Física',
    title: 'Livro Físico "Hábitos Atômicos"',
    description: 'Entrega física em casa do best-seller sobre construção de hábitos duradouros.',
    cost: 800,
    codePrefix: 'LIV'
  },
  {
    id: 'rew-garrafa-otimize',
    type: 'physical',
    categoryLabel: 'Entrega Física',
    title: 'Garrafa Térmica Otimize 750ml',
    description: 'Kit de hidratação exclusivo em aço inox com gravação a laser Otimize.',
    cost: 1200,
    codePrefix: 'OTM'
  },
  {
    id: 'rew-fone-anc',
    type: 'physical',
    categoryLabel: 'Entrega Física',
    title: 'Fone Bluetooth com Redução de Ruído',
    description: 'Equipamento de alta fidelidade para estudos e podcasts em imersão total.',
    cost: 2500,
    codePrefix: 'ANC'
  }
];

const PODCAST_EPISODES = [
  {
    id: 'ep-14',
    number: 'Otimize Cast #14',
    title: 'Foco no que Importa: Ergonomia & Saúde Mental',
    category: 'mental',
    categoryLabel: 'Saúde Mental',
    durationMins: 18,
    durationSec: 1080,
    rewardPts: 50,
    description: 'Como cuidar da postura, reduzir a fadiga digital e construir uma rotina sustentável de estudos e foco.'
  },
  {
    id: 'ep-09',
    number: 'Otimize Cast #09',
    title: 'Como Vencer a Procrastinação nos Estudos',
    category: 'produtividade',
    categoryLabel: 'Estudos & Produtividade',
    durationMins: 22,
    durationSec: 1320,
    rewardPts: 60,
    description: 'Técnicas práticas de micro-passos de 15 minutos para destravar tarefas difíceis sem sobrecarga mental.'
  },
  {
    id: 'ep-21',
    number: 'Otimize Cast #21',
    title: 'Do Zero ao Primeiro Emprego na Tech',
    category: 'tech',
    categoryLabel: 'Tecnologia & Carreira',
    durationMins: 25,
    durationSec: 1500,
    rewardPts: 70,
    description: 'Como montar portfólio com cursos gratuitos do MEC, estruturar projetos e se preparar para entrevistas.'
  },
  {
    id: 'ep-06',
    number: 'Otimize Cast #06',
    title: 'Ansiedade Digital: Como Desconectar Sem Culpa',
    category: 'mental',
    categoryLabel: 'Saúde Mental',
    durationMins: 16,
    durationSec: 960,
    rewardPts: 45,
    description: 'Estratégias para diminuir a rolagem automática e recuperar sua autonomia digital no dia a dia.'
  },
  {
    id: 'ep-18',
    number: 'Otimize Cast #18',
    title: 'Deep Work Beats: Imersão e Concentração',
    category: 'concentracao',
    categoryLabel: 'Concentração',
    durationMins: 30,
    durationSec: 1800,
    rewardPts: 50,
    description: 'Trilha sonora instrumental contínua projetada para sessões de foco profundo sem distrações.'
  }
];

function getDefaultScreenTimeState() {
  return {
    dailyLimitMinutes: 150,
    pickupsToday: 42,
    notificationsToday: 68,
    claimedDailyBonus: false,
    apps: [
      { id: 'app-instagram', name: 'Instagram', category: 'social', usedMinutes: 42, limitMinutes: 45, paused: false, pauseRewarded: false },
      { id: 'app-tiktok', name: 'TikTok', category: 'social', usedMinutes: 38, limitMinutes: 30, paused: false, pauseRewarded: false },
      { id: 'app-youtube', name: 'YouTube', category: 'entertainment', usedMinutes: 35, limitMinutes: 45, paused: false, pauseRewarded: false },
      { id: 'app-whatsapp', name: 'WhatsApp', category: 'communication', usedMinutes: 20, limitMinutes: 40, paused: false, pauseRewarded: false },
      { id: 'app-otimize', name: 'Otimize & MEC', category: 'study', usedMinutes: 45, limitMinutes: 120, paused: false, pauseRewarded: false },
      { id: 'app-x', name: 'X (Twitter)', category: 'social', usedMinutes: 15, limitMinutes: 30, paused: false, pauseRewarded: false }
    ],
    weeklyHistory: [
      { day: 'Seg', label: 'Segunda-feira', social: 95, entertainment: 55, communication: 25, study: 40 },
      { day: 'Ter', label: 'Terça-feira', social: 82, entertainment: 45, communication: 22, study: 50 },
      { day: 'Qua', label: 'Quarta-feira', social: 110, entertainment: 60, communication: 28, study: 35 },
      { day: 'Qui', label: 'Quinta-feira', social: 74, entertainment: 40, communication: 20, study: 60 },
      { day: 'Sex', label: 'Sexta-feira', social: 88, entertainment: 50, communication: 24, study: 45 },
      { day: 'Sáb', label: 'Sábado', social: 102, entertainment: 58, communication: 22, study: 30 }
    ]
  };
}

function getDefaultAppState() {
  return {
    displayName: 'Usuário',
    email: '',
    bio: '',
    avatar: '',
    points: 380,
    streakDays: 5,
    screenMinutesSavedToday: 105,
    studyMinutesToday: 45,
    podcastPtsToday: 0,
    hasSeenPlan: true,
    activeCourses: [
      cloneData(MEC_OFFICIAL_CATALOG[0]),
      cloneData(MEC_OFFICIAL_CATALOG[1]),
      cloneData(MEC_OFFICIAL_CATALOG[2])
    ],
    dailyTasks: [
      { id: 't1', text: 'Concluir Módulo 4: Laços de Repetição (Aprenda Mais MEC)', pts: 100, completed: false },
      { id: 't2', text: 'Validar módulo de Inglês Aplicado ao Mercado de Trabalho', pts: 150, completed: false },
      { id: 't3', text: 'Ouvir Otimize Cast #14: Ergonomia & Saúde Mental', pts: 50, completed: false },
      { id: 't4', text: 'Completar 1 bloco de 25 min de Foco Ativo sem redes sociais', pts: 25, completed: false }
    ],
    redeemedRewards: [],
    savedEpisodes: [],
    completedEpisodes: [],
    screenTime: getDefaultScreenTimeState(),
    userPlan: {
      mainGoal: 'Aumentar foco nos estudos e cursos MEC',
      studyArea: 'Tecnologia & Programação (TI)',
      screenGoal: '3h00m',
      studyGoal: '2h00m',
      limitedApps: ['Instagram', 'TikTok', 'YouTube Shorts']
    }
  };
}

let appState = getDefaultAppState();

/* ============================================
   THEME SWITCHER (DARK / LIGHT MODE)
   ============================================ */
function applyTheme(theme) {
  const targetTheme = theme === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', targetTheme);
  try {
    localStorage.setItem('otimize_theme', targetTheme);
  } catch (e) {}

  document.querySelectorAll('.btn-theme-toggle').forEach(btn => {
    const sunIcon = btn.querySelector('.theme-icon-sun');
    const moonIcon = btn.querySelector('.theme-icon-moon');
    if (sunIcon && moonIcon) {
      sunIcon.style.display = targetTheme === 'light' ? 'block' : 'none';
      moonIcon.style.display = targetTheme === 'light' ? 'none' : 'block';
    }
  });
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
  applyTheme(currentTheme === 'light' ? 'dark' : 'light');
}

function initThemeToggle() {
  let savedTheme = 'dark';
  try {
    savedTheme = localStorage.getItem('otimize_theme') || 'dark';
  } catch (e) {}
  applyTheme(savedTheme);

  document.querySelectorAll('.btn-theme-toggle').forEach(btn => {
    btn.addEventListener('click', toggleTheme);
  });
}

(function () {
  try {
    const savedTheme = localStorage.getItem('otimize_theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
  } catch (e) {}
})();

/* ============================================
   DOM READY BOOTSTRAP
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  loadAppState();
  initTabNavigation();
  initScreenTimeMonitor();
  initFocusTimer();
  initDailyTasksForm();
  initChat();
  initPodcastPlayer();
  initRewardsStore();
  initMecIntegration();
  initMyPlanForm();
  initUserPanel();
  initOnboardingModal();
  initCoursePlayerModal();
  initAvatarEditorModal();

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  }
});

/* ============================================
   STATE PERSISTENCE & LEVEL SYSTEM
   ============================================ */
function loadAppState() {
  const defaults = getDefaultAppState();
  const savedState = localStorage.getItem(STORAGE_KEY);
  if (savedState) {
    try {
      const parsed = JSON.parse(savedState);
      if (parsed && typeof parsed === 'object') {
        const { isLoggedIn, ...cleanParsed } = parsed;
        const defaultST = getDefaultScreenTimeState();
        const savedST = cleanParsed.screenTime && typeof cleanParsed.screenTime === 'object' ? cleanParsed.screenTime : {};
        appState = {
          ...defaults,
          ...cleanParsed,
          userPlan: {
            ...defaults.userPlan,
            ...(cleanParsed.userPlan || {})
          },
          activeCourses: Array.isArray(cleanParsed.activeCourses) && cleanParsed.activeCourses.length > 0
            ? cleanParsed.activeCourses
            : defaults.activeCourses,
          dailyTasks: Array.isArray(cleanParsed.dailyTasks) && cleanParsed.dailyTasks.length > 0
            ? cleanParsed.dailyTasks
            : defaults.dailyTasks,
          redeemedRewards: Array.isArray(cleanParsed.redeemedRewards) ? cleanParsed.redeemedRewards : [],
          savedEpisodes: Array.isArray(cleanParsed.savedEpisodes) ? cleanParsed.savedEpisodes : [],
          completedEpisodes: Array.isArray(cleanParsed.completedEpisodes) ? cleanParsed.completedEpisodes : [],
          screenTime: {
            ...defaultST,
            ...savedST,
            apps: Array.isArray(savedST.apps) && savedST.apps.length > 0 ? savedST.apps : defaultST.apps,
            weeklyHistory: Array.isArray(savedST.weeklyHistory) && savedST.weeklyHistory.length === 6 ? savedST.weeklyHistory : defaultST.weeklyHistory
          }
        };
      }
    } catch (e) {
      appState = defaults;
    }
  } else {
    appState = defaults;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  }

  initAppView();
  updatePointsUI();
  renderDailyTasks();
  updateScreenImpactWidget();
  renderScreenTimePage();
  renderMyActiveCourses();
  renderRewardsStore();
}

function saveAppState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  updatePointsUI();
}

function getLevelInfo(points) {
  const pts = Math.max(0, Number(points) || 0);
  if (pts < 1000) {
    return { level: 1, title: 'Iniciante do Foco', currentFloor: 0, nextTarget: 1000, progressPct: Math.min(100, Math.round((pts / 1000) * 100)) };
  }
  if (pts < 2500) {
    return { level: 2, title: 'Especialista do Foco', currentFloor: 1000, nextTarget: 2500, progressPct: Math.min(100, Math.round(((pts - 1000) / 1500) * 100)) };
  }
  if (pts < 5000) {
    return { level: 3, title: 'Praticante Consciente', currentFloor: 2500, nextTarget: 5000, progressPct: Math.min(100, Math.round(((pts - 2500) / 2500) * 100)) };
  }
  if (pts < 10000) {
    return { level: 4, title: 'Guardião do Foco', currentFloor: 5000, nextTarget: 10000, progressPct: Math.min(100, Math.round(((pts - 5000) / 5000) * 100)) };
  }
  return { level: 5, title: 'Mestre da Produtividade', currentFloor: 10000, nextTarget: 15000, progressPct: 100 };
}

function getInitials(name) {
  if (!name || !name.trim()) return 'US';
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return name.trim().slice(0, 2).toUpperCase();
}

function formatDurationMinutes(totalMins) {
  const mins = Math.max(0, Math.round(totalMins));
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (h > 0 && m > 0) return `${h}h ${m}m`;
  if (h > 0) return `${h}h00m`;
  return `${m}m`;
}

function initAppView() {
  const displayName = appState.displayName || 'Usuário';

  const userDisplayName = document.getElementById('user-display-name');
  if (userDisplayName) userDisplayName.textContent = displayName;

  const welcomeHeading = document.getElementById('welcome-heading');
  if (welcomeHeading) welcomeHeading.textContent = `Olá, ${displayName.split(' ')[0]}`;

  const avatarMarkup = appState.avatar
    ? `<img src="${appState.avatar}" alt="Avatar" style="width:100%;height:100%;object-fit:cover;border-radius:50%;">`
    : escapeHtml(getInitials(displayName));

  const userAvatarText = document.getElementById('user-avatar-text');
  if (userAvatarText) userAvatarText.innerHTML = avatarMarkup;

  const mobileAvatarBtn = document.getElementById('mobile-avatar-btn');
  if (mobileAvatarBtn) mobileAvatarBtn.innerHTML = avatarMarkup;

  const todayLabel = document.getElementById('today-date-label');
  if (todayLabel) {
    try {
      const formatted = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date()).toUpperCase().replace('.', '');
      todayLabel.textContent = formatted;
    } catch (e) {
      todayLabel.textContent = 'HOJE';
    }
  }

  populateUserPanel();
  populateMyPlanPage();
}

function updatePointsUI() {
  const pts = Number(appState.points) || 0;
  const pointsFormatted = pts.toLocaleString('pt-BR');
  const info = getLevelInfo(pts);
  appState.level = info.level;

  const heroPoints = document.getElementById('hero-points-count');
  if (heroPoints) heroPoints.textContent = pointsFormatted;

  const sidebarPill = document.getElementById('sidebar-points-pill');
  if (sidebarPill) sidebarPill.textContent = `${pointsFormatted} PTS`;

  const mobilePill = document.getElementById('mobile-points-pill');
  if (mobilePill) mobilePill.innerHTML = `<span>${pointsFormatted} PTS</span>`;

  const sidebarLevel = document.getElementById('sidebar-user-level');
  if (sidebarLevel) sidebarLevel.textContent = `Nível ${info.level} — ${info.title}`;

  const heroLevelName = document.getElementById('hero-level-name');
  if (heroLevelName) heroLevelName.textContent = `Nível ${info.level} — ${info.title}`;

  const heroProgressText = document.getElementById('hero-level-progress-text');
  if (heroProgressText) heroProgressText.textContent = `${pointsFormatted} / ${info.nextTarget.toLocaleString('pt-BR')} PTS`;

  const levelProgressBar = document.getElementById('level-progress-bar');
  if (levelProgressBar) levelProgressBar.style.width = `${info.progressPct}%`;

  const streakBadge = document.getElementById('dashboard-streak-badge');
  if (streakBadge) {
    const span = streakBadge.querySelector('span');
    if (span) span.textContent = `${appState.streakDays || 5} Dias no Foco`;
  }

  const statScreenSaved = document.getElementById('stat-screen-saved');
  if (statScreenSaved) statScreenSaved.textContent = formatDurationMinutes(appState.screenMinutesSavedToday || 0);

  const statScreenGoalMeta = document.getElementById('stat-screen-goal-meta');
  if (statScreenGoalMeta) {
    const svg = statScreenGoalMeta.querySelector('svg')?.outerHTML || '';
    statScreenGoalMeta.innerHTML = `${svg} Meta diária: ${escapeHtml(appState.userPlan?.screenGoal || '3h00m')}`;
  }

  const activeCoursesCount = document.getElementById('stat-active-courses-count');
  if (activeCoursesCount) {
    const count = appState.activeCourses ? appState.activeCourses.length : 0;
    activeCoursesCount.textContent = `${count} ${count === 1 ? 'curso' : 'cursos'}`;
  }

  const statStudyTime = document.getElementById('stat-study-time');
  if (statStudyTime) statStudyTime.textContent = formatDurationMinutes(appState.studyMinutesToday || 0);

  const statStudyGoalMeta = document.getElementById('stat-study-goal-meta');
  if (statStudyGoalMeta) {
    const svg = statStudyGoalMeta.querySelector('svg')?.outerHTML || '';
    statStudyGoalMeta.innerHTML = `${svg} Meta diária: ${escapeHtml(appState.userPlan?.studyGoal || '2h00m')}`;
  }

  const rewardsPointsDisplay = document.getElementById('rewards-points-display');
  if (rewardsPointsDisplay) rewardsPointsDisplay.textContent = `${pointsFormatted} Pontos`;

  const rewardsLevelBadge = document.getElementById('rewards-level-badge');
  if (rewardsLevelBadge) {
    const span = rewardsLevelBadge.querySelector('span');
    if (span) span.textContent = `Nível ${info.level} — ${info.title}`;
  }

  const rewardsCount = document.getElementById('rewards-redeemed-count');
  if (rewardsCount) {
    const totalRedeemed = appState.redeemedRewards ? appState.redeemedRewards.length : 0;
    rewardsCount.textContent = `${totalRedeemed} ${totalRedeemed === 1 ? 'resgate' : 'resgates'}`;
  }
}

/* ============================================
   TAB NAVIGATION SYSTEM
   ============================================ */
function initTabNavigation() {
  document.querySelectorAll('[data-page]').forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const pageId = trigger.getAttribute('data-page');
      switchPage(pageId);
    });
  });

  const sophiaShortcut = document.getElementById('sophia-shortcut');
  if (sophiaShortcut) {
    sophiaShortcut.addEventListener('click', () => switchPage('sophia'));
    sophiaShortcut.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        switchPage('sophia');
      }
    });
  }

  document.querySelectorAll('[data-open-rewards]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      switchPage('rewards');
    });
  });
}

function switchPage(targetPageId) {
  if (!targetPageId) return;

  document.querySelectorAll('[data-page]').forEach(el => {
    el.classList.toggle('active', el.getAttribute('data-page') === targetPageId);
  });

  document.querySelectorAll('.page').forEach(page => {
    page.classList.remove('active');
  });

  const targetPage = document.getElementById(`page-${targetPageId}`);
  if (targetPage) targetPage.classList.add('active');

  if (targetPageId === 'screen-time') renderScreenTimePage();
  if (targetPageId === 'user-panel') populateUserPanel();
  if (targetPageId === 'my-plan') populateMyPlanPage();
  if (targetPageId === 'rewards') renderRewardsStore();

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ============================================
   LIVE FOCUS TIMER (Cena 01 + Cena 05)
   ============================================ */
const focusTimerState = {
  totalSeconds: 25 * 60,
  remainingSeconds: 25 * 60,
  isRunning: false,
  intervalId: null,
  circumference: 2 * Math.PI * 54
};

function calcFocusReward(minutes) {
  return Math.max(10, Math.round((minutes / 15) * 10));
}

function updateFocusTimerUI() {
  const timeEl = document.getElementById('focus-time-display');
  const rewardEl = document.getElementById('focus-reward-preview');
  const ringEl = document.getElementById('focus-ring-progress');
  const badgeEl = document.getElementById('focus-status-badge');
  const toggleBtn = document.getElementById('btn-focus-toggle');

  const mins = Math.floor(focusTimerState.remainingSeconds / 60);
  const secs = focusTimerState.remainingSeconds % 60;
  const hrs = Math.floor(mins / 60);
  const remMins = mins % 60;

  if (timeEl) {
    timeEl.textContent = hrs > 0
      ? `${String(hrs).padStart(2, '0')}:${String(remMins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
      : `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  const presetMinutes = Math.round(focusTimerState.totalSeconds / 60);
  if (rewardEl) {
    rewardEl.textContent = `+${calcFocusReward(presetMinutes)} PTS ao concluir`;
  }

  if (ringEl) {
    const ratio = focusTimerState.totalSeconds > 0
      ? focusTimerState.remainingSeconds / focusTimerState.totalSeconds
      : 1;
    const offset = focusTimerState.circumference * (1 - ratio);
    ringEl.style.strokeDasharray = `${focusTimerState.circumference.toFixed(3)}`;
    ringEl.style.strokeDashoffset = `${offset.toFixed(3)}`;
  }

  if (badgeEl) {
    badgeEl.classList.toggle('running', focusTimerState.isRunning);
    if (focusTimerState.isRunning) {
      badgeEl.textContent = 'Foco Ativo';
    } else if (focusTimerState.remainingSeconds < focusTimerState.totalSeconds) {
      badgeEl.textContent = 'Pausado';
    } else {
      badgeEl.textContent = 'Pronto';
    }
  }

  if (toggleBtn) {
    toggleBtn.textContent = focusTimerState.isRunning ? 'Pausar' : 'Iniciar Foco';
  }
}

function completeFocusBlock() {
  clearInterval(focusTimerState.intervalId);
  focusTimerState.isRunning = false;

  const blockMinutes = Math.round(focusTimerState.totalSeconds / 60);
  const reward = calcFocusReward(blockMinutes);

  appState.points += reward;
  appState.screenMinutesSavedToday = (appState.screenMinutesSavedToday || 0) + blockMinutes;
  appState.studyMinutesToday = (appState.studyMinutesToday || 0) + blockMinutes;
  syncStudyAppMinutes();
  saveAppState();
  renderScreenTimePage();
  renderRewardsStore();

  focusTimerState.remainingSeconds = focusTimerState.totalSeconds;
  updateFocusTimerUI();
  showToastNotification(`Sessão de ${blockMinutes} min concluída! +${reward} PTS adicionados.`);
}

function initFocusTimer() {
  const toggleBtn = document.getElementById('btn-focus-toggle');
  const resetBtn = document.getElementById('btn-focus-reset');
  const completeBtn = document.getElementById('btn-focus-complete');
  const presetBtns = document.querySelectorAll('[data-focus-mins]');

  presetBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const mins = parseInt(btn.getAttribute('data-focus-mins'), 10) || 25;
      clearInterval(focusTimerState.intervalId);
      focusTimerState.isRunning = false;
      focusTimerState.totalSeconds = mins * 60;
      focusTimerState.remainingSeconds = mins * 60;

      presetBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      updateFocusTimerUI();
    });
  });

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      if (focusTimerState.isRunning) {
        clearInterval(focusTimerState.intervalId);
        focusTimerState.isRunning = false;
        updateFocusTimerUI();
      } else {
        focusTimerState.isRunning = true;
        updateFocusTimerUI();
        focusTimerState.intervalId = setInterval(() => {
          if (focusTimerState.remainingSeconds > 0) {
            focusTimerState.remainingSeconds -= 1;
            updateFocusTimerUI();
          }
          if (focusTimerState.remainingSeconds <= 0) {
            completeFocusBlock();
          }
        }, 1000);
      }
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      clearInterval(focusTimerState.intervalId);
      focusTimerState.isRunning = false;
      focusTimerState.remainingSeconds = focusTimerState.totalSeconds;
      updateFocusTimerUI();
    });
  }

  if (completeBtn) {
    completeBtn.addEventListener('click', () => {
      completeFocusBlock();
    });
  }

  updateFocusTimerUI();
}

/* ============================================
   DAILY CONSCIOUS SCHEDULE & SCREEN IMPACT
   ============================================ */
function renderDailyTasks() {
  const listEl = document.getElementById('daily-tasks-list');
  if (!listEl) return;

  const tasks = appState.dailyTasks || [];
  listEl.innerHTML = '';

  tasks.forEach(task => {
    const item = document.createElement('div');
    item.className = `activity-item${task.completed ? ' completed' : ''}`;
    item.innerHTML = `
      <div class="task-checkbox" aria-hidden="true">
        ${task.completed ? '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>' : ''}
      </div>
      <span class="activity-text">${escapeHtml(task.text)}</span>
      <span class="activity-pts">${task.completed ? 'Concluído' : `+${task.pts} PTS`}</span>
    `;

    item.addEventListener('click', () => {
      if (!task.completed) {
        task.completed = true;
        appState.points += Number(task.pts) || 25;
        saveAppState();
        renderDailyTasks();
        renderRewardsStore();
        showToastNotification(`Atividade concluída! +${task.pts} PTS creditados.`);
      }
    });

    listEl.appendChild(item);
  });
}

function initDailyTasksForm() {
  const form = document.getElementById('form-add-daily-task');
  const input = document.getElementById('new-task-input');
  if (!form || !input) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;

    appState.dailyTasks = appState.dailyTasks || [];
    appState.dailyTasks.unshift({
      id: 'task-' + Date.now(),
      text,
      pts: 25,
      completed: false
    });
    input.value = '';
    saveAppState();
    renderDailyTasks();
    showToastNotification('Novo micro-passo adicionado ao Cronograma de Hoje.');
  });
}

function parseGoalHours(goalStr) {
  const match = String(goalStr || '3h00m').match(/(\d+)h/);
  return match ? parseInt(match[1], 10) : 3;
}

function updateScreenImpactWidget() {
  const screenGoal = appState.userPlan?.screenGoal || '3h00m';
  const hoursPerDay = parseGoalHours(screenGoal);
  const annualHours = hoursPerDay * 365;
  const fullDays = Math.round(annualHours / 24);
  const pctWidth = Math.min(100, Math.round((hoursPerDay / 5) * 100));

  const labelEl = document.getElementById('impact-user-goal-label');
  if (labelEl) labelEl.textContent = `${screenGoal} / dia`;

  const barEl = document.getElementById('impact-user-bar');
  if (barEl) barEl.style.width = `${pctWidth}%`;

  const summaryEl = document.getElementById('impact-reclaimed-summary');
  if (summaryEl) {
    summaryEl.innerHTML = `Com sua meta de <strong>${escapeHtml(screenGoal)}/dia</strong>, você recupera cerca de <strong>${annualHours.toLocaleString('pt-BR')} horas por ano</strong> (aprox. <strong>${fullDays} dias completos</strong> para estudos e conquistas reais).`;
  }
}

/* ============================================
   MY PLAN PAGE & ONBOARDING MODAL
   ============================================ */
function populateMyPlanPage() {
  const plan = appState.userPlan || {};

  const displayGoal = document.getElementById('plan-display-goal');
  if (displayGoal) displayGoal.textContent = plan.mainGoal || 'Aumentar foco nos estudos e cursos MEC';

  const displayArea = document.getElementById('plan-display-area');
  if (displayArea) displayArea.textContent = plan.studyArea || 'Tecnologia & Programação (TI)';

  const displayScreenGoal = document.getElementById('plan-display-screen-goal');
  if (displayScreenGoal) displayScreenGoal.textContent = `${(plan.screenGoal || '3h00m').replace('h', ' Horas ').replace('m', ' min')} / dia`;

  const displayStudyGoal = document.getElementById('plan-display-study-goal');
  if (displayStudyGoal) displayStudyGoal.textContent = `${(plan.studyGoal || '2h00m').replace('h', ' Horas ').replace('m', ' min')} / dia`;

  const displayApps = document.getElementById('plan-display-apps');
  if (displayApps) {
    displayApps.innerHTML = '';
    const apps = Array.isArray(plan.limitedApps) && plan.limitedApps.length > 0
      ? plan.limitedApps
      : ['Nenhum app limitado'];
    apps.forEach(app => {
      const badge = document.createElement('span');
      badge.className = 'app-limit-badge';
      badge.textContent = app;
      displayApps.appendChild(badge);
    });
  }

  const updateGoal = document.getElementById('update-plan-main-goal');
  if (updateGoal && plan.mainGoal) updateGoal.value = plan.mainGoal;

  const updateArea = document.getElementById('update-plan-study-area');
  if (updateArea && plan.studyArea) updateArea.value = plan.studyArea;

  const updateScreen = document.getElementById('update-plan-screen-goal');
  if (updateScreen && plan.screenGoal) updateScreen.value = plan.screenGoal;

  const updateStudy = document.getElementById('update-plan-study-goal');
  if (updateStudy && plan.studyGoal) updateStudy.value = plan.studyGoal;

  const limited = plan.limitedApps || [];
  const checkMap = [
    ['plan-limit-instagram', 'Instagram'],
    ['plan-limit-tiktok', 'TikTok'],
    ['plan-limit-youtube', 'YouTube Shorts'],
    ['plan-limit-twitter', 'X (Twitter)']
  ];
  checkMap.forEach(([id, label]) => {
    const el = document.getElementById(id);
    if (el) el.checked = limited.includes(label);
  });
}

function initMyPlanForm() {
  const formUpdatePlan = document.getElementById('form-update-my-plan');
  if (!formUpdatePlan) return;

  formUpdatePlan.addEventListener('submit', (e) => {
    e.preventDefault();

    const apps = [];
    if (document.getElementById('plan-limit-instagram')?.checked) apps.push('Instagram');
    if (document.getElementById('plan-limit-tiktok')?.checked) apps.push('TikTok');
    if (document.getElementById('plan-limit-youtube')?.checked) apps.push('YouTube Shorts');
    if (document.getElementById('plan-limit-twitter')?.checked) apps.push('X (Twitter)');

    appState.userPlan = {
      ...appState.userPlan,
      mainGoal: document.getElementById('update-plan-main-goal').value,
      studyArea: document.getElementById('update-plan-study-area').value,
      screenGoal: document.getElementById('update-plan-screen-goal').value,
      studyGoal: document.getElementById('update-plan-study-goal').value,
      limitedApps: apps.length > 0 ? apps : ['Nenhum app limitado']
    };

    saveAppState();
    populateMyPlanPage();
    populateUserPanel();
    updateScreenImpactWidget();
    showToastNotification('Plano personalizado atualizado com sucesso.');
  });
}

function initOnboardingModal() {
  const modal = document.getElementById('onboarding-plan-modal');
  const closeBtn = document.getElementById('onboarding-close');
  const skipBtn = document.getElementById('btn-onboarding-skip');
  const openBtn = document.getElementById('btn-open-onboarding');
  const form = document.getElementById('form-onboarding-goals');

  const closeModal = () => {
    if (modal) {
      modal.classList.remove('visible');
      document.body.style.overflow = '';
    }
  };

  if (openBtn && modal) {
    openBtn.addEventListener('click', () => {
      modal.classList.add('visible');
      document.body.style.overflow = 'hidden';
    });
  }

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (skipBtn) skipBtn.addEventListener('click', closeModal);

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const apps = [];
      if (document.getElementById('limit-instagram')?.checked) apps.push('Instagram');
      if (document.getElementById('limit-tiktok')?.checked) apps.push('TikTok');
      if (document.getElementById('limit-youtube')?.checked) apps.push('YouTube Shorts');
      if (document.getElementById('limit-twitter')?.checked) apps.push('X (Twitter)');

      appState.hasSeenPlan = true;
      appState.userPlan = {
        mainGoal: document.getElementById('onboard-main-goal')?.value || 'Aumentar foco nos estudos e cursos MEC',
        studyArea: document.getElementById('onboard-study-area')?.value || 'Tecnologia & Programação (TI)',
        screenGoal: document.getElementById('onboard-goal-screen')?.value || '3h00m',
        studyGoal: document.getElementById('onboard-goal-study')?.value || '2h00m',
        limitedApps: apps.length > 0 ? apps : ['Nenhum app limitado']
      };

      saveAppState();
      populateMyPlanPage();
      populateUserPanel();
      updateScreenImpactWidget();
      closeModal();
      showToastNotification('Plano personalizado salvo no seu perfil.');
    });
  }
}

/* ============================================
   STUDIES & MULTI-PLATFORM HUB (Cena 08)
   ============================================ */
let activeStudiesFilter = 'all';
let activeProviderFilter = 'all';

function renderStudiesStats() {
  const hoursEl = document.getElementById('stat-studies-hours');
  const coursesEl = document.getElementById('stat-studies-courses');
  const certsEl = document.getElementById('stat-studies-certs');
  const ptsEl = document.getElementById('stat-studies-pts');

  const activeCourses = appState.activeCourses || [];
  const totalHours = activeCourses.reduce((sum, c) => sum + (Number(c.hours) || 0), 0);
  const totalCourses = activeCourses.length;
  const completedCerts = activeCourses.filter(c => {
    const totalMods = c.modules ? c.modules.length : 0;
    const compMods = c.modules ? c.modules.filter(m => m.completed).length : 0;
    return totalMods > 0 && compMods === totalMods;
  }).length;

  let studyPts = 0;
  activeCourses.forEach(c => {
    studyPts += 100;
    if (c.modules) {
      c.modules.forEach(m => {
        if (m.completed) studyPts += (Number(m.pts) || 100);
      });
    }
  });

  if (hoursEl) hoursEl.textContent = `${totalHours}h`;
  if (coursesEl) coursesEl.textContent = `${totalCourses}`;
  if (certsEl) certsEl.textContent = `${completedCerts}`;
  if (ptsEl) ptsEl.textContent = `${studyPts} PTS`;
}

function renderMyActiveCourses() {
  renderStudiesStats();

  const grid = document.getElementById('my-active-courses-grid');
  if (!grid) return;
  grid.innerHTML = '';

  const filteredCourses = (appState.activeCourses || []).filter(c => {
    if (activeStudiesFilter === 'all') return true;
    return (c.provider || 'mec') === activeStudiesFilter;
  });

  if (filteredCourses.length === 0) {
    grid.innerHTML = `
      <div class="glass-card" style="grid-column:1/-1; text-align:center; padding:32px 20px;">
        <h3 class="mb-2">Nenhum curso encontrado neste filtro</h3>
        <p class="text-sm text-secondary mb-4">Explore o catálogo integrado ou sincronize um certificado de Aprenda Mais MEC, Alura, Udemy ou Coursera.</p>
        <button type="button" class="btn btn-primary btn-sm" id="btn-empty-mec-open">Explorar Hub Multi-Plataforma</button>
      </div>
    `;
    document.getElementById('btn-empty-mec-open')?.addEventListener('click', () => switchPage('import-mec'));
    return;
  }

  filteredCourses.forEach(course => {
    const modules = course.modules || [];
    const completedCount = modules.filter(m => m.completed).length;
    const totalCount = modules.length || 1;
    const pct = Math.round((completedCount / totalCount) * 100);
    const nextModule = modules.find(m => !m.completed);

    const badgeClass = course.provider || 'mec';
    const badgeLabel = course.badgeText || badgeClass.toUpperCase();

    const card = document.createElement('div');
    card.className = 'course-card';
    card.innerHTML = `
      <div class="course-card-head">
        <span class="course-badge ${escapeHtml(badgeClass)}">${escapeHtml(badgeLabel)}</span>
        <span class="course-status-tag">${pct === 100 ? 'Concluído (100%)' : `${pct}% Progresso`}</span>
      </div>
      <div class="course-body">
        <h4>${escapeHtml(course.title)}</h4>
        <div class="course-meta">
          <span>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            ${Number(course.hours) || 30}h
          </span>
          <span>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
            ${escapeHtml((course.institution || 'MEC').split('—')[0].trim())}
          </span>
        </div>

        <div class="progress-track">
          <div class="progress-fill green" style="width:${pct}%;"></div>
        </div>

        <div class="course-actions-row">
          <button type="button" class="btn btn-glass btn-sm" data-open-course style="flex:1;">Ver Módulos</button>
          ${nextModule
            ? `<button type="button" class="btn btn-primary btn-sm" data-quick-validate style="flex:1;">Validar (+${nextModule.pts} PTS)</button>`
            : `<button type="button" class="btn btn-teal btn-sm" disabled style="flex:1;">Validado</button>`
          }
        </div>
      </div>
    `;

    card.querySelector('[data-open-course]')?.addEventListener('click', () => openCoursePlayer(course.id));
    card.querySelector('[data-quick-validate]')?.addEventListener('click', () => {
      if (nextModule && !nextModule.completed) {
        nextModule.completed = true;
        appState.points += Number(nextModule.pts) || 100;
        appState.studyMinutesToday = (appState.studyMinutesToday || 0) + 20;
        syncStudyAppMinutes();
        saveAppState();
        renderScreenTimePage();
        renderMyActiveCourses();
        renderRewardsStore();
        showToastNotification(`Aprendizado validado em "${course.title}" (+${nextModule.pts} PTS).`);
      }
    });

    grid.appendChild(card);
  });
}

function enrollCourse(course) {
  if (appState.activeCourses.some(c => c.id === course.id)) return;
  appState.activeCourses.push(cloneData(course));
  appState.points += 100;
  saveAppState();
  renderMyActiveCourses();
  renderRewardsStore();
  showToastNotification(`Curso "${course.title}" (${course.badgeText}) sincronizado (+100 PTS).`);
}

function getProviderDetails(provider, url) {
  const lowerUrl = url.toLowerCase();
  if (provider === 'alura' || lowerUrl.includes('alura')) {
    return {
      title: extractCourseTitle(url, 'Formação em Tecnologia & Programação (Alura)'),
      institution: 'Alura — Escola de Tecnologia',
      hours: 40,
      badgeText: 'ALURA',
      description: 'Curso validado via link ou código oficial da plataforma Alura.'
    };
  }
  if (provider === 'udemy' || lowerUrl.includes('udemy')) {
    return {
      title: extractCourseTitle(url, 'Curso Especializado (Udemy)'),
      institution: 'Udemy — Tech Academy',
      hours: 35,
      badgeText: 'UDEMY',
      description: 'Certificado validado com sucesso via código oficial Udemy.'
    };
  }
  if (provider === 'coursera' || lowerUrl.includes('coursera')) {
    return {
      title: extractCourseTitle(url, 'Certificação Profissional (Coursera)'),
      institution: 'Coursera (Google / Meta / IBM)',
      hours: 50,
      badgeText: 'COURSERA',
      description: 'Certificado oficial verificado via plataforma Coursera.'
    };
  }
  return {
    title: extractCourseTitle(url, 'Curso Autoinstrucional Aprenda Mais MEC'),
    institution: 'Aprenda Mais MEC — Ministério da Educação',
    hours: 30,
    badgeText: 'MEC',
    description: 'Curso validado via plataforma oficial Aprenda Mais MEC.'
  };
}

function extractCourseTitle(url, fallback) {
  const lower = url.toLowerCase();
  if (lower.includes('python')) return 'Formação Avançada em Python';
  if (lower.includes('react')) return 'React com TypeScript & Front-End';
  if (lower.includes('data')) return 'Data Science & Análise de Dados';
  if (lower.includes('ux') || lower.includes('design')) return 'UX/UI Design & Experiência do Usuário';
  if (lower.includes('gestao') || lower.includes('scrum')) return 'Gestão de Projetos Ágeis & Scrum';
  if (lower.includes('ingles') || lower.includes('english')) return 'Inglês Aplicado ao Mercado';
  return fallback;
}

function handleCertificateValidation(provider, urlInput) {
  const providerInfo = getProviderDetails(provider, urlInput);
  const newCourse = {
    id: 'imported-' + Date.now(),
    provider,
    title: providerInfo.title,
    category: 'ti',
    institution: providerInfo.institution,
    hours: providerInfo.hours,
    badgeText: providerInfo.badgeText,
    url: urlInput,
    description: providerInfo.description,
    modules: [
      { id: 'm1', title: 'Módulo 1: Validação de Matrícula / Certificado', completed: true, pts: 100 },
      { id: 'm2', title: 'Módulo 2: Conteúdo Principal do Curso', completed: false, pts: 100 },
      { id: 'm3', title: 'Módulo 3: Atividades Práticas de Fixação', completed: false, pts: 100 },
      { id: 'm4', title: 'Avaliação Final & Emissão de Certificado', completed: false, pts: 150 }
    ]
  };

  appState.activeCourses.unshift(newCourse);
  appState.points += 150;
  saveAppState();
  renderMyActiveCourses();
  renderRewardsStore();
  showToastNotification(`Certificado ${providerInfo.badgeText} validado com sucesso (+150 PTS).`);
}

function initMecIntegration() {
  const catalogTab = document.getElementById('tab-mec-catalog');
  const linkTab = document.getElementById('tab-mec-link');
  const contentCatalog = document.getElementById('content-mec-catalog');
  const contentLink = document.getElementById('content-mec-link');

  if (catalogTab && linkTab && contentCatalog && contentLink) {
    catalogTab.addEventListener('click', () => {
      catalogTab.classList.add('active');
      linkTab.classList.remove('active');
      contentCatalog.style.display = 'block';
      contentLink.style.display = 'none';
    });

    linkTab.addEventListener('click', () => {
      linkTab.classList.add('active');
      catalogTab.classList.remove('active');
      contentLink.style.display = 'block';
      contentCatalog.style.display = 'none';
    });
  }

  document.querySelectorAll('[data-studies-filter]').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('[data-studies-filter]').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      activeStudiesFilter = tab.getAttribute('data-studies-filter');
      renderMyActiveCourses();
    });
  });

  const searchInput = document.getElementById('mec-search-input');
  const catFilter = document.getElementById('mec-category-filter');

  function renderHubCatalog() {
    const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
    const selectedCat = catFilter ? catFilter.value : 'all';

    const filtered = MEC_OFFICIAL_CATALOG.filter(item => {
      const matchesQuery = !query || item.title.toLowerCase().includes(query) || item.institution.toLowerCase().includes(query) || item.description.toLowerCase().includes(query);
      const matchesCat = selectedCat === 'all' || item.category === selectedCat;
      const matchesProvider = activeProviderFilter === 'all' || item.provider === activeProviderFilter;
      return matchesQuery && matchesCat && matchesProvider;
    });

    renderCatalogCards(document.getElementById('mec-catalog-list'), filtered, () => {
      renderHubCatalog();
      renderInlineCatalog();
    });
  }

  const inlineSearch = document.getElementById('inline-catalog-search');
  const inlineCategory = document.getElementById('inline-catalog-category');

  function renderInlineCatalog() {
    const query = inlineSearch ? inlineSearch.value.toLowerCase().trim() : '';
    const selectedCat = inlineCategory ? inlineCategory.value : 'all';

    const filtered = MEC_OFFICIAL_CATALOG.filter(item => {
      const matchesQuery = !query || item.title.toLowerCase().includes(query) || item.institution.toLowerCase().includes(query) || item.description.toLowerCase().includes(query);
      const matchesCat = selectedCat === 'all' || item.category === selectedCat;
      return matchesQuery && matchesCat;
    });

    renderCatalogCards(document.getElementById('inline-catalog-grid'), filtered, () => {
      renderInlineCatalog();
      renderHubCatalog();
    });
  }

  document.querySelectorAll('[data-provider-filter]').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('[data-provider-filter]').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      activeProviderFilter = chip.getAttribute('data-provider-filter');
      renderHubCatalog();
    });
  });

  if (searchInput) searchInput.addEventListener('input', renderHubCatalog);
  if (catFilter) catFilter.addEventListener('change', renderHubCatalog);
  if (inlineSearch) inlineSearch.addEventListener('input', renderInlineCatalog);
  if (inlineCategory) inlineCategory.addEventListener('change', renderInlineCatalog);

  renderHubCatalog();
  renderInlineCatalog();

  const quickForm = document.getElementById('form-quick-cert-val');
  if (quickForm) {
    quickForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const urlEl = document.getElementById('quick-cert-url');
      const providerEl = document.getElementById('quick-cert-provider');
      const urlVal = urlEl?.value.trim();
      if (!urlVal) return;

      handleCertificateValidation(providerEl?.value || 'mec', urlVal);
      if (urlEl) urlEl.value = '';
    });
  }

  const importForm = document.getElementById('form-import-mec-link');
  if (importForm) {
    importForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const urlEl = document.getElementById('mec-import-url');
      const providerEl = document.getElementById('mec-import-provider');
      const urlVal = urlEl?.value.trim();
      if (!urlVal) return;

      handleCertificateValidation(providerEl?.value || 'mec', urlVal);
      if (urlEl) urlEl.value = '';
      switchPage('studies');
    });
  }

  const refreshBtn = document.getElementById('btn-refresh-mec-courses');
  if (refreshBtn) {
    refreshBtn.addEventListener('click', () => {
      refreshBtn.textContent = 'Sincronizando provedores...';
      setTimeout(() => {
        renderMyActiveCourses();
        refreshBtn.textContent = 'Sincronizado com MEC, Alura, Udemy e Coursera';
        setTimeout(() => {
          refreshBtn.textContent = 'Atualizar Sincronização';
        }, 2200);
      }, 650);
    });
  }
}

function renderCatalogCards(container, items, onEnrollCallback) {
  if (!container) return;
  container.innerHTML = '';

  if (items.length === 0) {
    container.innerHTML = `<p class="text-sm text-tertiary" style="grid-column:1/-1; text-align:center; padding:20px;">Nenhum curso encontrado para os filtros selecionados.</p>`;
    return;
  }

  items.forEach(course => {
    const isEnrolled = (appState.activeCourses || []).some(c => c.id === course.id);
    const badgeClass = course.provider || 'mec';
    const badgeLabel = course.badgeText || badgeClass.toUpperCase();

    const card = document.createElement('div');
    card.className = 'mec-item-card';
    card.innerHTML = `
      <div>
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px; margin-bottom:6px;">
          <h4 class="mec-item-title">${escapeHtml(course.title)}</h4>
          <span class="course-badge ${escapeHtml(badgeClass)}">${escapeHtml(badgeLabel)}</span>
        </div>
        <div class="mec-item-meta mb-2">
          <span>${escapeHtml(course.institution)}</span>
          <span>${Number(course.hours) || 30}h</span>
        </div>
        <p class="text-xs text-secondary" style="line-height:1.45;">${escapeHtml(course.description)}</p>
      </div>
      <button type="button" class="btn ${isEnrolled ? 'btn-glass' : 'btn-primary'} btn-sm" style="width:100%;" ${isEnrolled ? 'disabled' : ''}>
        ${isEnrolled ? 'Já Matriculado' : 'Matricular-se (+100 PTS)'}
      </button>
    `;

    if (!isEnrolled) {
      card.querySelector('button')?.addEventListener('click', () => {
        enrollCourse(course);
        onEnrollCallback();
      });
    }

    container.appendChild(card);
  });
}

/* ---------- Course Player Modal ---------- */
function initCoursePlayerModal() {
  const modal = document.getElementById('course-player-modal');
  const closeBtn = document.getElementById('course-player-close');
  const close = () => {
    if (modal) {
      modal.classList.remove('visible');
      document.body.style.overflow = '';
    }
  };
  if (closeBtn) closeBtn.addEventListener('click', close);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) close();
    });
  }
}

function openCoursePlayer(courseId) {
  const course = (appState.activeCourses || []).find(c => c.id === courseId);
  if (!course) return;

  const modal = document.getElementById('course-player-modal');
  const titleEl = document.getElementById('player-course-title');
  const instEl = document.getElementById('player-course-inst');
  const hoursEl = document.getElementById('player-course-hours');
  const linkEl = document.getElementById('player-course-external-link');
  const pctEl = document.getElementById('player-course-pct');
  const fillEl = document.getElementById('player-course-progress-fill');
  const modulesList = document.getElementById('player-modules-list');

  if (titleEl) titleEl.textContent = course.title;
  if (instEl) {
    instEl.className = `course-badge ${course.provider || 'mec'}`;
    instEl.textContent = (course.institution || 'MEC').split('—')[0].trim();
  }
  if (hoursEl) hoursEl.textContent = `${course.hours} Horas Certificadas`;
  if (linkEl) {
    const safeHref = /^https?:\/\//i.test(course.url || '') ? course.url : 'https://aprendamais.mec.gov.br/';
    linkEl.setAttribute('href', safeHref);
  }

  function updatePlayerProgressUI() {
    const total = course.modules?.length || 1;
    const completedCount = (course.modules || []).filter(m => m.completed).length;
    const pct = Math.round((completedCount / total) * 100);
    if (pctEl) pctEl.textContent = `${pct}%`;
    if (fillEl) fillEl.style.width = `${pct}%`;
  }

  if (modulesList) {
    modulesList.innerHTML = '';
    (course.modules || []).forEach(m => {
      const item = document.createElement('div');
      item.className = `activity-item${m.completed ? ' completed' : ''}`;
      item.innerHTML = `
        <div class="task-checkbox" aria-hidden="true">
          ${m.completed ? '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>' : ''}
        </div>
        <span class="activity-text">${escapeHtml(m.title)}</span>
        <span class="activity-pts">${m.completed ? 'Validado' : `+${m.pts} PTS`}</span>
      `;

      item.addEventListener('click', () => {
        if (!m.completed) {
          m.completed = true;
          appState.points += Number(m.pts) || 100;
          appState.studyMinutesToday = (appState.studyMinutesToday || 0) + 20;
          syncStudyAppMinutes();
          saveAppState();
          renderScreenTimePage();
          renderMyActiveCourses();
          renderRewardsStore();
          updatePlayerProgressUI();
          openCoursePlayer(course.id);
          showToastNotification(`Módulo validado! +${m.pts} PTS creditados.`);
        }
      });

      modulesList.appendChild(item);
    });
  }

  updatePlayerProgressUI();
  if (modal) {
    modal.classList.add('visible');
    document.body.style.overflow = 'hidden';
  }
}

/* ============================================
   IA SOPHIA (COPILOT CHAT + MICRO-STEPS)
   ============================================ */
function initChat() {
  const chatInput = document.getElementById('chat-input');
  const chatSendBtn = document.getElementById('chat-send');
  const clearBtn = document.getElementById('btn-clear-chat');
  const quickActions = document.querySelectorAll('.action-pill');

  if (!chatInput) return;

  function renderWelcomeChat() {
    const chatMessages = document.getElementById('chat-messages');
    if (!chatMessages) return;
    chatMessages.innerHTML = `
      <div class="message sophia">
        <div class="msg-avatar">SP</div>
        <div class="msg-bubble">
          Olá! Sou a <strong>Sophia</strong> (do grego <em>sophía</em>, sabedoria). Me diga o que parece grande ou difícil hoje — eu transformo em micro-passos de 15 a 20 minutos para você agir sem ansiedade.
        </div>
      </div>
    `;
  }

  renderWelcomeChat();

  function sendMessage(text) {
    const clean = text.trim();
    if (!clean) return;

    appendMessage('user', escapeHtml(clean));
    chatInput.value = '';

    const typingEl = showTyping();
    setTimeout(() => {
      typingEl.remove();
      const reply = buildSophiaReply(clean);
      appendSophiaReply(reply);
    }, 550);
  }

  if (chatSendBtn) chatSendBtn.addEventListener('click', () => sendMessage(chatInput.value));
  chatInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(chatInput.value);
    }
  });

  quickActions.forEach(pill => {
    pill.addEventListener('click', () => {
      const action = pill.getAttribute('data-action') || pill.textContent.trim();
      sendMessage(action);
    });
  });

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      renderWelcomeChat();
      showToastNotification('Conversa com a Sophia reiniciada.');
    });
  }
}

function appendMessage(type, htmlContent) {
  const chatMessages = document.getElementById('chat-messages');
  if (!chatMessages) return;
  const initials = type === 'sophia' ? 'SP' : escapeHtml(getInitials(appState.displayName));

  const el = document.createElement('div');
  el.className = `message ${type}`;
  el.innerHTML = `
    <div class="msg-avatar">${initials}</div>
    <div class="msg-bubble">${htmlContent}</div>
  `;
  chatMessages.appendChild(el);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function appendSophiaReply(reply) {
  const chatMessages = document.getElementById('chat-messages');
  if (!chatMessages) return;

  const el = document.createElement('div');
  el.className = 'message sophia';

  let stepsHtml = '';
  if (reply.steps && reply.steps.length > 0) {
    const rows = reply.steps.map((s, idx) => `
      <div class="microstep-row" data-step-idx="${idx}">
        <div class="microstep-copy">
          <strong>${escapeHtml(s.title)}</strong>
          <span>Duração estimada: ${escapeHtml(s.duration)}</span>
        </div>
        <button type="button" class="microstep-btn" data-complete-step="${idx}">+${s.pts} PTS</button>
      </div>
    `).join('');

    stepsHtml = `
      <div class="microstep-plan">
        ${rows}
        <button type="button" class="btn btn-teal btn-sm microstep-sync-btn" data-sync-steps>Enviar passos para Cronograma de Hoje</button>
      </div>
    `;
  }

  el.innerHTML = `
    <div class="msg-avatar">SP</div>
    <div class="msg-bubble">
      <div>${reply.intro}</div>
      ${stepsHtml}
    </div>
  `;

  if (reply.steps && reply.steps.length > 0) {
    reply.steps.forEach((step, idx) => {
      const btn = el.querySelector(`[data-complete-step="${idx}"]`);
      const row = el.querySelector(`[data-step-idx="${idx}"]`);
      if (btn && row) {
        btn.addEventListener('click', () => {
          if (btn.disabled) return;
          btn.disabled = true;
          btn.textContent = 'Concluído';
          row.classList.add('done');
          appState.points += Number(step.pts) || 25;
          appState.studyMinutesToday = (appState.studyMinutesToday || 0) + 15;
          saveAppState();
          renderRewardsStore();
          showToastNotification(`Micro-passo concluído! +${step.pts} PTS creditados.`);
        });
      }
    });

    const syncBtn = el.querySelector('[data-sync-steps]');
    if (syncBtn) {
      syncBtn.addEventListener('click', () => {
        appState.dailyTasks = appState.dailyTasks || [];
        reply.steps.forEach((step, i) => {
          appState.dailyTasks.unshift({
            id: `sophia-${Date.now()}-${i}`,
            text: `${step.title} (${step.duration})`,
            pts: step.pts,
            completed: false
          });
        });
        saveAppState();
        renderDailyTasks();
        syncBtn.disabled = true;
        syncBtn.textContent = 'Enviado para o Cronograma';
        showToastNotification('Micro-passos adicionados ao Cronograma de Hoje no Dashboard.');
      });
    }
  }

  chatMessages.appendChild(el);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function showTyping() {
  const chatMessages = document.getElementById('chat-messages');
  const typingEl = document.createElement('div');
  typingEl.className = 'message sophia';
  typingEl.innerHTML = `
    <div class="msg-avatar">SP</div>
    <div class="typing-dots"><span></span><span></span><span></span></div>
  `;
  chatMessages.appendChild(typingEl);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  return typingEl;
}

function buildSophiaReply(input) {
  const lower = input.toLowerCase();

  if (lower.includes('enem') || lower.includes('matem') || lower.includes('reda')) {
    return {
      intro: 'Não se preocupe. Do grego <em>sophía</em> ("sabedoria"), meu papel é quebrar esse desafio em <strong>3 micro-passos executáveis para hoje</strong>:',
      steps: [
        { title: 'Passo 1: Resolver 5 questões de Geometria Plana', duration: '15 min', pts: 25 },
        { title: 'Passo 2: Escrever a introdução da redação com estrutura nota 1000', duration: '20 min', pts: 35 },
        { title: 'Passo 3: Validar 1 módulo ou quiz rápido no Otimize', duration: '10 min', pts: 20 }
      ]
    };
  }

  if (lower.includes('faculdade') || lower.includes('prova') || lower.includes('cronograma') || lower.includes('rotina') || lower.includes('organizar')) {
    return {
      intro: 'Montei uma sequência enxuta em micro-blocos para gerar dopamina saudável e eliminar a sobrecarga:',
      steps: [
        { title: 'Bloco 1: Revisar tópicos-chave e anotações principais', duration: '15 min', pts: 25 },
        { title: 'Bloco 2: Avançar 1 módulo do curso sincronizado no MEC', duration: '20 min', pts: 35 },
        { title: 'Bloco 3: Ouvir episódio curto de Saúde Mental na aba Podcasts', duration: '15 min', pts: 25 }
      ]
    };
  }

  if (lower.includes('tempo de tela') || lower.includes('aplicativo') || lower.includes('instagram') || lower.includes('tiktok') || lower.includes('monitor')) {
    const st = appState.screenTime || getDefaultScreenTimeState();
    const leisureApps = (st.apps || []).filter(a => a.category !== 'study');
    const leisureMins = leisureApps.reduce((s, a) => s + (Number(a.usedMinutes) || 0), 0);
    const goalMins = Number(st.dailyLimitMinutes) || 150;
    const overApps = leisureApps.filter(a => a.usedMinutes > a.limitMinutes && !a.paused);
    const overText = overApps.length > 0
      ? `Apps acima do limite agora: <strong>${overApps.map(a => `${escapeHtml(a.name)} (${a.usedMinutes}m/${a.limitMinutes}m)`).join(', ')}</strong>.`
      : 'Todos os seus aplicativos estão dentro dos limites definidos no monitor.';

    return {
      intro: `Seu uso atual de lazer e redes está em <strong>${formatDurationMinutes(leisureMins)}</strong> contra um objetivo diário de <strong>${formatDurationMinutes(goalMins)}</strong>. ${overText}`,
      steps: [
        { title: 'Passo 1: Pausar em Foco o app mais próximo ou acima do limite na aba Tempo de Tela', duration: '2 min', pts: 10 },
        { title: 'Passo 2: Iniciar 1 bloco de 15 min no Timer de Foco do Dashboard', duration: '15 min', pts: 20 },
        { title: 'Passo 3: Validar sua meta diária na aba Tempo de Tela', duration: '5 min', pts: 25 }
      ]
    };
  }

  if (lower.includes('procrastin') || lower.includes('foco') || lower.includes('rede') || lower.includes('tela')) {
    return {
      intro: 'Quando o feed das redes prende sua atenção, começar pequeno vence a paralisia. Tente estes 3 micro-passos agora:',
      steps: [
        { title: 'Passo 1: Ativar bloco de 15 min no Timer de Foco do Dashboard', duration: '15 min', pts: 20 },
        { title: 'Passo 2: Deixar o celular fora do alcance visual durante o bloco', duration: '15 min', pts: 20 },
        { title: 'Passo 3: Registrar 1 conquista rápida ao concluir o ciclo', duration: '5 min', pts: 15 }
      ]
    };
  }

  if (lower.includes('mec') || lower.includes('curso')) {
    const list = (appState.activeCourses || [])
      .map(c => `• <strong>${escapeHtml(c.title)}</strong> (${c.hours}h — ${escapeHtml(c.badgeText || 'MEC')})`)
      .join('<br>');
    return {
      intro: `Aqui estão seus cursos sincronizados no Ecossistema de Aprendizado:<br><br>${list || 'Nenhum curso ativo ainda.'}<br><br>Validar o próximo módulo libera pontos imediatamente no seu saldo.`
    };
  }

  if (lower.includes('ponto') || lower.includes('recompensa') || lower.includes('saldo') || lower.includes('prêmio')) {
    const pts = appState.points || 0;
    const nextPhysical = 800 - pts;
    const msgNext = pts >= 300
      ? 'Você já pode resgatar o <strong>Gift Card iFood / Uber (300 PTS)</strong> na loja!'
      : `Faltam <strong>${300 - pts} PTS</strong> para o Gift Card iFood / Uber (300 PTS).`;
    const msgBook = nextPhysical > 0
      ? `Para o livro físico <strong>"Hábitos Atômicos" (800 PTS)</strong>, faltam ${nextPhysical} PTS.`
      : 'Você também já tem saldo para o livro físico <strong>"Hábitos Atômicos" (800 PTS)</strong>!';
    return {
      intro: `Seu saldo atual é <strong class="font-mono text-primary-accent">${pts.toLocaleString('pt-BR')} PTS</strong>.<br><br>${msgNext}<br>${msgBook}`
    };
  }

  return {
    intro: `Entendi seu objetivo ("${escapeHtml(input.slice(0, 60))}"). Para avançar sem ansiedade, divida em 3 passos curtos:`,
    steps: [
      { title: 'Passo 1: Definir exatamente a menor tarefa inicial possível', duration: '15 min', pts: 20 },
      { title: 'Passo 2: Executar 1 bloco focado sem alternar de aba ou app', duration: '20 min', pts: 30 },
      { title: 'Passo 3: Validar progresso e acumular Pontos Conscientes', duration: '10 min', pts: 20 }
    ]
  };
}

/* ============================================
   PODCASTS & ACTIVE LISTENING PLAYER (Cena 09)
   ============================================ */
let activePodcastFilter = 'all';
const audioPlayerState = {
  currentEpId: PODCAST_EPISODES[0].id,
  isPlaying: false,
  elapsedSec: 0,
  speedIndex: 0,
  speeds: [1, 1.25, 1.5, 1.75, 2],
  timerId: null,
  listenSecondsBuffer: 0
};

function getCurrentEpisode() {
  return PODCAST_EPISODES.find(ep => ep.id === audioPlayerState.currentEpId) || PODCAST_EPISODES[0];
}

function formatAudioClock(sec) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

function renderPodcastEpisodes() {
  const listEl = document.getElementById('podcast-ep-list');
  if (!listEl) return;
  listEl.innerHTML = '';

  const filtered = PODCAST_EPISODES.filter(ep => activePodcastFilter === 'all' || ep.category === activePodcastFilter);

  filtered.forEach(ep => {
    const isPlayingThis = ep.id === audioPlayerState.currentEpId && audioPlayerState.isPlaying;
    const isSaved = (appState.savedEpisodes || []).includes(ep.id);
    const isCompleted = (appState.completedEpisodes || []).includes(ep.id);

    const item = document.createElement('div');
    item.className = `ep-item${ep.id === audioPlayerState.currentEpId ? ' playing' : ''}`;
    item.innerHTML = `
      <div class="ep-cover ${escapeHtml(ep.category)}">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>
      </div>
      <div class="ep-info">
        <div class="ep-title">${escapeHtml(ep.title)}</div>
        <div class="ep-meta">
          <span>${escapeHtml(ep.number)}</span>
          <span>•</span>
          <span>${escapeHtml(ep.categoryLabel)}</span>
          <span>•</span>
          <span>${ep.durationMins} min</span>
        </div>
      </div>
      <span class="ep-reward-pill">${isCompleted ? 'Pontuado' : `+${ep.rewardPts} PTS`}</span>
      <div class="ep-actions">
        <button type="button" class="ep-btn${isSaved ? ' saved' : ''}" data-save-ep="${ep.id}" title="${isSaved ? 'Salvo para ouvir offline' : 'Salvar episódio'}" aria-label="Salvar episódio">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
        </button>
        <button type="button" class="ep-btn" data-play-ep="${ep.id}" title="${isPlayingThis ? 'Pausar' : 'Reproduzir'}" aria-label="Reproduzir episódio">
          ${isPlayingThis
            ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>'
            : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="5 3 19 12 5 21 5 3"/></svg>'
          }
        </button>
      </div>
    `;

    item.querySelector(`[data-play-ep="${ep.id}"]`)?.addEventListener('click', () => {
      if (audioPlayerState.currentEpId === ep.id) {
        togglePodcastPlayback();
      } else {
        selectPodcastEpisode(ep.id, true);
      }
    });

    item.querySelector(`[data-save-ep="${ep.id}"]`)?.addEventListener('click', () => {
      appState.savedEpisodes = appState.savedEpisodes || [];
      const idx = appState.savedEpisodes.indexOf(ep.id);
      if (idx === -1) {
        appState.savedEpisodes.push(ep.id);
        showToastNotification(`Episódio "${ep.title}" salvo para acesso rápido.`);
      } else {
        appState.savedEpisodes.splice(idx, 1);
      }
      saveAppState();
      renderPodcastEpisodes();
    });

    listEl.appendChild(item);
  });
}

function updatePodcastPlayerUI() {
  const ep = getCurrentEpisode();
  const playIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>';
  const pauseIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>';

  const pct = Math.min(100, (audioPlayerState.elapsedSec / ep.durationSec) * 100);

  document.getElementById('podcast-hero-category').textContent = `${ep.number} • ${ep.categoryLabel}`;
  document.getElementById('podcast-hero-title').textContent = ep.title;
  document.getElementById('podcast-hero-desc').textContent = ep.description;
  document.getElementById('podcast-hero-reward').textContent = `+${ep.rewardPts} PTS`;
  document.getElementById('current-time').textContent = formatAudioClock(audioPlayerState.elapsedSec);
  document.getElementById('total-time').textContent = formatAudioClock(ep.durationSec);
  document.getElementById('player-progress-fill').style.width = `${pct}%`;

  const mainPlayBtn = document.getElementById('main-play-btn');
  if (mainPlayBtn) mainPlayBtn.innerHTML = audioPlayerState.isPlaying ? pauseIcon : playIcon;

  const eq = document.getElementById('hero-equalizer');
  if (eq) eq.classList.toggle('is-playing', audioPlayerState.isPlaying);

  const miniPlayer = document.getElementById('mini-player');
  const miniPlayBtn = document.getElementById('mini-play-btn');
  const miniTitle = document.getElementById('mini-title');
  const miniSub = document.getElementById('mini-sub');
  const miniFill = document.getElementById('mini-progress-fill');

  if (miniTitle) miniTitle.textContent = ep.title;
  if (miniSub) miniSub.textContent = ep.number;
  if (miniFill) miniFill.style.width = `${pct}%`;
  if (miniPlayBtn) miniPlayBtn.innerHTML = audioPlayerState.isPlaying ? pauseIcon : playIcon;
  if (miniPlayer) miniPlayer.classList.toggle('visible', audioPlayerState.isPlaying);

  const badge = document.getElementById('podcast-earned-badge');
  if (badge) {
    const span = badge.querySelector('span');
    if (span) span.textContent = `Escuta Ativa: +5 PTS/min • +${appState.podcastPtsToday || 0} PTS hoje`;
  }

  const claimBtn = document.getElementById('btn-claim-podcast');
  if (claimBtn) {
    const alreadyDone = (appState.completedEpisodes || []).includes(ep.id);
    claimBtn.disabled = alreadyDone;
    claimBtn.textContent = alreadyDone ? 'Episódio Pontuado' : `Concluir (+${ep.rewardPts} PTS)`;
  }

  renderPodcastEpisodes();
}

function selectPodcastEpisode(epId, autoPlay = false) {
  clearInterval(audioPlayerState.timerId);
  audioPlayerState.currentEpId = epId;
  audioPlayerState.elapsedSec = 0;
  audioPlayerState.listenSecondsBuffer = 0;
  audioPlayerState.isPlaying = false;
  updatePodcastPlayerUI();
  if (autoPlay) togglePodcastPlayback();
}

function claimCurrentEpisode() {
  const ep = getCurrentEpisode();
  appState.completedEpisodes = appState.completedEpisodes || [];
  if (appState.completedEpisodes.includes(ep.id)) return;

  appState.completedEpisodes.push(ep.id);
  appState.points += ep.rewardPts;
  appState.podcastPtsToday = (appState.podcastPtsToday || 0) + ep.rewardPts;
  saveAppState();
  renderRewardsStore();
  updatePodcastPlayerUI();
  showToastNotification(`Episódio "${ep.title}" concluído! +${ep.rewardPts} PTS creditados.`);
}

function togglePodcastPlayback() {
  audioPlayerState.isPlaying = !audioPlayerState.isPlaying;
  clearInterval(audioPlayerState.timerId);

  if (audioPlayerState.isPlaying) {
    audioPlayerState.timerId = setInterval(() => {
      const ep = getCurrentEpisode();
      const speed = audioPlayerState.speeds[audioPlayerState.speedIndex];
      audioPlayerState.elapsedSec += speed;
      audioPlayerState.listenSecondsBuffer += 1;

      if (audioPlayerState.listenSecondsBuffer >= 12) {
        audioPlayerState.listenSecondsBuffer = 0;
        appState.points += 1;
        appState.podcastPtsToday = (appState.podcastPtsToday || 0) + 1;
        saveAppState();
      }

      if (audioPlayerState.elapsedSec >= ep.durationSec) {
        audioPlayerState.elapsedSec = 0;
        audioPlayerState.isPlaying = false;
        clearInterval(audioPlayerState.timerId);
        claimCurrentEpisode();
      }

      updatePodcastPlayerUI();
    }, 1000);
  }

  updatePodcastPlayerUI();
}

function initPodcastPlayer() {
  const playBtn = document.getElementById('main-play-btn');
  const miniPlayBtn = document.getElementById('mini-play-btn');
  const miniClose = document.getElementById('mini-close');
  const skipBack = document.getElementById('btn-skip-back');
  const skipFwd = document.getElementById('btn-skip-forward');
  const track = document.getElementById('player-track');
  const speedBtn = document.getElementById('speed-btn');
  const claimBtn = document.getElementById('btn-claim-podcast');

  if (playBtn) playBtn.addEventListener('click', togglePodcastPlayback);
  if (miniPlayBtn) miniPlayBtn.addEventListener('click', togglePodcastPlayback);

  if (miniClose) {
    miniClose.addEventListener('click', () => {
      if (audioPlayerState.isPlaying) togglePodcastPlayback();
      document.getElementById('mini-player')?.classList.remove('visible');
    });
  }

  if (skipBack) {
    skipBack.addEventListener('click', () => {
      audioPlayerState.elapsedSec = Math.max(0, audioPlayerState.elapsedSec - 15);
      updatePodcastPlayerUI();
    });
  }

  if (skipFwd) {
    skipFwd.addEventListener('click', () => {
      const ep = getCurrentEpisode();
      audioPlayerState.elapsedSec = Math.min(ep.durationSec - 1, audioPlayerState.elapsedSec + 15);
      updatePodcastPlayerUI();
    });
  }

  if (track) {
    track.addEventListener('click', (e) => {
      const rect = track.getBoundingClientRect();
      const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      audioPlayerState.elapsedSec = Math.floor(ratio * getCurrentEpisode().durationSec);
      updatePodcastPlayerUI();
    });
  }

  if (speedBtn) {
    speedBtn.addEventListener('click', () => {
      audioPlayerState.speedIndex = (audioPlayerState.speedIndex + 1) % audioPlayerState.speeds.length;
      speedBtn.textContent = `${audioPlayerState.speeds[audioPlayerState.speedIndex]}x`;
    });
  }

  if (claimBtn) {
    claimBtn.addEventListener('click', claimCurrentEpisode);
  }

  document.querySelectorAll('[data-podcast-filter]').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('[data-podcast-filter]').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      activePodcastFilter = tab.getAttribute('data-podcast-filter');
      renderPodcastEpisodes();
    });
  });

  updatePodcastPlayerUI();
}

/* ============================================
   REWARDS STORE (DIGITAL & PHYSICAL - Cena 06)
   ============================================ */
let activeRewardsFilter = 'all';

function initRewardsStore() {
  document.querySelectorAll('[data-rewards-filter]').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('[data-rewards-filter]').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      activeRewardsFilter = tab.getAttribute('data-rewards-filter');
      renderRewardsStore();
    });
  });
  renderRewardsStore();
}

function getRewardIconSvg(type) {
  if (type === 'physical') {
    return '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>';
  }
  return '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>';
}

function buildRewardCard(reward) {
  const userPts = Number(appState.points) || 0;
  const redeemedItem = (appState.redeemedRewards || []).find(r => r.id === reward.id);
  const canAfford = userPts >= reward.cost;
  const missing = reward.cost - userPts;

  const card = document.createElement('div');
  card.className = 'reward-card';

  let buttonHtml = '';
  if (redeemedItem) {
    buttonHtml = `<button type="button" class="btn btn-teal btn-sm" disabled style="width:100%;">Resgatado • ${escapeHtml(redeemedItem.code)}</button>`;
  } else if (canAfford) {
    buttonHtml = `<button type="button" class="btn btn-primary btn-sm" data-redeem-id="${reward.id}" style="width:100%;">Resgatar Prêmio</button>`;
  } else {
    buttonHtml = `<button type="button" class="btn btn-glass btn-sm" disabled style="width:100%;">Faltam ${missing.toLocaleString('pt-BR')} PTS</button>`;
  }

  card.innerHTML = `
    <div class="reward-img ${reward.type}">
      ${getRewardIconSvg(reward.type)}
      <span class="reward-type-tag">${escapeHtml(reward.categoryLabel)}</span>
    </div>
    <div class="reward-body">
      <h4>${escapeHtml(reward.title)}</h4>
      <p class="reward-desc">${escapeHtml(reward.description)}</p>
      <div class="reward-cost">${reward.cost.toLocaleString('pt-BR')} PTS</div>
      ${buttonHtml}
    </div>
  `;

  const btn = card.querySelector(`[data-redeem-id="${reward.id}"]`);
  if (btn) {
    btn.addEventListener('click', () => redeemReward(reward));
  }

  return card;
}

function redeemReward(reward) {
  if ((appState.points || 0) < reward.cost) {
    const needed = reward.cost - (appState.points || 0);
    showToastNotification(`Saldo insuficiente. Faltam ${needed.toLocaleString('pt-BR')} PTS para este resgate.`, true);
    return;
  }

  appState.points -= reward.cost;
  appState.redeemedRewards = appState.redeemedRewards || [];
  const randomCode = `${reward.codePrefix}-${Math.floor(1000 + Math.random() * 9000)}`;
  appState.redeemedRewards.unshift({
    id: reward.id,
    title: reward.title,
    type: reward.type,
    cost: reward.cost,
    code: randomCode,
    date: new Date().toLocaleDateString('pt-BR')
  });

  saveAppState();
  renderRewardsStore();
  showToastNotification(`Resgate confirmado: ${reward.title} (${randomCode}).`);
}

function renderRewardsStore() {
  const container = document.getElementById('rewards-catalog-container');
  if (!container) return;
  container.innerHTML = '';

  if (activeRewardsFilter === 'redeemed') {
    const redeemed = appState.redeemedRewards || [];
    if (redeemed.length === 0) {
      container.innerHTML = `
        <div class="glass-card" style="text-align:center; padding:32px 20px;">
          <h3 class="mb-2">Nenhum resgate realizado ainda</h3>
          <p class="text-sm text-secondary">Acumule Pontos de Tempo Consciente no Timer de Foco, nos cursos MEC e nos podcasts para resgatar prêmios digitais ou físicos.</p>
        </div>
      `;
      return;
    }

    const list = document.createElement('div');
    list.className = 'redeemed-list';
    redeemed.forEach(item => {
      const row = document.createElement('div');
      row.className = 'redeemed-item';
      row.innerHTML = `
        <div>
          <h4>${escapeHtml(item.title)}</h4>
          <p class="text-xs text-secondary">${item.type === 'physical' ? 'Entrega Física' : 'Voucher Digital'} • ${escapeHtml(item.date)} • ${item.cost.toLocaleString('pt-BR')} PTS</p>
        </div>
        <span class="voucher-code">${escapeHtml(item.code)}</span>
      `;
      list.appendChild(row);
    });
    container.appendChild(list);
    return;
  }

  const showDigital = activeRewardsFilter === 'all' || activeRewardsFilter === 'digital';
  const showPhysical = activeRewardsFilter === 'all' || activeRewardsFilter === 'physical';

  if (showDigital) {
    const label = document.createElement('div');
    label.className = 'rewards-section-label';
    label.textContent = 'Prêmios Digitais (Vouchers & Assinaturas)';
    container.appendChild(label);

    const grid = document.createElement('div');
    grid.className = 'rewards-grid';
    REWARDS_CATALOG.filter(r => r.type === 'digital').forEach(r => grid.appendChild(buildRewardCard(r)));
    container.appendChild(grid);
  }

  if (showPhysical) {
    const label = document.createElement('div');
    label.className = 'rewards-section-label';
    label.textContent = 'Prêmios Físicos (Entregues em Casa)';
    container.appendChild(label);

    const grid = document.createElement('div');
    grid.className = 'rewards-grid';
    REWARDS_CATALOG.filter(r => r.type === 'physical').forEach(r => grid.appendChild(buildRewardCard(r)));
    container.appendChild(grid);
  }
}

/* ============================================
   USER PANEL, AVATAR EDITOR & PRIVACY RESET
   ============================================ */
function populateUserPanel() {
  const nameInput = document.getElementById('profile-display-name');
  const emailInput = document.getElementById('profile-email');
  const bioInput = document.getElementById('profile-bio');
  const avatarCircle = document.getElementById('panel-avatar-circle');

  if (nameInput) nameInput.value = appState.displayName || 'Usuário';
  if (emailInput) emailInput.value = appState.email || '';
  if (bioInput) bioInput.value = appState.bio || '';

  if (avatarCircle) {
    if (appState.avatar) {
      avatarCircle.innerHTML = `<img src="${appState.avatar}" alt="Avatar" style="width:100%;height:100%;object-fit:cover;border-radius:50%;">`;
    } else {
      avatarCircle.textContent = getInitials(appState.displayName);
    }
  }

  const plan = appState.userPlan || {};
  const screenSelect = document.getElementById('goal-screen-time');
  const studySelect = document.getElementById('goal-study-time');
  if (screenSelect && plan.screenGoal) screenSelect.value = plan.screenGoal;
  if (studySelect && plan.studyGoal) studySelect.value = plan.studyGoal;

  const limited = plan.limitedApps || [];
  [
    ['goals-limit-instagram', 'Instagram'],
    ['goals-limit-tiktok', 'TikTok'],
    ['goals-limit-youtube', 'YouTube Shorts'],
    ['goals-limit-twitter', 'X (Twitter)']
  ].forEach(([id, label]) => {
    const el = document.getElementById(id);
    if (el) el.checked = limited.includes(label);
  });
}

function initUserPanel() {
  const formProfile = document.getElementById('form-user-profile');
  const formGoals = document.getElementById('form-user-goals');
  const resetBtn = document.getElementById('btn-reset-demo-data');
  const avatarClickable = document.getElementById('avatar-clickable-wrap');
  const avatarInput = document.getElementById('profile-avatar');

  if (avatarClickable) {
    avatarClickable.addEventListener('click', (e) => {
      e.preventDefault();
      if (appState.avatar) {
        openAvatarEditor(appState.avatar);
      } else {
        avatarInput?.click();
      }
    });
  }

  if (avatarInput) {
    avatarInput.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (evt) => {
        openAvatarEditor(evt.target.result);
        e.target.value = '';
      };
      reader.readAsDataURL(file);
    });
  }

  if (formProfile) {
    formProfile.addEventListener('submit', (e) => {
      e.preventDefault();
      const newName = document.getElementById('profile-display-name')?.value.trim();
      const newEmail = document.getElementById('profile-email')?.value.trim() || '';
      const newBio = document.getElementById('profile-bio')?.value.trim() || '';

      if (newName) appState.displayName = newName;
      appState.email = newEmail;
      appState.bio = newBio;

      saveAppState();
      initAppView();
      showToastNotification('Perfil e preferências salvos com sucesso.');
    });
  }

  if (formGoals) {
    formGoals.addEventListener('submit', (e) => {
      e.preventDefault();
      const apps = [];
      if (document.getElementById('goals-limit-instagram')?.checked) apps.push('Instagram');
      if (document.getElementById('goals-limit-tiktok')?.checked) apps.push('TikTok');
      if (document.getElementById('goals-limit-youtube')?.checked) apps.push('YouTube Shorts');
      if (document.getElementById('goals-limit-twitter')?.checked) apps.push('X (Twitter)');

      appState.userPlan = {
        ...appState.userPlan,
        screenGoal: document.getElementById('goal-screen-time')?.value || '3h00m',
        studyGoal: document.getElementById('goal-study-time')?.value || '2h00m',
        limitedApps: apps.length > 0 ? apps : ['Nenhum app limitado']
      };

      saveAppState();
      populateMyPlanPage();
      updateScreenImpactWidget();
      showToastNotification('Metas personalizadas atualizadas com sucesso.');
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      stopScreenTimeLiveSim();
      appState = getDefaultAppState();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
      initAppView();
      updatePointsUI();
      renderDailyTasks();
      updateScreenImpactWidget();
      renderScreenTimePage();
      renderMyActiveCourses();
      renderRewardsStore();
      updatePodcastPlayerUI();
      showToastNotification('Dados locais restaurados para o estado inicial.');
    });
  }
}

/* ---------- Avatar Editor Modal ---------- */
let currentAvatarSrc = '';
let currentZoom = 1;
let currentRotation = 0;

function openAvatarEditor(imgSrc) {
  currentAvatarSrc = imgSrc;
  currentZoom = 1;
  currentRotation = 0;

  const modal = document.getElementById('avatar-editor-modal');
  const img = document.getElementById('avatar-editor-img');
  const zoomSlider = document.getElementById('avatar-zoom-slider');

  if (img) {
    img.src = imgSrc;
    img.style.transform = 'scale(1) rotate(0deg)';
  }
  if (zoomSlider) zoomSlider.value = '1';

  if (modal) {
    modal.classList.add('visible');
    document.body.style.overflow = 'hidden';
  }
}

function initAvatarEditorModal() {
  const modal = document.getElementById('avatar-editor-modal');
  const closeBtn = document.getElementById('avatar-editor-close');
  const zoomSlider = document.getElementById('avatar-zoom-slider');
  const rotateBtn = document.getElementById('btn-avatar-rotate');
  const removeBtn = document.getElementById('btn-avatar-remove');
  const changeFileBtn = document.getElementById('btn-avatar-change-file');
  const saveBtn = document.getElementById('btn-avatar-save-crop');
  const img = document.getElementById('avatar-editor-img');

  const closeModal = () => {
    if (modal) {
      modal.classList.remove('visible');
      document.body.style.overflow = '';
    }
  };

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  if (zoomSlider) {
    zoomSlider.addEventListener('input', (e) => {
      currentZoom = parseFloat(e.target.value) || 1;
      if (img) img.style.transform = `scale(${currentZoom}) rotate(${currentRotation}deg)`;
    });
  }

  if (rotateBtn) {
    rotateBtn.addEventListener('click', () => {
      currentRotation = (currentRotation + 90) % 360;
      if (img) img.style.transform = `scale(${currentZoom}) rotate(${currentRotation}deg)`;
    });
  }

  if (removeBtn) {
    removeBtn.addEventListener('click', () => {
      appState.avatar = '';
      saveAppState();
      initAppView();
      closeModal();
      showToastNotification('Foto de perfil removida.');
    });
  }

  if (changeFileBtn) {
    changeFileBtn.addEventListener('click', () => {
      document.getElementById('profile-avatar')?.click();
    });
  }

  if (saveBtn) {
    saveBtn.addEventListener('click', () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const tempImg = new Image();

      tempImg.onload = () => {
        const size = 280;
        canvas.width = size;
        canvas.height = size;
        ctx.translate(size / 2, size / 2);
        ctx.rotate((currentRotation * Math.PI) / 180);
        ctx.scale(currentZoom, currentZoom);
        ctx.drawImage(tempImg, -size / 2, -size / 2, size, size);

        appState.avatar = canvas.toDataURL('image/png');
        saveAppState();
        initAppView();
        closeModal();
        showToastNotification('Foto de perfil atualizada com sucesso.');
      };
      tempImg.src = currentAvatarSrc;
    });
  }
}

/* ============================================
   TOAST NOTIFICATIONS
   ============================================ */
function showToastNotification(message, isError = false) {
  let toast = document.getElementById('app-toast-notification');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'app-toast-notification';
    toast.className = 'toast-notification';
    document.body.appendChild(toast);
  }

  toast.className = `toast-notification visible ${isError ? 'error' : 'success'}`;
  toast.textContent = message;

  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.classList.remove('visible');
  }, 3400);
}

/* ============================================
   BEM-ESTAR DIGITAL & MONITORAMENTO DE APPS
   ============================================ */
let screenTimePeriod = 'today';
let activeAppCategoryFilter = 'all';
let selectedWeeklyDayIdx = 6;
let screenTimeLiveSimInterval = null;
let screenTimeSimTicks = 0;

const ST_CATEGORY_META = {
  social: { label: 'Redes Sociais', color: 'var(--rose)' },
  entertainment: { label: 'Entretenimento', color: 'var(--amber)' },
  communication: { label: 'Comunicação', color: 'var(--sky)' },
  study: { label: 'Estudos & Foco', color: 'var(--primary)' }
};

function getScreenTimeState() {
  if (!appState.screenTime || typeof appState.screenTime !== 'object') {
    appState.screenTime = getDefaultScreenTimeState();
  }
  return appState.screenTime;
}

function syncStudyAppMinutes() {
  const st = getScreenTimeState();
  const studyApp = (st.apps || []).find(a => a.id === 'app-otimize' || a.category === 'study');
  if (studyApp) {
    studyApp.usedMinutes = Math.max(Number(studyApp.usedMinutes) || 0, Number(appState.studyMinutesToday) || 0);
  }
}

function getCategoryTotals(apps) {
  const totals = { social: 0, entertainment: 0, communication: 0, study: 0 };
  (apps || []).forEach(app => {
    const cat = ST_CATEGORY_META[app.category] ? app.category : 'social';
    totals[cat] += Math.max(0, Number(app.usedMinutes) || 0);
  });
  return totals;
}

function getTodayScreenTimeMetrics() {
  const st = getScreenTimeState();
  const byCat = getCategoryTotals(st.apps);
  const leisureMinutes = byCat.social + byCat.entertainment + byCat.communication;
  const totalMinutes = leisureMinutes + byCat.study;
  const goalMinutes = Math.max(30, Number(st.dailyLimitMinutes) || 150);
  return { st, byCat, leisureMinutes, totalMinutes, goalMinutes };
}

function getComparisonStatus(currentMins, goalMins) {
  const ratio = goalMins > 0 ? currentMins / goalMins : 0;
  if (currentMins > goalMins) {
    return { cls: 'over', label: 'Acima do objetivo' };
  }
  if (ratio >= 0.85) {
    return { cls: 'warn', label: 'Próximo do limite' };
  }
  return { cls: 'ok', label: 'Dentro do objetivo' };
}

function getCategoryIconSvg(cat) {
  if (cat === 'social') {
    return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>';
  }
  if (cat === 'entertainment') {
    return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>';
  }
  if (cat === 'communication') {
    return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>';
  }
  return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>';
}

function updateDashboardScreenTimeSummary() {
  const { byCat, leisureMinutes, totalMinutes, goalMinutes } = getTodayScreenTimeMetrics();
  const status = getComparisonStatus(leisureMinutes, goalMinutes);

  const sidebarPill = document.getElementById('sidebar-screentime-pill');
  if (sidebarPill) sidebarPill.textContent = formatDurationMinutes(leisureMinutes);

  const dashCurrent = document.getElementById('dash-st-current');
  if (dashCurrent) dashCurrent.textContent = formatDurationMinutes(leisureMinutes);

  const dashGoal = document.getElementById('dash-st-goal');
  if (dashGoal) dashGoal.textContent = `de ${formatDurationMinutes(goalMinutes)} objetivo`;

  const dashChip = document.getElementById('dash-st-status-chip');
  if (dashChip) {
    dashChip.className = `st-status-chip ${status.cls}`;
    dashChip.textContent = status.label;
  }

  const miniBar = document.getElementById('dash-st-mini-bar');
  if (miniBar) {
    const denom = Math.max(1, totalMinutes);
    miniBar.innerHTML = ['social', 'entertainment', 'communication', 'study'].map(cat => {
      const pct = ((byCat[cat] || 0) / denom) * 100;
      if (pct <= 0) return '';
      return `<div class="mini-stacked-seg ${cat}" style="width:${pct.toFixed(1)}%;" title="${ST_CATEGORY_META[cat].label}: ${formatDurationMinutes(byCat[cat])}"></div>`;
    }).join('');
  }
}

function getPeriodCategoryAverages() {
  const { st, byCat } = getTodayScreenTimeMetrics();
  if (screenTimePeriod === 'today') {
    return {
      totals: byCat,
      sublabel: 'Tempo total hoje'
    };
  }

  const days = [...(st.weeklyHistory || []), {
    social: byCat.social,
    entertainment: byCat.entertainment,
    communication: byCat.communication,
    study: byCat.study
  }];
  const count = Math.max(1, days.length);
  const sum = { social: 0, entertainment: 0, communication: 0, study: 0 };
  days.forEach(d => {
    sum.social += Number(d.social) || 0;
    sum.entertainment += Number(d.entertainment) || 0;
    sum.communication += Number(d.communication) || 0;
    sum.study += Number(d.study) || 0;
  });

  return {
    totals: {
      social: Math.round(sum.social / count),
      entertainment: Math.round(sum.entertainment / count),
      communication: Math.round(sum.communication / count),
      study: Math.round(sum.study / count)
    },
    sublabel: 'Média diária (7d)'
  };
}

function renderScreenTimeDonut() {
  const { st, byCat } = getTodayScreenTimeMetrics();
  const { totals, sublabel } = getPeriodCategoryAverages();
  const totalMins = totals.social + totals.entertainment + totals.communication + totals.study;

  const totalEl = document.getElementById('st-donut-total');
  const subEl = document.getElementById('st-donut-sublabel');
  if (totalEl) totalEl.textContent = formatDurationMinutes(totalMins);
  if (subEl) subEl.textContent = sublabel;

  const segmentsGroup = document.getElementById('st-donut-segments');
  if (segmentsGroup) {
    segmentsGroup.innerHTML = '';
    const r = 74;
    const circumference = 2 * Math.PI * r;
    let cumulative = 0;

    ['social', 'entertainment', 'communication', 'study'].forEach(cat => {
      const val = totals[cat] || 0;
      if (val <= 0 || totalMins <= 0) return;

      const fraction = val / totalMins;
      const segLen = fraction * circumference;
      const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('class', 'st-donut-seg');
      circle.setAttribute('cx', '94');
      circle.setAttribute('cy', '94');
      circle.setAttribute('r', String(r));
      circle.setAttribute('stroke', ST_CATEGORY_META[cat].color);
      circle.setAttribute('stroke-dasharray', `${Math.max(2, segLen - 2).toFixed(2)} ${circumference.toFixed(2)}`);
      circle.setAttribute('stroke-dashoffset', `${(-cumulative).toFixed(2)}`);
      segmentsGroup.appendChild(circle);

      cumulative += segLen;
    });
  }

  const legendEl = document.getElementById('st-category-legend');
  if (legendEl) {
    legendEl.innerHTML = ['social', 'entertainment', 'communication', 'study'].map(cat => {
      const val = totals[cat] || 0;
      const pct = totalMins > 0 ? Math.round((val / totalMins) * 100) : 0;
      return `
        <div class="st-legend-row">
          <div class="st-legend-left">
            <span class="st-cat-dot ${cat}"></span>
            <span class="st-legend-name">${ST_CATEGORY_META[cat].label}</span>
          </div>
          <span class="st-legend-val">${formatDurationMinutes(val)} (${pct}%)</span>
        </div>
      `;
    }).join('');
  }

  const pickupsEl = document.getElementById('st-pickups-val');
  if (pickupsEl) pickupsEl.textContent = String(st.pickupsToday || 0);

  const notifEl = document.getElementById('st-notifications-val');
  if (notifEl) notifEl.textContent = String(st.notificationsToday || 0);

  const prodEl = document.getElementById('st-productive-val');
  if (prodEl) prodEl.textContent = formatDurationMinutes(byCat.study || 0);
}

function renderScreenTimeComparison() {
  const { st, leisureMinutes, goalMinutes } = getTodayScreenTimeMetrics();
  const status = getComparisonStatus(leisureMinutes, goalMinutes);

  const currentEl = document.getElementById('st-current-leisure-val');
  const goalEl = document.getElementById('st-daily-goal-val');
  const badgeEl = document.getElementById('st-status-badge');

  if (currentEl) currentEl.textContent = formatDurationMinutes(leisureMinutes);
  if (goalEl) goalEl.textContent = formatDurationMinutes(goalMinutes);
  if (badgeEl) {
    badgeEl.className = `st-status-chip ${status.cls}`;
    badgeEl.textContent = status.label;
  }

  const maxGaugeScale = Math.max(goalMinutes * 1.45, leisureMinutes * 1.15, 180);
  const fillPct = Math.min(100, Math.round((leisureMinutes / maxGaugeScale) * 100));
  const markerPct = Math.min(92, Math.max(12, Math.round((goalMinutes / maxGaugeScale) * 100)));

  const gaugeFill = document.getElementById('st-goal-gauge-fill');
  if (gaugeFill) {
    gaugeFill.style.width = `${fillPct}%`;
    gaugeFill.className = `st-goal-gauge-fill ${status.cls}`;
  }

  const markerEl = document.getElementById('st-goal-marker');
  const markerText = document.getElementById('st-goal-marker-text');
  if (markerEl) markerEl.style.left = `${markerPct}%`;
  if (markerText) markerText.textContent = `Objetivo: ${formatDurationMinutes(goalMinutes)}`;

  const deltaEl = document.getElementById('st-delta-callout');
  if (deltaEl) {
    deltaEl.className = `st-delta-callout mb-4 ${status.cls}`;
    const diff = goalMinutes - leisureMinutes;
    if (diff > 0) {
      deltaEl.innerHTML = `Você está <strong>${formatDurationMinutes(diff)} abaixo</strong> do seu objetivo diário de lazer. Excelente controle digital!`;
    } else if (diff === 0) {
      deltaEl.innerHTML = `Você atingiu exatamente o seu objetivo de <strong>${formatDurationMinutes(goalMinutes)}</strong>. Pause apps de redes sociais para preservar seu bônus.`;
    } else {
      deltaEl.innerHTML = `Uso atual está <strong>${formatDurationMinutes(Math.abs(diff))} acima</strong> do objetivo. Pause os apps com excesso ou inicie um bloco de foco.`;
    }
  }

  const benchScale = Math.max(229, leisureMinutes, goalMinutes);
  const benchCurLabel = document.getElementById('st-bench-current-label');
  const benchCurBar = document.getElementById('st-bench-current-bar');
  const benchGoalLabel = document.getElementById('st-bench-goal-label');
  const benchGoalBar = document.getElementById('st-bench-goal-bar');

  if (benchCurLabel) benchCurLabel.textContent = formatDurationMinutes(leisureMinutes);
  if (benchCurBar) benchCurBar.style.width = `${Math.min(100, Math.round((leisureMinutes / benchScale) * 100))}%`;
  if (benchGoalLabel) benchGoalLabel.textContent = formatDurationMinutes(goalMinutes);
  if (benchGoalBar) benchGoalBar.style.width = `${Math.min(100, Math.round((goalMinutes / benchScale) * 100))}%`;

  const bonusBtn = document.getElementById('btn-claim-screentime-bonus');
  if (bonusBtn) {
    if (st.claimedDailyBonus) {
      bonusBtn.disabled = true;
      bonusBtn.textContent = 'Meta de Hoje Validada (+50 PTS)';
    } else if (leisureMinutes <= goalMinutes) {
      bonusBtn.disabled = false;
      bonusBtn.textContent = 'Validar Meta do Dia (+50 PTS)';
    } else {
      bonusBtn.disabled = true;
      bonusBtn.textContent = 'Reduza uso ou ajuste objetivo';
    }
  }
}

function renderWeeklyScreenTimeChart() {
  const { st, byCat, goalMinutes } = getTodayScreenTimeMetrics();
  const days = [
    ...(st.weeklyHistory || []),
    {
      day: 'Hoje',
      label: 'Hoje (Ao Vivo)',
      social: byCat.social,
      entertainment: byCat.entertainment,
      communication: byCat.communication,
      study: byCat.study
    }
  ];

  const dayTotals = days.map(d => (d.social + d.entertainment + d.communication + d.study));
  const leisureTotals = days.map(d => (d.social + d.entertainment + d.communication));
  const avgLeisure = Math.round(leisureTotals.reduce((a, b) => a + b, 0) / Math.max(1, leisureTotals.length));

  const avgBadge = document.getElementById('st-weekly-avg-badge');
  if (avgBadge) {
    const avgStatus = getComparisonStatus(avgLeisure, goalMinutes);
    avgBadge.className = `st-status-chip ${avgStatus.cls}`;
    avgBadge.textContent = `Média semanal (lazer): ${formatDurationMinutes(avgLeisure)}/dia`;
  }

  const maxDayTotal = Math.max(...dayTotals, 180);
  const scaleMax = Math.max(240, goalMinutes * 1.25, maxDayTotal * 1.12);

  const goalLine = document.getElementById('st-goal-line');
  const goalLineLabel = document.getElementById('st-goal-line-label');
  if (goalLine) {
    const bottomPct = Math.min(92, Math.max(8, (goalMinutes / scaleMax) * 100));
    goalLine.style.bottom = `${bottomPct.toFixed(1)}%`;
  }
  if (goalLineLabel) goalLineLabel.textContent = `Objetivo: ${formatDurationMinutes(goalMinutes)}`;

  const barsRow = document.getElementById('st-weekly-bars');
  if (barsRow) {
    barsRow.innerHTML = '';
    days.forEach((d, idx) => {
      const total = d.social + d.entertainment + d.communication + d.study;
      const barHeightPct = Math.min(100, Math.max(6, (total / scaleMax) * 100));

      const segHtml = ['study', 'communication', 'entertainment', 'social'].map(cat => {
        const val = d[cat] || 0;
        if (val <= 0 || total <= 0) return '';
        const hPct = (val / total) * 100;
        return `<div class="st-seg ${cat}" style="height:${hPct.toFixed(1)}%;"></div>`;
      }).join('');

      const col = document.createElement('div');
      col.className = `st-day-col${idx === selectedWeeklyDayIdx ? ' selected' : ''}`;
      col.setAttribute('role', 'button');
      col.setAttribute('tabindex', '0');
      col.innerHTML = `
        <div class="st-bar-area">
          <div class="st-bar-stack" style="height:${barHeightPct.toFixed(1)}%;" title="${escapeHtml(d.label)}: ${formatDurationMinutes(total)}">
            ${segHtml}
          </div>
        </div>
        <span class="st-day-label">${escapeHtml(d.day)}</span>
      `;

      col.addEventListener('click', () => {
        selectedWeeklyDayIdx = idx;
        renderWeeklyScreenTimeChart();
      });

      barsRow.appendChild(col);
    });
  }

  const detailEl = document.getElementById('st-day-detail-strip');
  const sel = days[selectedWeeklyDayIdx] || days[days.length - 1];
  if (detailEl && sel) {
    const selLeisure = sel.social + sel.entertainment + sel.communication;
    const selTotal = selLeisure + sel.study;
    const diff = goalMinutes - selLeisure;
    const diffLabel = diff >= 0
      ? `${formatDurationMinutes(diff)} dentro do objetivo`
      : `${formatDurationMinutes(Math.abs(diff))} acima do objetivo`;

    detailEl.innerHTML = `
      <div><strong>${escapeHtml(sel.label)}</strong> • Total em tela: <span class="font-mono">${formatDurationMinutes(selTotal)}</span> (Lazer: <span class="font-mono">${formatDurationMinutes(selLeisure)}</span> • Foco: <span class="font-mono text-primary-accent">${formatDurationMinutes(sel.study)}</span>)</div>
      <span class="st-status-chip ${diff >= 0 ? 'ok' : 'over'}">${diffLabel}</span>
    `;
  }
}

function renderMonitoredApps() {
  const { st } = getTodayScreenTimeMetrics();
  const listEl = document.getElementById('st-apps-list');
  if (!listEl) return;
  listEl.innerHTML = '';

  const apps = [...(st.apps || [])]
    .filter(a => activeAppCategoryFilter === 'all' || a.category === activeAppCategoryFilter)
    .sort((a, b) => (Number(b.usedMinutes) || 0) - (Number(a.usedMinutes) || 0));

  if (apps.length === 0) {
    listEl.innerHTML = `<p class="text-sm text-tertiary" style="text-align:center; padding:18px;">Nenhum aplicativo nesta categoria.</p>`;
    return;
  }

  const limitOptions = [15, 30, 45, 60, 90, 120, 180];

  apps.forEach(app => {
    const used = Number(app.usedMinutes) || 0;
    const limit = Math.max(10, Number(app.limitMinutes) || 30);
    const pct = Math.min(100, Math.round((used / limit) * 100));
    const isStudy = app.category === 'study';

    let statusCls = 'ok';
    let statusText = 'Dentro do limite';
    let barCls = isStudy ? 'green' : 'teal';

    if (app.paused) {
      statusCls = 'paused';
      statusText = 'Pausado em Foco';
    } else if (!isStudy && used > limit) {
      statusCls = 'over';
      statusText = 'Acima do limite';
      barCls = 'amber';
    } else if (!isStudy && used / limit >= 0.85) {
      statusCls = 'warn';
      statusText = 'Próximo do limite';
      barCls = 'amber';
    }

    const opts = limitOptions.includes(limit) ? limitOptions : [...limitOptions, limit].sort((a, b) => a - b);
    const selectOptionsHtml = opts.map(m => `<option value="${m}" ${m === limit ? 'selected' : ''}>Limite ${formatDurationMinutes(m)}</option>`).join('');

    const row = document.createElement('div');
    row.className = `st-app-row${app.paused ? ' paused' : ''}`;
    row.innerHTML = `
      <div class="st-app-icon ${escapeHtml(app.category)}">
        ${getCategoryIconSvg(app.category)}
      </div>
      <div class="st-app-main">
        <div class="st-app-top">
          <div class="st-app-title-wrap">
            <span class="st-app-name">${escapeHtml(app.name)}</span>
            <span class="st-app-cat-tag">${escapeHtml(ST_CATEGORY_META[app.category]?.label || 'App')}</span>
            <span class="st-status-chip ${statusCls}">${statusText}</span>
          </div>
          <span class="st-app-usage-text">${formatDurationMinutes(used)} / ${formatDurationMinutes(limit)}</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill ${barCls}" style="width:${pct}%;"></div>
        </div>
      </div>
      <div class="st-app-controls">
        <button type="button" class="btn btn-glass btn-sm" data-app-add-10 title="Registrar +10 min de uso">+10m</button>
        <select class="st-limit-select" data-app-limit-select aria-label="Limite diário para ${escapeHtml(app.name)}">
          ${selectOptionsHtml}
        </select>
        ${!isStudy
          ? `<button type="button" class="btn ${app.paused ? 'btn-teal' : 'btn-glass'} btn-sm" data-app-pause>${app.paused ? 'Retomar' : 'Pausar'}</button>`
          : ''
        }
      </div>
    `;

    row.querySelector('[data-app-add-10]')?.addEventListener('click', () => {
      if (app.paused) {
        showToastNotification(`${app.name} está pausado no Modo Foco. Retome para registrar uso.`, true);
        return;
      }
      app.usedMinutes = (Number(app.usedMinutes) || 0) + 10;
      if (isStudy) {
        appState.studyMinutesToday = Math.max(Number(appState.studyMinutesToday) || 0, app.usedMinutes);
      }
      saveAppState();
      renderScreenTimePage();

      if (!isStudy && app.usedMinutes > app.limitMinutes) {
        showToastNotification(`Alerta de Bem-Estar: ${app.name} ultrapassou seu limite diário (${formatDurationMinutes(app.limitMinutes)}).`, true);
      }
    });

    row.querySelector('[data-app-limit-select]')?.addEventListener('change', (e) => {
      app.limitMinutes = parseInt(e.target.value, 10) || 30;
      saveAppState();
      renderScreenTimePage();
      showToastNotification(`Limite de ${app.name} atualizado para ${formatDurationMinutes(app.limitMinutes)}.`);
    });

    row.querySelector('[data-app-pause]')?.addEventListener('click', () => {
      app.paused = !app.paused;
      if (app.paused && !app.pauseRewarded) {
        app.pauseRewarded = true;
        appState.points += 10;
        showToastNotification(`${app.name} pausado em Foco! +10 PTS por reduzir distrações.`);
        renderRewardsStore();
      } else {
        showToastNotification(app.paused ? `${app.name} pausado em Foco.` : `${app.name} retomado.`);
      }
      saveAppState();
      renderScreenTimePage();
    });

    listEl.appendChild(row);
  });
}

function renderScreenTimePage() {
  updateDashboardScreenTimeSummary();
  renderScreenTimeDonut();
  renderScreenTimeComparison();
  renderWeeklyScreenTimeChart();
  renderMonitoredApps();
}

function stopScreenTimeLiveSim() {
  if (screenTimeLiveSimInterval) {
    clearInterval(screenTimeLiveSimInterval);
    screenTimeLiveSimInterval = null;
  }
  const simBtn = document.getElementById('btn-st-live-sim');
  if (simBtn) simBtn.textContent = 'Simular Monitoramento ao Vivo';
}

function initScreenTimeMonitor() {
  const periodToday = document.getElementById('st-period-today');
  const periodWeek = document.getElementById('st-period-week');
  const claimBonusBtn = document.getElementById('btn-claim-screentime-bonus');
  const pickupBtn = document.getElementById('btn-log-pickup');
  const goalMinus = document.getElementById('btn-goal-minus');
  const goalPlus = document.getElementById('btn-goal-plus');
  const simBtn = document.getElementById('btn-st-live-sim');
  const toggleAddBtn = document.getElementById('btn-toggle-add-app');
  const addForm = document.getElementById('form-add-monitored-app');

  if (periodToday && periodWeek) {
    periodToday.addEventListener('click', () => {
      screenTimePeriod = 'today';
      periodToday.classList.add('active');
      periodWeek.classList.remove('active');
      renderScreenTimeDonut();
    });
    periodWeek.addEventListener('click', () => {
      screenTimePeriod = 'week';
      periodWeek.classList.add('active');
      periodToday.classList.remove('active');
      renderScreenTimeDonut();
    });
  }

  if (claimBonusBtn) {
    claimBonusBtn.addEventListener('click', () => {
      const { st, leisureMinutes, goalMinutes } = getTodayScreenTimeMetrics();
      if (st.claimedDailyBonus || leisureMinutes > goalMinutes) return;

      st.claimedDailyBonus = true;
      appState.points += 50;
      saveAppState();
      renderScreenTimePage();
      renderRewardsStore();
      showToastNotification('Meta diária de tempo de tela validada! +50 PTS creditados.');
    });
  }

  if (pickupBtn) {
    pickupBtn.addEventListener('click', () => {
      const st = getScreenTimeState();
      st.pickupsToday = (Number(st.pickupsToday) || 0) + 1;
      saveAppState();
      renderScreenTimeDonut();
    });
  }

  if (goalMinus) {
    goalMinus.addEventListener('click', () => {
      const st = getScreenTimeState();
      st.dailyLimitMinutes = Math.max(30, (Number(st.dailyLimitMinutes) || 150) - 15);
      saveAppState();
      renderScreenTimePage();
    });
  }

  if (goalPlus) {
    goalPlus.addEventListener('click', () => {
      const st = getScreenTimeState();
      st.dailyLimitMinutes = Math.min(480, (Number(st.dailyLimitMinutes) || 150) + 15);
      saveAppState();
      renderScreenTimePage();
    });
  }

  if (simBtn) {
    simBtn.addEventListener('click', () => {
      if (screenTimeLiveSimInterval) {
        stopScreenTimeLiveSim();
        showToastNotification('Simulação ao vivo pausada.');
        return;
      }

      simBtn.textContent = 'Pausar Simulação ao Vivo';
      screenTimeLiveSimInterval = setInterval(() => {
        const st = getScreenTimeState();
        const candidate = (st.apps || []).find(a => !a.paused && (a.category === 'social' || a.category === 'entertainment'))
          || (st.apps || []).find(a => !a.paused);
        if (candidate) {
          candidate.usedMinutes = (Number(candidate.usedMinutes) || 0) + 1;
        }
        screenTimeSimTicks += 1;
        if (screenTimeSimTicks % 3 === 0) {
          st.pickupsToday = (Number(st.pickupsToday) || 0) + 1;
        }
        saveAppState();
        renderScreenTimePage();
      }, 3000);
      showToastNotification('Monitoramento ao vivo simulado iniciado (+1m a cada 3s).');
    });
  }

  document.querySelectorAll('[data-st-cat]').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('[data-st-cat]').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      activeAppCategoryFilter = tab.getAttribute('data-st-cat');
      renderMonitoredApps();
    });
  });

  if (toggleAddBtn && addForm) {
    toggleAddBtn.addEventListener('click', () => {
      const isVisible = addForm.style.display !== 'none';
      addForm.style.display = isVisible ? 'none' : 'block';
      toggleAddBtn.textContent = isVisible ? 'Adicionar Aplicativo' : 'Cancelar';
    });
  }

  if (addForm) {
    addForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('add-app-name')?.value.trim();
      const category = document.getElementById('add-app-category')?.value || 'social';
      const usedMinutes = Math.max(0, parseInt(document.getElementById('add-app-used')?.value, 10) || 0);
      const limitMinutes = Math.max(10, parseInt(document.getElementById('add-app-limit')?.value, 10) || 30);

      if (!name) return;

      const st = getScreenTimeState();
      st.apps.unshift({
        id: 'app-' + Date.now(),
        name,
        category,
        usedMinutes,
        limitMinutes,
        paused: false,
        pauseRewarded: false
      });

      addForm.reset();
      document.getElementById('add-app-used').value = '15';
      document.getElementById('add-app-limit').value = '30';
      addForm.style.display = 'none';
      if (toggleAddBtn) toggleAddBtn.textContent = 'Adicionar Aplicativo';

      saveAppState();
      renderScreenTimePage();
      showToastNotification(`Aplicativo "${name}" adicionado ao monitoramento.`);
    });
  }
}
