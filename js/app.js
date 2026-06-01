/* ============================================================
   Os 4 Jejuns Bíblicos — App (SPA, sem backend)
   ============================================================ */

(function () {
  const DATA = window.J4J_DATA;
  const $app  = document.getElementById('app-main');
  const $menu = document.getElementById('menu-list');
  const $fab  = document.getElementById('fab-tracker');

  /* ---------- STORAGE ---------- */
  const LS = {
    get(k, fb) {
      try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fb; }
      catch (e) { return fb; }
    },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
    del(k) { try { localStorage.removeItem(k); } catch (e) {} }
  };
  const KEY_ACTIVE    = 'j4j:activeFast';
  const KEY_PROGRESS  = (id) => `j4j:progress:${id}`;
  const KEY_JOURNAL   = (id, d) => `j4j:journal:${id}:${d}`;
  const KEY_COMPLETED = 'j4j:completed';

  /* ---------- HELPERS ---------- */
  const findFast = (id) => DATA.fasts.find(f => f.id === id);

  function todayISO() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${dd}`;
  }

  function daysBetween(isoStart, isoEnd) {
    const a = new Date(isoStart + 'T00:00:00');
    const b = new Date(isoEnd + 'T00:00:00');
    return Math.floor((b - a) / 86400000);
  }

  function formatBR(iso) {
    if (!iso) return '';
    const [y, m, d] = iso.split('-');
    return `${d}/${m}/${y}`;
  }

  function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise((resolve) => {
      const t = document.createElement('textarea');
      t.value = text; document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(t); resolve();
    });
  }

  function flashCopied(btn) {
    const old = btn.textContent;
    btn.textContent = '✓ Copiado';
    setTimeout(() => { btn.textContent = old; }, 1600);
  }

  function escape(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /* ---------- DRAWER ---------- */
  const $drawer = document.getElementById('drawer');
  const $overlay = document.getElementById('drawer-overlay');
  const $btnMenu = document.getElementById('btn-menu');
  const $btnClose = document.getElementById('btn-close-drawer');

  function openDrawer()  { $drawer.classList.add('open'); $overlay.classList.add('open'); }
  function closeDrawer() { $drawer.classList.remove('open'); $overlay.classList.remove('open'); }
  $btnMenu.addEventListener('click', openDrawer);
  $btnClose.addEventListener('click', closeDrawer);
  $overlay.addEventListener('click', closeDrawer);

  /* ---------- MENU ---------- */
  function renderMenu(activeRoute) {
    const groups = [
      { label: 'Início', links: [
        { href: '#/',         label: 'Capa',                icon: '✦' },
        { href: '#/welcome',  label: 'Como usar o guia',    icon: '✧' },
        { href: '#/fasts',    label: 'Os 4 Jejuns',         icon: '✶' }
      ]},
      { label: 'Os jejuns', links: DATA.fasts.map(f => ({
        href: `#/fast/${f.id}`,
        label: `${f.name} (${f.duration} ${f.unit})`,
        icon: f.ornament
      }))},
      { label: 'Sua prática', links: [
        { href: '#/tracker',  label: 'Rastreador de jejum', icon: '◐' },
        { href: '#/journal',  label: 'Diário de oração',    icon: '✎' },
        { href: '#/verses',   label: 'Versículo do dia',    icon: '✶' }
      ]},
      { label: 'Recursos', links: [
        { href: '#/prayers',  label: 'Biblioteca de orações', icon: '☩' },
        { href: '#/recipes',  label: 'Receitas & substituições', icon: '☘' },
        { href: '#/beginner', label: 'Guia do iniciante',    icon: '✧' }
      ]}
    ];

    let html = '';
    groups.forEach(g => {
      html += `<div class="drawer-section-label">${g.label}</div>`;
      g.links.forEach(l => {
        const active = activeRoute === l.href.slice(1) ? 'active' : '';
        html += `<a href="${l.href}" class="${active}"><span class="nav-icon">${l.icon}</span><span>${l.label}</span></a>`;
      });
    });
    $menu.innerHTML = html;
    $menu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeDrawer));
  }

  /* ---------- FAB ACTIVE TRACKER ---------- */
  function renderFab() {
    const active = LS.get(KEY_ACTIVE);
    if (!active) { $fab.style.display = 'none'; return; }
    const f = findFast(active.fastId);
    if (!f) { $fab.style.display = 'none'; return; }
    const day = Math.min(daysBetween(active.startDate, todayISO()) + 1, f.duration);
    $fab.style.display = 'inline-flex';
    $fab.innerHTML = `<span class="pulse"></span> Jejum de ${f.name} · Dia ${day}/${f.duration}`;
    $fab.href = '#/tracker';
  }

  /* ============================================================
     SCREENS
     ============================================================ */

  function screenCover() {
    return `
      <section class="cover container">
        <span class="cover-mark">✦</span>
        <h1>Os 4 Jejuns Bíblicos</h1>
        <p class="cover-sub">Guia prático dos jejuns de Daniel, Ester, Elias e Moisés.</p>

        <div class="verse">
          ${DATA.fasts[0].verseText}
          <span class="verse-ref">${DATA.fasts[0].verseRef}</span>
        </div>

        <div class="cover-cta">
          <a href="#/fasts" class="btn btn-primary btn-lg">Começar minha jornada</a>
          <div class="mt-3">
            <a href="#/welcome" class="btn btn-ghost">Como usar o guia →</a>
          </div>
        </div>

        <div class="ornament">✦ &nbsp; ✦ &nbsp; ✦</div>
      </section>
    `;
  }

  function screenWelcome() {
    return `
      <div class="container">
        <header class="section-head">
          <span class="eyebrow">Bem-vindo(a)</span>
          <h1>Como usar este guia</h1>
          <p>Este material foi feito para ser companheiro da sua prática — não substituto da oração nem da Palavra.</p>
        </header>

        <article class="card mb-3">
          <h3>O que você encontra aqui</h3>
          <p class="mt-1">Os quatro jejuns das Escrituras — Daniel, Ester, Elias e Moisés — apresentados com história bíblica, alimentação, preparação, cronograma, oração específica e versículos de apoio. Tudo organizado por dias.</p>
        </article>

        <article class="card mb-3">
          <h3>Como navegar</h3>
          <p class="mt-1">Use o menu no canto superior direito para acessar qualquer seção. Comece em <strong>Os 4 Jejuns</strong> para escolher por onde começar. Quando iniciar um jejum, o <strong>Rastreador</strong> conta os dias, marca seu progresso e guarda suas anotações automaticamente neste dispositivo.</p>
        </article>

        <article class="card mb-3">
          <h3>Anotações privadas</h3>
          <p class="mt-1">Tudo o que você escrever no <strong>Diário</strong> fica salvo apenas no seu navegador (não vai para servidor algum). Se quiser preservar suas anotações, copie-as para outro lugar antes de trocar de aparelho.</p>
        </article>

        <div class="note note-warn">
          <strong>Aviso de responsabilidade.</strong> Este material tem propósito espiritual e informativo. Pessoas com diabetes, hipertensão grave, transtornos alimentares, gestantes, lactantes, crianças e adolescentes em crescimento <strong>não devem iniciar jejuns prolongados sem acompanhamento médico.</strong> Em caso de dúvida, procure orientação profissional antes de começar.
        </div>

        <div class="center mt-4">
          <a href="#/fasts" class="btn btn-primary">Ver os 4 jejuns</a>
        </div>
      </div>
    `;
  }

  function screenFasts() {
    const cards = DATA.fasts.map(f => `
      <a href="#/fast/${f.id}" class="fast-card">
        <span class="fast-card-orn">${f.ornament}</span>
        <h3 class="fast-card-name">${f.name}</h3>
        <span class="fast-card-duration">${f.duration} ${f.unit}</span>
        <p class="fast-card-tag">${f.tagline}</p>
        <p class="fast-card-desc">${f.shortDesc}</p>
        <div class="fast-card-foot">
          <span class="fast-card-verse">${f.verseRef}</span>
          <span class="fast-card-arrow">→</span>
        </div>
      </a>
    `).join('');

    return `
      <div class="container">
        <header class="section-head">
          <span class="eyebrow">Escolha o seu jejum</span>
          <h1>Os 4 Jejuns Bíblicos</h1>
          <p>Quatro caminhos, quatro pessoas, quatro encontros. Comece pelo que mais fala ao seu momento.</p>
        </header>
        <div class="fast-grid">${cards}</div>
      </div>
    `;
  }

  function screenFastDetail(id, tab) {
    const f = findFast(id);
    if (!f) return `<div class="container"><p>Jejum não encontrado.</p></div>`;
    const T = tab || 'historia';

    const tabsHtml = [
      ['historia',  'História'],
      ['food',      'Alimentação'],
      ['prep',      'Preparação & quebra'],
      ['schedule',  'Cronograma'],
      ['prayer',    'Oração'],
      ['verses',    'Versículos']
    ].map(([key, label]) =>
      `<a class="tab ${T === key ? 'active' : ''}" href="#/fast/${id}/${key}">${label}</a>`
    ).join('');

    const panels = {
      historia: `
        <div class="tab-panel active">
          <h2>História bíblica</h2>
          <p>${f.story}</p>
          <div class="verse">${f.verseText}<span class="verse-ref">${f.verseRef}</span></div>
        </div>`,
      food: `
        <div class="tab-panel active">
          <h2>O que comer, beber e evitar</h2>
          <div class="list-block">
            <h3 class="eat">Pode comer</h3>
            <ul class="list">${f.food.eat.map(i => `<li><span class="list-bullet"></span><span>${i}</span></li>`).join('')}</ul>
          </div>
          <div class="list-block">
            <h3 class="drink">Pode beber</h3>
            <ul class="list">${f.food.drink.map(i => `<li><span class="list-bullet"></span><span>${i}</span></li>`).join('')}</ul>
          </div>
          <div class="list-block">
            <h3 class="avoid">Evitar</h3>
            <ul class="list">${f.food.avoid.map(i => `<li><span class="list-cross">✕</span><span>${i}</span></li>`).join('')}</ul>
          </div>
        </div>`,
      prep: `
        <div class="tab-panel active">
          <h2>Como começar</h2>
          <ul class="list">${f.preparation.map(i => `<li><span class="list-bullet"></span><span>${i}</span></li>`).join('')}</ul>
          <h2 class="mt-4">Como quebrar com segurança</h2>
          <ul class="list">${f.breaking.map(i => `<li><span class="list-bullet"></span><span>${i}</span></li>`).join('')}</ul>
        </div>`,
      schedule: `
        <div class="tab-panel active">
          <h2>Cronograma</h2>
          <div class="timeline">
            ${f.schedule.map(s => `
              <div class="timeline-item">
                <div class="timeline-phase">${s.phase}</div>
                <div class="timeline-days">${s.days}</div>
                <p class="timeline-focus">${s.focus}</p>
                <p class="timeline-tip">${s.tip}</p>
              </div>
            `).join('')}
          </div>
        </div>`,
      prayer: `
        <div class="tab-panel active">
          <h2>Oração deste jejum</h2>
          <div class="prayer-box">
            <p class="prayer-title">Jejum de ${f.name}</p>
            <p class="prayer-text">${f.prayer}</p>
            <div class="copy-row">
              <button class="btn btn-secondary btn-sm" data-copy="${escape(f.prayer)}">Copiar oração</button>
            </div>
          </div>
        </div>`,
      verses: `
        <div class="tab-panel active">
          <h2>Versículos de apoio</h2>
          ${f.dailyVerses.map(v => `<div class="verse">${v.text}<span class="verse-ref">${v.ref}</span></div>`).join('')}
          ${f.extraVerses ? `<h3 class="mt-3">Versículos extras</h3>${f.extraVerses.map(v => `<div class="verse">${v.text}<span class="verse-ref">${v.ref}</span></div>`).join('')}` : ''}
        </div>`
    };

    return `
      <div class="container">
        <header class="fast-detail-head">
          <div class="fast-card-orn">${f.ornament}</div>
          <h1>Jejum de ${f.name}</h1>
          <p class="fast-card-tag">${f.tagline}</p>
          <div class="fast-card-duration">${f.duration} ${f.unit}</div>
        </header>

        <div class="detail-cta-row">
          <a href="#/tracker?start=${f.id}" class="btn btn-primary">Iniciar este jejum</a>
          <a href="#/prayers" class="btn btn-secondary">Biblioteca de orações</a>
        </div>

        <nav class="tabs">${tabsHtml}</nav>
        ${panels[T] || panels.historia}
      </div>
    `;
  }

  /* ---------- TRACKER ---------- */
  function screenTracker(query) {
    const startFastId = (query && query.start) || null;
    let active = LS.get(KEY_ACTIVE);

    // Tela de início do tracker (sem jejum ativo ou começando um novo)
    if (!active || startFastId) {
      const preselect = startFastId || (active && active.fastId) || 'daniel';
      return `
        <div class="container tracker-start">
          <span class="eyebrow">Rastreador</span>
          <h2>Comece um novo jejum</h2>
          <p>Escolha qual jejum você vai praticar e a data em que começa. O app vai contar os dias e guardar seu progresso neste dispositivo.</p>
          <div class="flex" style="flex-direction:column; align-items:center; gap:0.5rem;">
            <select id="t-fast" class="select-input">
              ${DATA.fasts.map(f => `<option value="${f.id}" ${f.id === preselect ? 'selected' : ''}>${f.name} — ${f.duration} ${f.unit}</option>`).join('')}
            </select>
            <input id="t-date" type="date" class="date-input" value="${todayISO()}" />
            <button id="t-begin" class="btn btn-primary btn-lg">Começar</button>
            ${active ? `<button id="t-cancel" class="btn btn-ghost btn-sm">Cancelar e voltar ao jejum atual</button>` : ''}
          </div>
        </div>
      `;
    }

    // Tracker ativo
    const f = findFast(active.fastId);
    if (!f) { LS.del(KEY_ACTIVE); return screenTracker({}); }

    const totalDays = f.duration;
    const computedDay = daysBetween(active.startDate, todayISO()) + 1;
    let currentDay = active.viewDay || computedDay;
    if (currentDay < 1) currentDay = 1;
    if (currentDay > totalDays) currentDay = totalDays;

    const progress = LS.get(KEY_PROGRESS(f.id), {});
    const dayChecks = progress[currentDay] || {};
    const completedDays = Object.keys(progress).filter(d => {
      const c = progress[d];
      return c && c.water && c.prayer && c.verse && c.avoided;
    }).length;
    const pct = Math.min(100, Math.round((completedDays / totalDays) * 100));

    // Versículo do dia (cíclico)
    const verses = f.dailyVerses;
    const vIdx = (currentDay - 1) % verses.length;
    const dayVerse = verses[vIdx];

    return `
      <div class="container">
        <div class="tracker-head">
          <p class="tracker-fast-name">Jejum de ${f.name}</p>
          <div class="tracker-day">${currentDay}<span style="font-size:1.5rem; color: var(--ink-mute);"> / ${totalDays}</span></div>
          <p class="tracker-day-sub">Dia ${currentDay} de ${totalDays}</p>
          <div class="tracker-nav">
            <button class="btn btn-secondary btn-sm" id="t-prev" ${currentDay <= 1 ? 'disabled' : ''}>← Dia anterior</button>
            <button class="btn btn-secondary btn-sm" id="t-today">Hoje</button>
            <button class="btn btn-secondary btn-sm" id="t-next" ${currentDay >= totalDays ? 'disabled' : ''}>Próximo dia →</button>
          </div>
        </div>

        <div class="progress" aria-label="Progresso do jejum">
          <div class="progress-bar" style="width:${pct}%"></div>
        </div>
        <div class="progress-label">
          <span>${completedDays} de ${totalDays} dias completos</span>
          <span>${pct}%</span>
        </div>

        <div class="tracker-verse">
          <p class="prayer-title">Versículo do dia ${currentDay}</p>
          <div class="verse" style="margin:0.75rem 0 0;">${dayVerse.text}<span class="verse-ref">${dayVerse.ref}</span></div>
        </div>

        <h3 class="mt-4 mb-2">Checklist de hoje</h3>
        <div class="checklist" data-day="${currentDay}">
          ${checkRow('water',   'Bebi água em abundância ao longo do dia',    dayChecks.water)}
          ${checkRow('prayer',  'Fiz a oração do dia',                         dayChecks.prayer)}
          ${checkRow('verse',   'Li e meditei no versículo do dia',            dayChecks.verse)}
          ${checkRow('avoided', 'Mantive a fidelidade ao jejum (não infringi)', dayChecks.avoided)}
        </div>

        <div class="flex gap-2 mt-2" style="flex-wrap:wrap; justify-content:center;">
          <a href="#/journal" class="btn btn-secondary">✎ Abrir diário de hoje</a>
          <a href="#/fast/${f.id}" class="btn btn-ghost">Rever guia do jejum</a>
        </div>

        ${completedDays >= totalDays ? `
          <div class="note note-warn mt-4 center">
            🎉 Você cumpriu todos os dias deste jejum. <a href="#/certificate/${f.id}">Ver certificado de conclusão →</a>
          </div>
        ` : `
          <div class="center mt-4">
            <a href="#/certificate/${f.id}" class="btn btn-ghost">Antecipar tela de conclusão (preview)</a>
          </div>
        `}

        <div class="center mt-4">
          <button id="t-reset" class="btn btn-ghost btn-sm">Encerrar e iniciar outro jejum</button>
        </div>
      </div>
    `;
  }

  function checkRow(key, label, checked) {
    return `
      <div class="check-item ${checked ? 'checked' : ''}" data-key="${key}">
        <span class="check-box"></span>
        <span class="check-text">${label}</span>
      </div>
    `;
  }

  /* ---------- DIÁRIO ---------- */
  function screenJournal() {
    const active = LS.get(KEY_ACTIVE);
    if (!active) {
      return `
        <div class="container tracker-start">
          <span class="eyebrow">Diário</span>
          <h2>Nenhum jejum ativo</h2>
          <p>Para usar o diário, comece um jejum no rastreador.</p>
          <a href="#/tracker" class="btn btn-primary">Ir para o rastreador</a>
        </div>
      `;
    }
    const f = findFast(active.fastId);
    const computedDay = daysBetween(active.startDate, todayISO()) + 1;
    let day = active.viewDay || computedDay;
    if (day < 1) day = 1;
    if (day > f.duration) day = f.duration;

    const text = LS.get(KEY_JOURNAL(f.id, day), '') || '';

    // Lista de entradas anteriores
    const previous = [];
    for (let d = 1; d <= f.duration; d++) {
      if (d === day) continue;
      const t = LS.get(KEY_JOURNAL(f.id, d), '');
      if (t && t.trim()) previous.push({ day: d, text: t });
    }

    return `
      <div class="container">
        <header class="section-head">
          <span class="eyebrow">Jejum de ${f.name} · Dia ${day}</span>
          <h1>Diário de oração</h1>
          <p>Escreva como se sentiu hoje — física e espiritualmente. O texto é salvo automaticamente neste dispositivo.</p>
        </header>

        <textarea id="journal-text" class="journal-entry" placeholder="Hoje foi um dia em que...">${escape(text)}</textarea>
        <div class="journal-meta">
          <span>Dia ${day} de ${f.duration}</span>
          <span class="journal-save-status" id="save-status">Salvo automaticamente</span>
        </div>

        <div class="flex gap-2 mt-3" style="justify-content:center; flex-wrap:wrap;">
          <button class="btn btn-secondary btn-sm" id="j-prev" ${day <= 1 ? 'disabled' : ''}>← Dia anterior</button>
          <button class="btn btn-secondary btn-sm" id="j-today">Hoje</button>
          <button class="btn btn-secondary btn-sm" id="j-next" ${day >= f.duration ? 'disabled' : ''}>Próximo dia →</button>
        </div>

        ${previous.length ? `
          <section class="journal-list">
            <h3>Entradas anteriores</h3>
            ${previous.map(p => `
              <div class="journal-prev">
                <div class="journal-prev-day">Dia ${p.day}</div>
                <div class="journal-prev-text">${escape(p.text)}</div>
              </div>
            `).join('')}
          </section>
        ` : ''}
      </div>
    `;
  }

  /* ---------- BIBLIOTECA DE ORAÇÕES ---------- */
  function screenPrayers() {
    const list = [
      ...DATA.fasts.map(f => ({ title: `Oração do Jejum de ${f.name}`, text: f.prayer })),
      ...DATA.prayersExtra
    ];
    return `
      <div class="container">
        <header class="section-head">
          <span class="eyebrow">Recursos</span>
          <h1>Biblioteca de orações</h1>
          <p>Todas as orações dos quatro jejuns, mais orações de apoio. Toque em copiar para usar onde quiser.</p>
        </header>
        <div class="prayers-list">
          ${list.map(p => `
            <article class="prayer-box">
              <p class="prayer-title">${p.title}</p>
              <p class="prayer-text">${p.text}</p>
              <div class="copy-row">
                <button class="btn btn-secondary btn-sm" data-copy="${escape(p.text)}">Copiar</button>
              </div>
            </article>
          `).join('')}
        </div>
      </div>
    `;
  }

  /* ---------- RECEITAS ---------- */
  function screenRecipes() {
    return `
      <div class="container">
        <header class="section-head">
          <span class="eyebrow">Recursos</span>
          <h1>Receitas & substituições</h1>
          <p>Combinações simples para o Jejum de Daniel (e adaptações para os demais). Use o que houver na sua cozinha — o jejum não é gourmet.</p>
        </header>

        ${DATA.recipes.map(r => `
          <article class="card recipe">
            <h3 class="recipe-name">${r.name}</h3>
            <p class="recipe-desc">${r.desc}</p>
            <ul class="recipe-ing">
              ${r.ingredients.map(i => `<li>${i}</li>`).join('')}
            </ul>
          </article>
        `).join('')}

        <div class="note">
          <strong>Princípio geral:</strong> coma o que cresce do chão e pouco mais. Quanto mais simples e menos processado, mais alinhado ao espírito do jejum.
        </div>
      </div>
    `;
  }

  /* ---------- GUIA DO INICIANTE ---------- */
  function screenBeginner() {
    const b = DATA.beginnerTips;
    return `
      <div class="container">
        <header class="section-head">
          <span class="eyebrow">Para quem nunca jejuou</span>
          <h1>Guia do iniciante</h1>
          <p>Tudo o que ninguém te conta nos primeiros dias — sintomas, o que esperar e quando recuar.</p>
        </header>

        <article class="card mb-3">
          <h3>O que esperar</h3>
          <ul class="list mt-2">
            ${b.expect.map(t => `<li><span class="list-bullet"></span><span>${t}</span></li>`).join('')}
          </ul>
        </article>

        <article class="card mb-3">
          <h3>Dicas práticas</h3>
          <ul class="list mt-2">
            ${b.tips.map(t => `<li><span class="list-bullet"></span><span>${t}</span></li>`).join('')}
          </ul>
        </article>

        <article class="card mb-3" style="border-color: var(--gold-soft); background: #faf0db;">
          <h3>Quando parar e procurar ajuda</h3>
          <p class="mt-1">Pare imediatamente o jejum e busque orientação médica se aparecer:</p>
          <ul class="list mt-2">
            ${b.warning.map(t => `<li><span class="list-cross">!</span><span>${t}</span></li>`).join('')}
          </ul>
        </article>

        <div class="note note-warn">
          <strong>Atenção médica.</strong> ${b.medicalWarning}
        </div>
      </div>
    `;
  }

  /* ---------- VERSÍCULO DO DIA ---------- */
  function screenVerses() {
    // Rotação determinística pelo dia do ano
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    const dayOfYear = Math.floor((now - start) / 86400000);
    const list = DATA.supportVerses;
    const idx = dayOfYear % list.length;
    const v = list[idx];

    return `
      <div class="container">
        <header class="section-head">
          <span class="eyebrow">Recursos</span>
          <h1>Versículo do dia</h1>
          <p>Um versículo sobre jejum, fé e força — rotaciona a cada dia.</p>
        </header>

        <div class="verse-of-day">
          <div class="ornament">✦</div>
          <div class="verse">${v.text}<span class="verse-ref">${v.ref}</span></div>
          <div class="verse-actions">
            <button class="btn btn-secondary btn-sm" data-copy="${escape(v.text + ' — ' + v.ref)}">Copiar</button>
            <button class="btn btn-secondary btn-sm" id="v-shuffle">Sortear outro</button>
          </div>
        </div>

        <div class="ornament">✦ &nbsp; ✦ &nbsp; ✦</div>
      </div>
    `;
  }

  function shuffleVerse() {
    const list = DATA.supportVerses;
    const v = list[Math.floor(Math.random() * list.length)];
    const box = document.querySelector('.verse-of-day .verse');
    if (box) {
      box.innerHTML = `${v.text}<span class="verse-ref">${v.ref}</span>`;
      const btn = document.querySelector('.verse-of-day [data-copy]');
      if (btn) btn.setAttribute('data-copy', v.text + ' — ' + v.ref);
    }
  }

  /* ---------- CERTIFICADO ---------- */
  function screenCertificate(id) {
    const f = findFast(id);
    if (!f) return `<div class="container"><p>Não encontrado.</p></div>`;
    const completed = LS.get(KEY_COMPLETED, []);
    if (!completed.includes(id)) {
      completed.push(id);
      LS.set(KEY_COMPLETED, completed);
    }

    return `
      <div class="container">
        <article class="certificate">
          <span class="certificate-mark">${f.ornament}</span>
          <p class="certificate-eyebrow">Certificado de conclusão</p>
          <h1>Você completou o Jejum de ${f.name}</h1>
          <p>${f.duration} ${f.unit} de consagração — corpo, mente e espírito alinhados ao chamado.</p>
          <div class="verse">${f.closingVerse.text}<span class="verse-ref">${f.closingVerse.ref}</span></div>
          <p class="certificate-date">Concluído em ${formatBR(todayISO())}</p>
          <div class="cert-actions">
            <button class="btn btn-primary btn-sm" onclick="window.print()">Imprimir / salvar PDF</button>
            <a class="btn btn-secondary btn-sm" href="#/fasts">Iniciar outro jejum</a>
          </div>
        </article>
      </div>
    `;
  }

  /* ============================================================
     ROUTER
     ============================================================ */
  function parseHash() {
    const raw = (location.hash || '#/').slice(1);
    const [path, qs] = raw.split('?');
    const parts = path.split('/').filter(Boolean);
    const query = {};
    if (qs) qs.split('&').forEach(p => { const [k, v] = p.split('='); query[k] = decodeURIComponent(v || ''); });
    return { parts, query, path };
  }

  function render() {
    const { parts, query, path } = parseHash();
    let html = '';

    if (parts.length === 0) {
      html = screenCover();
    } else if (parts[0] === 'welcome') {
      html = screenWelcome();
    } else if (parts[0] === 'fasts') {
      html = screenFasts();
    } else if (parts[0] === 'fast') {
      html = screenFastDetail(parts[1], parts[2]);
    } else if (parts[0] === 'tracker') {
      html = screenTracker(query);
    } else if (parts[0] === 'journal') {
      html = screenJournal();
    } else if (parts[0] === 'prayers') {
      html = screenPrayers();
    } else if (parts[0] === 'recipes') {
      html = screenRecipes();
    } else if (parts[0] === 'beginner') {
      html = screenBeginner();
    } else if (parts[0] === 'verses') {
      html = screenVerses();
    } else if (parts[0] === 'certificate') {
      html = screenCertificate(parts[1]);
    } else {
      html = screenCover();
    }

    $app.innerHTML = html;
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    bindGlobalEvents();
    bindScreenEvents(parts);
    renderMenu(path || '/');
    renderFab();
  }

  /* ---------- EVENTOS GLOBAIS ---------- */
  function bindGlobalEvents() {
    $app.querySelectorAll('[data-copy]').forEach(btn => {
      btn.addEventListener('click', () => {
        copyToClipboard(btn.getAttribute('data-copy')).then(() => flashCopied(btn));
      });
    });
  }

  /* ---------- EVENTOS POR TELA ---------- */
  function bindScreenEvents(parts) {

    // Tracker — iniciar
    const tBegin = document.getElementById('t-begin');
    if (tBegin) {
      tBegin.addEventListener('click', () => {
        const fastId = document.getElementById('t-fast').value;
        const startDate = document.getElementById('t-date').value || todayISO();
        LS.set(KEY_ACTIVE, { fastId, startDate, viewDay: null });
        location.hash = '#/tracker';
      });
    }
    const tCancel = document.getElementById('t-cancel');
    if (tCancel) tCancel.addEventListener('click', () => { location.hash = '#/tracker'; });

    // Tracker — navegação de dias
    const navDay = (delta, goToday) => {
      const active = LS.get(KEY_ACTIVE);
      if (!active) return;
      const f = findFast(active.fastId);
      const computedDay = daysBetween(active.startDate, todayISO()) + 1;
      let day = active.viewDay || computedDay;
      if (goToday) day = computedDay;
      else day += delta;
      if (day < 1) day = 1;
      if (day > f.duration) day = f.duration;
      active.viewDay = day === computedDay ? null : day;
      LS.set(KEY_ACTIVE, active);
      render();
    };
    const tPrev  = document.getElementById('t-prev');
    const tNext  = document.getElementById('t-next');
    const tToday = document.getElementById('t-today');
    if (tPrev)  tPrev.addEventListener('click',  () => navDay(-1));
    if (tNext)  tNext.addEventListener('click',  () => navDay(1));
    if (tToday) tToday.addEventListener('click', () => navDay(0, true));

    // Tracker — checklist
    document.querySelectorAll('.check-item').forEach(row => {
      row.addEventListener('click', () => {
        const active = LS.get(KEY_ACTIVE); if (!active) return;
        const f = findFast(active.fastId);
        const dayWrap = row.closest('.checklist');
        const day = Number(dayWrap.getAttribute('data-day'));
        const key = row.getAttribute('data-key');
        const progress = LS.get(KEY_PROGRESS(f.id), {});
        const dayChecks = progress[day] || {};
        dayChecks[key] = !dayChecks[key];
        progress[day] = dayChecks;
        LS.set(KEY_PROGRESS(f.id), progress);
        row.classList.toggle('checked', !!dayChecks[key]);

        // Atualiza barra de progresso ao vivo
        const totalDays = f.duration;
        const completedDays = Object.keys(progress).filter(d => {
          const c = progress[d];
          return c && c.water && c.prayer && c.verse && c.avoided;
        }).length;
        const pct = Math.min(100, Math.round((completedDays / totalDays) * 100));
        const bar = document.querySelector('.progress-bar');
        if (bar) bar.style.width = pct + '%';
        const lbl = document.querySelector('.progress-label');
        if (lbl) lbl.innerHTML = `<span>${completedDays} de ${totalDays} dias completos</span><span>${pct}%</span>`;
      });
    });

    // Tracker — reset
    const tReset = document.getElementById('t-reset');
    if (tReset) tReset.addEventListener('click', () => {
      if (confirm('Encerrar o jejum atual? Seu progresso e diário ficam guardados, mas o rastreador volta à tela inicial.')) {
        LS.del(KEY_ACTIVE);
        render();
      }
    });

    // Diário — salvar
    const jTxt = document.getElementById('journal-text');
    if (jTxt) {
      const status = document.getElementById('save-status');
      let timer = null;
      jTxt.addEventListener('input', () => {
        const active = LS.get(KEY_ACTIVE); if (!active) return;
        const f = findFast(active.fastId);
        const computedDay = daysBetween(active.startDate, todayISO()) + 1;
        const day = active.viewDay || computedDay;
        if (status) status.textContent = 'Salvando…';
        clearTimeout(timer);
        timer = setTimeout(() => {
          LS.set(KEY_JOURNAL(f.id, day), jTxt.value);
          if (status) status.textContent = 'Salvo às ' + new Date().toLocaleTimeString().slice(0,5);
        }, 350);
      });
    }

    // Diário — navegação
    const setJournalDay = (delta, goToday) => {
      const active = LS.get(KEY_ACTIVE); if (!active) return;
      const f = findFast(active.fastId);
      const computedDay = daysBetween(active.startDate, todayISO()) + 1;
      let day = active.viewDay || computedDay;
      if (goToday) day = computedDay;
      else day += delta;
      if (day < 1) day = 1;
      if (day > f.duration) day = f.duration;
      active.viewDay = day === computedDay ? null : day;
      LS.set(KEY_ACTIVE, active);
      render();
    };
    const jPrev  = document.getElementById('j-prev');
    const jNext  = document.getElementById('j-next');
    const jToday = document.getElementById('j-today');
    if (jPrev)  jPrev.addEventListener('click',  () => setJournalDay(-1));
    if (jNext)  jNext.addEventListener('click',  () => setJournalDay(1));
    if (jToday) jToday.addEventListener('click', () => setJournalDay(0, true));

    // Versículo — sortear
    const vBtn = document.getElementById('v-shuffle');
    if (vBtn) vBtn.addEventListener('click', shuffleVerse);
  }

  /* ---------- INIT ---------- */
  window.addEventListener('hashchange', render);
  render();
})();
