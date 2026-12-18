/* Projects: a card carousel and a modal with a screenshot carousel.
   Text is bilingual; the page's [lang] rules show the active language. */
(function () {
  var base = 'img/projects/';

  var projects = [
    {
      id: 'wagering', cover: '01-architecture.png', coverPt: '01-architecture.pt.png',
      title: 'Distributed Wagering Processor',
      tag: {
        en: 'Moves money for game bets exactly once, even through duplicates, races and crashes.',
        pt: 'Movimenta o dinheiro de apostas exatamente uma vez, mesmo com duplicatas, concorrência e falhas.'
      },
      text: {
        en: 'A backend service that applies game bets, wins, refunds and rollbacks to player wallets exactly once, over HTTP or SQS. Idempotency keys, per-wallet locking, a transactional outbox and inbox, and an append-only ledger with reconciliation keep it correct under duplicates, races, out-of-order messages and crashes. Backed by 188 tests against real PostgreSQL and SQS.',
        pt: 'Serviço backend que aplica apostas, ganhos, estornos e reversões às carteiras dos jogadores exatamente uma vez, via HTTP ou SQS. Chaves de idempotência, bloqueio por carteira, outbox e inbox transacionais e um ledger imutável com reconciliação garantem a consistência diante de duplicatas, concorrência, mensagens fora de ordem e falhas. Coberto por 188 testes contra PostgreSQL e SQS reais.'
      },
      stack: 'TypeScript · NestJS · PostgreSQL · MikroORM · Amazon SQS · Docker',
      links: [{ href: 'https://github.com/BrunoDamacena/distributed-wagering-processor', en: 'Source code', pt: 'Código-fonte' }],
      images: [
        ['01-architecture.png', 'One transaction per operation, SQS only as transport', 'Uma transação por operação, SQS apenas como transporte', '01-architecture.pt.png'],
        ['02-idempotency.png', 'Idempotency: the same request twice debits once', 'Idempotência: a mesma requisição duas vezes debita uma só vez', '02-idempotency.pt.png'],
        ['03-concurrency.png', 'Concurrency: 20 parallel bets, never overdrawn', 'Concorrência: 20 apostas paralelas, sem saldo negativo', '03-concurrency.pt.png'],
        ['04-out-of-order.png', 'A refund that arrives before its bet resolves on its own', 'Um estorno que chega antes da aposta se resolve sozinho', '04-out-of-order.pt.png'],
        ['05-ledger.png', 'Append-only ledger and reconciliation', 'Ledger imutável e reconciliação', '05-ledger.pt.png'],
        ['06-tests.png', '188 tests against real PostgreSQL and SQS', '188 testes contra PostgreSQL e SQS reais', '06-tests.pt.png']
      ]
    },
    {
      id: 'bus-tracker', cover: '2-following-the-bus.png',
      title: 'School Bus Live Tracking',
      tag: {
        en: 'Parents follow their child\'s school bus live, backed by MQTT telemetry and geofencing.',
        pt: 'Pais acompanham o ônibus escolar dos filhos ao vivo, com telemetria MQTT e geofencing.'
      },
      text: {
        en: 'Buses publish GPS positions over MQTT; the backend detects when each child boards and arrives using 50 m geofences, and streams updates to the right parent over WebSockets. A guardian sees the bus only while their own child is on board. Layered architecture, 200+ tests, and a one-command Docker Compose deployment. The buses in the demo are simulated.',
        pt: 'Os ônibus publicam posições GPS via MQTT; o backend detecta o embarque e a chegada de cada criança com geofences de 50 m e envia atualizações ao responsável certo por WebSockets. O responsável só vê o ônibus enquanto o próprio filho está a bordo. Arquitetura em camadas, mais de 200 testes e deploy com um único comando via Docker Compose. Os ônibus da demonstração são simulados.'
      },
      stack: 'Python · FastAPI · MQTT · WebSockets · PostgreSQL · Docker',
      links: [
        { href: 'https://bus-tracker.brunodamacena.dev', en: 'Live demo', pt: 'Demonstração' },
        { href: 'https://github.com/BrunoDamacena/bus-tracker', en: 'Source code', pt: 'Código-fonte' }
      ],
      images: [
        ['1-sign-in.png', 'Guardians sign in with their own account', 'Responsáveis entram com a própria conta'],
        ['2-following-the-bus.png', 'Following two siblings live in Belo Horizonte', 'Acompanhando dois irmãos ao vivo em Belo Horizonte'],
        ['3-boarding-along-the-route.png', 'Three children boarding at different stops', 'Três crianças embarcando em paradas diferentes'],
        ['4-sao-paulo.png', 'Another bus, running at the same time in São Paulo', 'Outro ônibus, ao mesmo tempo em São Paulo'],
        ['5-rio-dropped-off.png', 'Trip complete in Rio de Janeiro: both children dropped off', 'Viagem concluída no Rio de Janeiro: as duas crianças deixadas na escola'],
        ['6-rest-api.png', 'REST API documented with OpenAPI', 'API REST documentada com OpenAPI'],
        ['7-architecture.png', 'How devices, broker, API, database and browser fit together', 'Como dispositivos, broker, API, banco e navegador se conectam']
      ]
    },
    {
      id: 'envo', cover: '01-plan.png',
      title: 'Envo',
      tag: {
        en: 'Multi-currency envelope budgeting for a household.',
        pt: 'Orçamento por envelopes, com várias moedas, para uma família.'
      },
      text: {
        en: 'A private budgeting web app for my household, inspired by YNAB. Every unit of money gets a job before it is spent, and BRL, USD and EUR are budgeted separately. Money is stored as integer minor units, the budget math is a pure, heavily tested function, and the API client is generated from OpenAPI. Self-hosted with encrypted backups. Screenshots use demo data.',
        pt: 'Aplicativo web privado de orçamento para a minha casa, inspirado no YNAB. Cada centavo recebe uma função antes de ser gasto, e BRL, USD e EUR são orçados separadamente. Valores são inteiros em unidades mínimas, o cálculo do orçamento é uma função pura e muito testada, e o cliente da API é gerado a partir do OpenAPI. Hospedado em casa, com backups criptografados. As capturas usam dados fictícios.'
      },
      stack: 'NestJS · PostgreSQL · Prisma · React · TypeScript · Docker',
      links: [],
      images: [
        ['01-plan.png', 'The monthly plan: every unit of money gets a job', 'O plano mensal: cada centavo recebe uma função'],
        ['02-account-register.png', 'Account register with scheduled transactions', 'Extrato da conta com transações agendadas'],
        ['03-spending-breakdown.png', 'Where the money went', 'Para onde o dinheiro foi'],
        ['04-spending-trends.png', 'Spending over twelve months', 'Gastos ao longo de doze meses'],
        ['05-net-worth.png', 'Net worth, assets against debts', 'Patrimônio líquido, ativos contra dívidas'],
        ['06-income-vs-expense.png', 'Income versus expense', 'Receitas versus despesas'],
        ['07-exchanges.png', 'Currency exchanges at the rate you really got', 'Câmbio pela taxa realmente obtida']
      ]
    },
    {
      id: 'office', cover: '02-search.png',
      title: 'The Office Quotes',
      tag: {
        en: 'REST API and web app to search 60,000 lines from The Office.',
        pt: 'API REST e aplicação web para buscar 60.000 falas de The Office.'
      },
      text: {
        en: 'A REST API and web interface over the show\'s transcript: 59,915 lines across 186 episodes. Search groups repeated lines, characters and episodes can be browsed, and filters live in the URL. NestJS, TypeORM and MySQL with migrations, validation, rate limiting and caching, containerized and published through Cloudflare Tunnel. Unofficial fan project.',
        pt: 'API REST e interface web sobre o roteiro da série: 59.915 falas em 186 episódios. A busca agrupa falas repetidas, é possível navegar por personagens e episódios, e os filtros ficam na URL. NestJS, TypeORM e MySQL com migrações, validação, limite de requisições e cache, em contêineres e publicado via Cloudflare Tunnel. Projeto de fã não oficial.'
      },
      stack: 'NestJS · TypeORM · MySQL · React · Docker',
      links: [{ href: 'https://theofficequotes.brunodamacena.dev', en: 'Live site', pt: 'Site' }],
      images: [
        ['02-search.png', 'Search that groups repeated lines and counts them', 'Busca que agrupa falas repetidas e as conta'],
        ['01-random.png', 'A random quote, one click at a time', 'Uma frase aleatória a cada clique'],
        ['03-characters.png', 'Characters ranked by how much they say', 'Personagens ordenados pelo número de falas'],
        ['04-character.png', 'Every line from a single character', 'Todas as falas de um personagem'],
        ['05-episodes.png', 'Episodes filtered by season or title', 'Episódios filtrados por temporada ou título'],
        ['06-transcript.png', 'Full transcripts, scene by scene', 'Roteiros completos, cena a cena'],
        ['07-api-docs.png', 'Interactive API documentation', 'Documentação interativa da API']
      ]
    },
    {
      id: 'poker', cover: '01-api-overview.png',
      title: 'Poker Hand Evaluation API',
      tag: {
        en: 'Deals five-card hands and decides the winner, safely under concurrency.',
        pt: 'Distribui mãos de cinco cartas e decide o vencedor, com segurança sob concorrência.'
      },
      text: {
        en: 'A REST API that creates decks, deals five-card hands and ranks them from High Card to Royal Flush, including tie-breaks, kickers and ace-low straights. The deck row is locked while cards are drawn, so a card is never dealt twice. End-to-end tests run against PostgreSQL with Testcontainers.',
        pt: 'API REST que cria baralhos, distribui mãos de cinco cartas e as classifica de Carta Alta a Royal Flush, com desempate, kickers e sequência com ás baixo. A linha do baralho é bloqueada durante a compra, então uma carta nunca é entregue duas vezes. Testes end-to-end rodam em PostgreSQL com Testcontainers.'
      },
      stack: 'TypeScript · NestJS · TypeORM · PostgreSQL · Testcontainers',
      links: [{ href: 'https://github.com/BrunoDamacena/poker-app', en: 'Source code', pt: 'Código-fonte' }],
      images: [
        ['01-api-overview.png', 'The API at a glance', 'A API em resumo'],
        ['02-deal-hand.png', 'Dealing a five-card hand', 'Distribuindo uma mão de cinco cartas'],
        ['03-evaluation.png', 'Ranking the hands and naming the winner', 'Classificando as mãos e apontando o vencedor'],
        ['04-deck-in-use.png', 'One deck, one game', 'Um baralho, um jogo'],
        ['05-data-model.png', 'Data model', 'Modelo de dados']
      ]
    },
    {
      id: 'groceries', cover: '04-stock-desktop.png',
      title: 'Groceries List',
      tag: {
        en: 'Shared, real-time, offline-first shopping list and pantry.',
        pt: 'Lista de compras e despensa compartilhadas, em tempo real e com suporte offline.'
      },
      text: {
        en: 'A shared grocery list and home pantry for a two-person household. Ticking an item off on one phone updates the other within about a second through Server-Sent Events, and it keeps working offline through a change queue. Typo matching uses Levenshtein distance, with no external AI service. NestJS, Prisma and PostgreSQL; the interface is in Portuguese.',
        pt: 'Lista de compras e despensa compartilhadas para uma casa com duas pessoas. Marcar um item em um celular atualiza o outro em cerca de um segundo via Server-Sent Events, e tudo continua funcionando offline graças a uma fila de alterações. A correção de erros de digitação usa distância de Levenshtein, sem serviço de IA externo. NestJS, Prisma e PostgreSQL.'
      },
      stack: 'NestJS · Prisma · PostgreSQL · React · SSE · Docker',
      links: [],
      images: [
        ['01-shopping-list.png', 'The shopping list, grouped by store section', 'A lista de compras, agrupada por seção do mercado'],
        ['02-tick-off-undo.png', 'Tick off an item, with one tap to undo', 'Marque um item, com um toque para desfazer'],
        ['03-quick-add.png', 'Quick add with suggestions and automatic categories', 'Adição rápida com sugestões e categorias automáticas'],
        ['04-stock-desktop.png', 'The pantry on desktop', 'A despensa no computador'],
        ['05-item-details.png', 'Item details: photo, category, stock and reminder frequency', 'Detalhes do item: foto, categoria, estoque e frequência do lembrete'],
        ['06-reminders.png', 'Restock reminders', 'Lembretes de reposição']
      ]
    }
  ];

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function both(en, pt, tag) {
    tag = tag || 'span';
    return '<' + tag + ' lang="en">' + esc(en) + '</' + tag + '><' + tag + ' lang="pt">' + esc(pt) + '</' + tag + '>';
  }

  /* ---------- Card carousel ---------- */
  var track = document.getElementById('project-track');
  var cardPrev = document.getElementById('project-prev');
  var cardNext = document.getElementById('project-next');
  if (!track) return;

  function cardsHtml(clone) {
    return projects.map(function (p, i) {
      return '<li class="project-card"' + (clone ? ' aria-hidden="true"' : '') + '>' +
        '<button type="button" class="project-open" data-index="' + i + '"' + (clone ? ' tabindex="-1"' : '') + '>' +
        (p.coverPt
          ? '<img lang="en" src="' + base + p.id + '/' + p.cover + '" alt="" loading="lazy">' +
            '<img lang="pt" src="' + base + p.id + '/' + p.coverPt + '" alt="" loading="lazy">'
          : '<img src="' + base + p.id + '/' + p.cover + '" alt="" loading="lazy">') +
        '<span class="project-title">' + esc(p.title) + '</span>' +
        both(p.tag.en, p.tag.pt, 'span').replace(/<span lang/g, '<span class="project-tag" lang') +
        '</button></li>';
    }).join('');
  }
  /* Three identical sets: the visitor stays in the middle one, and when scrolling settles
     in a clone set the track jumps by one set's width, which looks identical. */
  track.innerHTML = cardsHtml(true) + cardsHtml(false) + cardsHtml(true);

  /* Circular: previous and next always move by one card, in either direction, with no jump. */
  var AUTO_MS = 6000;
  var timer = null, hovering = false, touching = false;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function cardStep() {
    var c = track.querySelector('.project-card');
    var gap = parseFloat(getComputedStyle(track).columnGap) || 16;
    return c ? c.getBoundingClientRect().width + gap : 260;
  }
  function setWidth() { return cardStep() * projects.length; }
  function jump(by) {
    track.style.scrollSnapType = 'none';
    track.scrollLeft += by;
    track.style.scrollSnapType = '';
  }
  function normalize() {
    var w = setWidth();
    if (track.scrollLeft < w - 2) jump(w);
    else if (track.scrollLeft >= 2 * w - 2) jump(-w);
  }
  function showNext() { track.scrollBy({ left: cardStep(), behavior: 'smooth' }); }
  function showPrev() { track.scrollBy({ left: -cardStep(), behavior: 'smooth' }); }

  var settle = null;
  track.addEventListener('scroll', function () {
    clearTimeout(settle);
    settle = setTimeout(normalize, 120);
  }, { passive: true });
  function centre() { track.style.scrollSnapType = 'none'; track.scrollLeft = setWidth(); track.style.scrollSnapType = ''; }
  var lastWidth = window.innerWidth;
  window.addEventListener('resize', function () {
    if (window.innerWidth !== lastWidth) { lastWidth = window.innerWidth; centre(); }
  });
  window.addEventListener('load', centre);
  centre();

  /* Auto-roll, paused while the visitor is interacting, the tab is hidden or a modal is open. */
  function stopAuto() { clearInterval(timer); timer = null; }
  function startAuto() {
    stopAuto();
    if (reduceMotion || hovering || touching || document.hidden) return;
    timer = setInterval(function () {
      var open = document.getElementById('project-modal');
      if (!(open && open.open)) showNext();
    }, AUTO_MS);
  }

  cardPrev.addEventListener('click', function () { showPrev(); startAuto(); });
  cardNext.addEventListener('click', function () { showNext(); startAuto(); });
  var box = track.parentNode;
  box.addEventListener('mouseenter', function () { hovering = true; stopAuto(); });
  box.addEventListener('mouseleave', function () { hovering = false; startAuto(); });
  track.addEventListener('touchstart', function () { touching = true; stopAuto(); }, { passive: true });
  track.addEventListener('touchend', function () { touching = false; startAuto(); }, { passive: true });
  document.addEventListener('visibilitychange', startAuto);
  startAuto();

  /* ---------- Modal ---------- */
  var dialog = document.getElementById('project-modal');
  var body = document.getElementById('project-modal-body');
  var current = null, slide = 0, opener = null;

  function openProject(i, trigger) {
    current = projects[i];
    slide = 0;
    opener = trigger;
    var p = current;
    body.innerHTML =
      '<div class="pm-viewer">' +
        '<ul class="pm-track" id="pm-track" tabindex="0" aria-label="' + esc(p.title) + '">' +
          p.images.map(function (im) {
            var pic = im[3]
              ? '<img lang="en" src="' + base + p.id + '/' + im[0] + '" alt="' + esc(im[1]) + '">' +
                '<img lang="pt" src="' + base + p.id + '/' + im[3] + '" alt="' + esc(im[2]) + '">'
              : '<img src="' + base + p.id + '/' + im[0] + '" alt="' + esc(im[1]) + '">';
            return '<li class="pm-slide">' + pic + '</li>';
          }).join('') +
        '</ul>' +
        '<button type="button" class="pm-nav pm-prev" aria-label="Previous image">&#8249;</button>' +
        '<button type="button" class="pm-nav pm-next" aria-label="Next image">&#8250;</button>' +
      '</div>' +
      '<div class="pm-bar"><span class="pm-caption" id="pm-caption"></span><span class="pm-count" id="pm-count"></span></div>' +
      '<div class="pm-text">' +
        '<h3 id="project-modal-title">' + esc(p.title) + '</h3>' +
        '<p>' + both(p.text.en, p.text.pt) + '</p>' +
        '<p class="pm-stack">' + esc(p.stack) + '</p>' +
        (p.links.length ? '<p class="pm-links">' + p.links.map(function (l) {
          return '<a href="' + l.href + '" target="_blank" rel="noopener">' + both(l.en, l.pt) + '</a>';
        }).join(' · ') + '</p>' : '') +
      '</div>';

    var t = document.getElementById('pm-track');
    t.addEventListener('scroll', function () {
      var n = Math.round(t.scrollLeft / t.clientWidth);
      if (n !== slide) { slide = n; updateSlide(); }
    }, { passive: true });
    body.querySelector('.pm-prev').addEventListener('click', function () { go(-1); });
    body.querySelector('.pm-next').addEventListener('click', function () { go(1); });
    updateSlide();
    document.documentElement.classList.add('modal-open');
    dialog.showModal();
    t.scrollLeft = 0;
  }

  function go(d) {
    var t = document.getElementById('pm-track');
    var n = Math.max(0, Math.min(current.images.length - 1, slide + d));
    t.scrollTo({ left: n * t.clientWidth, behavior: 'smooth' });
  }

  function updateSlide() {
    var im = current.images[slide];
    document.getElementById('pm-caption').innerHTML = both(im[1], im[2]);
    document.getElementById('pm-count').textContent = (slide + 1) + ' / ' + current.images.length;
    body.querySelector('.pm-prev').disabled = slide === 0;
    body.querySelector('.pm-next').disabled = slide === current.images.length - 1;
  }

  track.addEventListener('click', function (e) {
    var b = e.target.closest('.project-open');
    if (b) openProject(+b.getAttribute('data-index'), b);
  });
  dialog.addEventListener('click', function (e) {
    if (e.target === dialog || e.target.closest('.pm-close')) dialog.close();
  });
  dialog.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { go(-1); e.preventDefault(); }
    if (e.key === 'ArrowRight') { go(1); e.preventDefault(); }
  });
  dialog.addEventListener('close', function () {
    document.documentElement.classList.remove('modal-open');
    body.innerHTML = '';
    if (opener) opener.focus();
  });
})();
