/**
 * 世界戰車檔案館 — 互動控制器（純原生 JavaScript，無任何框架依賴）
 * 負責目錄篩選、排序、搜尋、三車規格對比矩陣以及詳細檔案彈窗
 */

import { TANKS, renderTankBlueprintSVG } from './data.js';

const MAX_COMPARE = 3;

const state = {
  region: 'all',
  searchQuery: '',
  sortBy: 'default',
  compareIds: ['m1a2-sepv3', 'leopard-2a7v', 'k2-black-panther'],
  activeTankId: null,
  dialogViewMode: 'photo' // 'photo' | 'blueprint'
};

// 常用 DOM 參照
const elements = {
  tankGrid: document.getElementById('tank-grid'),
  emptyState: document.getElementById('empty-state'),
  filterTabs: Array.from(document.querySelectorAll('.filter-tab')),
  searchInput: document.getElementById('tank-search-input'),
  sortSelect: document.getElementById('tank-sort-select'),
  resetFiltersBtn: document.getElementById('reset-filters-btn'),
  compareCountBadge: document.getElementById('compare-count-badge'),
  compareSelectorBar: document.getElementById('compare-selector-bar'),
  compareMatrixContainer: document.getElementById('compare-matrix-container'),
  resetCompareBtn: document.getElementById('reset-compare-btn'),
  dialog: document.getElementById('tank-detail-dialog'),
  dialogAccession: document.getElementById('dialog-accession'),
  dialogBody: document.getElementById('dialog-body'),
  dialogCloseBtn: document.getElementById('dialog-close-btn')
};

function escapeHtml(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function getPowerToWeight(tank) {
  return tank.horsepower / tank.weightTons;
}

function getFilteredAndSortedTanks() {
  const query = state.searchQuery.trim().toLowerCase();

  const filtered = TANKS.filter((tank) => {
    const matchesRegion = state.region === 'all' || tank.region === state.region;
    if (!matchesRegion) return false;
    if (!query) return true;

    const haystack = [
      tank.name,
      tank.englishName,
      tank.country,
      tank.mainGun,
      tank.engine,
      tank.summary
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(query);
  });

  const sorted = [...filtered];
  switch (state.sortBy) {
    case 'weight-desc':
      sorted.sort((a, b) => b.weightTons - a.weightTons);
      break;
    case 'speed-desc':
      sorted.sort((a, b) => b.topSpeedKmh - a.topSpeedKmh);
      break;
    case 'pwr-desc':
      sorted.sort((a, b) => getPowerToWeight(b) - getPowerToWeight(a));
      break;
    case 'year-desc':
      sorted.sort((a, b) => b.serviceYear - a.serviceYear);
      break;
    default:
      break;
  }

  return sorted;
}

function renderBlueprintBox(tank) {
  return `
    <div class="blueprint-stage">
      <div class="blueprint-header">
        <span>${escapeHtml(tank.accession)}</span>
        <span>技術側視線圖 · 1:${tank.roadwheels} 路輪構型</span>
      </div>
      <div class="blueprint-svg-wrap">
        ${renderTankBlueprintSVG(tank)}
      </div>
      <div class="blueprint-footer">
        <span>${escapeHtml(tank.dimensions)}</span>
        <span>${tank.weightTons.toFixed(1)} t</span>
      </div>
    </div>
  `;
}

function renderCardMedia(tank) {
  if (tank.photo) {
    return `
      <img
        src="${escapeHtml(tank.photo)}"
        alt="${escapeHtml(tank.country)} ${escapeHtml(tank.name)} 實車影像"
        referrerpolicy="no-referrer"
        loading="lazy"
        class="tank-photo"
        onerror="this.style.display='none'; this.nextElementSibling.hidden=false;"
      />
      <div class="photo-fallback" hidden>
        ${renderTankBlueprintSVG(tank)}
        <span>${escapeHtml(tank.name)}</span>
      </div>
    `;
  }
  return renderBlueprintBox(tank);
}

function renderTankCatalog() {
  const tanks = getFilteredAndSortedTanks();

  if (tanks.length === 0) {
    elements.tankGrid.innerHTML = '';
    elements.tankGrid.hidden = true;
    elements.emptyState.hidden = false;
    return;
  }

  elements.tankGrid.hidden = false;
  elements.emptyState.hidden = true;

  elements.tankGrid.innerHTML = tanks
    .map((tank) => {
      const isSelected = state.compareIds.includes(tank.id);
      const pwr = getPowerToWeight(tank).toFixed(1);

      return `
        <article class="tank-card" data-tank-id="${escapeHtml(tank.id)}">
          <div class="tank-card-media">
            <button
              type="button"
              class="tank-card-media-trigger"
              data-action="open-detail"
              data-id="${escapeHtml(tank.id)}"
              aria-label="檢視 ${escapeHtml(tank.name)} 詳細技術檔案"
            >
              ${renderCardMedia(tank)}
            </button>
          </div>

          <div class="tank-card-body">
            <p class="card-meta-line">
              <span>${escapeHtml(tank.country)}</span>
              <span aria-hidden="true">·</span>
              <span>服役 ${tank.serviceYear}</span>
              <span aria-hidden="true">·</span>
              <span class="tabular-nums">${tank.weightTons.toFixed(1)} t</span>
            </p>
            <h3 class="card-title">${escapeHtml(tank.name)}</h3>
            <p class="card-summary">${escapeHtml(tank.summary)}</p>

            <dl class="card-specs">
              <div class="spec-cell">
                <dt>主要武裝</dt>
                <dd>${escapeHtml(tank.mainGun.replace(' 滑膛砲', ''))}</dd>
              </div>
              <div class="spec-cell">
                <dt>推重比 / 極速</dt>
                <dd class="tabular-nums">${pwr} hp/t · ${tank.topSpeedKmh} km/h</dd>
              </div>
            </dl>

            <div class="card-actions">
              <button
                type="button"
                class="btn btn-secondary"
                data-action="open-detail"
                data-id="${escapeHtml(tank.id)}"
              >
                檢視檔案
              </button>
              <button
                type="button"
                class="btn ${isSelected ? 'btn-compare-active' : 'btn-secondary'}"
                data-action="toggle-compare"
                data-id="${escapeHtml(tank.id)}"
                aria-pressed="${isSelected ? 'true' : 'false'}"
              >
                ${isSelected ? '已選入對比 ✓' : '+ 加入對比'}
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

function renderCompareSection() {
  elements.compareCountBadge.textContent = String(state.compareIds.length);

  // 渲染 3 個快速下拉選單槽位
  const slotHtml = [0, 1, 2]
    .map((slotIndex) => {
      const selectedId = state.compareIds[slotIndex] || '';
      const options = TANKS.map((t) => {
        const selectedAttr = t.id === selectedId ? 'selected' : '';
        return `<option value="${escapeHtml(t.id)}" ${selectedAttr}>${escapeHtml(t.country)} — ${escapeHtml(t.name)}</option>`;
      }).join('');

      return `
        <div class="compare-slot">
          <label class="compare-slot-label" for="compare-slot-${slotIndex}">
            對比欄位 0${slotIndex + 1}
          </label>
          <select id="compare-slot-${slotIndex}" data-slot-index="${slotIndex}" class="compare-slot-select">
            <option value="">（不選取）</option>
            ${options}
          </select>
        </div>
      `;
    })
    .join('');

  elements.compareSelectorBar.innerHTML = slotHtml;

  const selectedTanks = state.compareIds
    .map((id) => TANKS.find((t) => t.id === id))
    .filter(Boolean);

  if (selectedTanks.length === 0) {
    elements.compareMatrixContainer.innerHTML = `
      <div class="compare-empty-notice">
        尚未選取任何戰車。請從上方下拉選單挑選，或在圖鑑卡片點擊「+ 加入對比」。
      </div>
    `;
    return;
  }

  // 計算數值比較條與領先標記
  const numericMetrics = [
    {
      label: '戰鬥全重 (t)',
      maxRef: 70,
      getValue: (t) => t.weightTons,
      format: (v) => `${v.toFixed(1)} t`,
      leaderRule: 'max',
      leaderLabel: '最重裝'
    },
    {
      label: '引擎馬力 (hp)',
      maxRef: 1600,
      getValue: (t) => t.horsepower,
      format: (v) => `${v.toLocaleString('en-US')} hp`,
      leaderRule: 'max',
      leaderLabel: '最高出力'
    },
    {
      label: '推重比 (hp/t)',
      maxRef: 30,
      getValue: (t) => getPowerToWeight(t),
      format: (v) => `${v.toFixed(1)} hp/t`,
      leaderRule: 'max',
      leaderLabel: '最佳機動力'
    },
    {
      label: '公路極速 (km/h)',
      maxRef: 80,
      getValue: (t) => t.topSpeedKmh,
      format: (v) => `${v} km/h`,
      leaderRule: 'max',
      leaderLabel: '最高極速'
    },
    {
      label: '最大行程 (km)',
      maxRef: 650,
      getValue: (t) => t.operationalRangeKm,
      format: (v) => `${v} km`,
      leaderRule: 'max',
      leaderLabel: '最長續航'
    }
  ];

  const headerCells = selectedTanks
    .map(
      (t) => `
      <th scope="col" class="compare-tank-head">
        <span class="compare-tank-country">${escapeHtml(t.country)} · ${escapeHtml(t.accession)}</span>
        <span class="compare-tank-name">${escapeHtml(t.name)}</span>
      </th>
    `
    )
    .join('');

  const numericRows = numericMetrics
    .map((metric) => {
      const values = selectedTanks.map((t) => metric.getValue(t));
      const bestValue = Math.max(...values);

      const cells = selectedTanks
        .map((t) => {
          const val = metric.getValue(t);
          const isLeader = selectedTanks.length > 1 && val === bestValue;
          const pct = Math.min(100, Math.round((val / metric.maxRef) * 100));

          return `
            <td>
              <div class="metric-value-row">
                <span class="metric-number tabular-nums">${metric.format(val)}</span>
                ${isLeader ? `<span class="metric-leader-note">${metric.leaderLabel}</span>` : ''}
              </div>
              <div class="metric-bar-track" aria-hidden="true">
                <div class="metric-bar-fill ${isLeader ? 'is-leader' : ''}" style="width: ${pct}%"></div>
              </div>
            </td>
          `;
        })
        .join('');

      return `
        <tr>
          <th scope="row" class="compare-metric-label">${metric.label}</th>
          ${cells}
        </tr>
      `;
    })
    .join('');

  const specRows = [
    { label: '主要火砲', getText: (t) => t.mainGun },
    { label: '乘員與裝填', getText: (t) => `${t.crew} 人 · ${t.autoloader}` },
    { label: '動力系統', getText: (t) => t.engine },
    { label: '防護構型', getText: (t) => t.armor }
  ]
    .map(
      (row) => `
      <tr>
        <th scope="row" class="compare-metric-label">${row.label}</th>
        ${selectedTanks.map((t) => `<td>${escapeHtml(row.getText(t))}</td>`).join('')}
      </tr>
    `
    )
    .join('');

  elements.compareMatrixContainer.innerHTML = `
    <table class="compare-table">
      <thead>
        <tr>
          <th scope="col" class="compare-metric-label">技術指標</th>
          ${headerCells}
        </tr>
      </thead>
      <tbody>
        ${numericRows}
        ${specRows}
      </tbody>
    </table>
  `;
}

function renderDialogContent(tank) {
  const hasPhoto = Boolean(tank.photo);
  const viewMode = hasPhoto ? state.dialogViewMode : 'blueprint';

  elements.dialogAccession.textContent = `${tank.accession} · ${tank.country}主力戰車檔案`;

  const viewSwitchHtml = hasPhoto
    ? `
      <div class="dialog-view-switch" role="group" aria-label="影像檢視切換">
        <button
          type="button"
          class="dialog-view-btn ${viewMode === 'photo' ? 'is-active' : ''}"
          data-dialog-view="photo"
        >
          實車圖版
        </button>
        <button
          type="button"
          class="dialog-view-btn ${viewMode === 'blueprint' ? 'is-active' : ''}"
          data-dialog-view="blueprint"
        >
          線圖剖面
        </button>
      </div>
    `
    : '';

  const mediaHtml =
    viewMode === 'photo' && hasPhoto
      ? `
        <div class="image-frame aspect-4-3">
          <img
            src="${escapeHtml(tank.photo)}"
            alt="${escapeHtml(tank.country)} ${escapeHtml(tank.name)}"
            referrerpolicy="no-referrer"
            class="tank-photo"
          />
        </div>
      `
      : `
        <div class="image-frame aspect-4-3">
          ${renderBlueprintBox(tank)}
        </div>
      `;

  const pwr = getPowerToWeight(tank).toFixed(1);
  const isCompared = state.compareIds.includes(tank.id);

  elements.dialogBody.innerHTML = `
    <div class="dialog-hero-row">
      <div class="dialog-media-box">
        ${mediaHtml}
        ${viewSwitchHtml}
      </div>

      <div>
        <p class="card-meta-line">
          <span>${escapeHtml(tank.country)}</span>
          <span aria-hidden="true">·</span>
          <span>${escapeHtml(tank.englishName)}</span>
          <span aria-hidden="true">·</span>
          <span>服役年份 ${tank.serviceYear}</span>
        </p>
        <h2 class="dialog-title" id="dialog-tank-title">${escapeHtml(tank.name)}</h2>
        <p class="dialog-description">${escapeHtml(tank.essay)}</p>

        <dl class="dialog-spec-dl">
          <div class="dialog-spec-row">
            <dt>戰鬥全重</dt>
            <dd class="tabular-nums">${tank.weightTons.toFixed(1)} 公噸</dd>
          </div>
          <div class="dialog-spec-row">
            <dt>主要武裝</dt>
            <dd>${escapeHtml(tank.mainGun)}</dd>
          </div>
          <div class="dialog-spec-row">
            <dt>動力輸出</dt>
            <dd class="tabular-nums">${tank.horsepower.toLocaleString('en-US')} hp（${pwr} hp/t）</dd>
          </div>
          <div class="dialog-spec-row">
            <dt>公路極速 / 行程</dt>
            <dd class="tabular-nums">${tank.topSpeedKmh} km/h · ${tank.operationalRangeKm} km</dd>
          </div>
          <div class="dialog-spec-row">
            <dt>乘員與裝填</dt>
            <dd>${tank.crew} 人 · ${escapeHtml(tank.autoloader)}</dd>
          </div>
          <div class="dialog-spec-row">
            <dt>車體尺寸</dt>
            <dd class="tabular-nums">${escapeHtml(tank.dimensions)}</dd>
          </div>
        </dl>

        <div style="margin-top: 1.25rem;">
          <button
            type="button"
            class="btn ${isCompared ? 'btn-compare-active' : 'btn-primary'}"
            data-action="toggle-compare-dialog"
            data-id="${escapeHtml(tank.id)}"
          >
            ${isCompared ? '已加入規格對比 ✓（點擊移出）' : '+ 加入規格對比矩陣'}
          </button>
        </div>
      </div>
    </div>

    <div class="dialog-subsystems">
      ${tank.subsystems
        .map(
          (sub) => `
        <div class="subsystem-item">
          <h4>${escapeHtml(sub.title)}</h4>
          <p>${escapeHtml(sub.text)}</p>
        </div>
      `
        )
        .join('')}
    </div>
  `;
}

function openTankDialog(tankId) {
  const tank = TANKS.find((t) => t.id === tankId);
  if (!tank) return;

  state.activeTankId = tankId;
  state.dialogViewMode = tank.photo ? 'photo' : 'blueprint';
  renderDialogContent(tank);

  if (typeof elements.dialog.showModal === 'function') {
    elements.dialog.showModal();
  } else {
    elements.dialog.setAttribute('open', '');
  }
}

function closeTankDialog() {
  state.activeTankId = null;
  if (typeof elements.dialog.close === 'function') {
    elements.dialog.close();
  } else {
    elements.dialog.removeAttribute('open');
  }
}

function toggleCompareId(tankId) {
  const idx = state.compareIds.indexOf(tankId);
  if (idx !== -1) {
    state.compareIds.splice(idx, 1);
  } else {
    if (state.compareIds.length >= MAX_COMPARE) {
      state.compareIds.shift();
    }
    state.compareIds.push(tankId);
  }

  renderTankCatalog();
  renderCompareSection();

  if (state.activeTankId === tankId) {
    const tank = TANKS.find((t) => t.id === tankId);
    if (tank) renderDialogContent(tank);
  }
}

function bindEvents() {
  // 區域分頁切換
  elements.filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      state.region = tab.dataset.region || 'all';
      elements.filterTabs.forEach((btn) => {
        const active = btn === tab;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      renderTankCatalog();
    });
  });

  // 即時搜尋與排序
  elements.searchInput.addEventListener('input', (event) => {
    state.searchQuery = event.target.value;
    renderTankCatalog();
  });

  elements.sortSelect.addEventListener('change', (event) => {
    state.sortBy = event.target.value;
    renderTankCatalog();
  });

  elements.resetFiltersBtn.addEventListener('click', () => {
    state.region = 'all';
    state.searchQuery = '';
    state.sortBy = 'default';
    elements.searchInput.value = '';
    elements.sortSelect.value = 'default';
    elements.filterTabs.forEach((btn) => {
      const active = btn.dataset.region === 'all';
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    renderTankCatalog();
  });

  // 戰車卡片事件委派
  elements.tankGrid.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-action]');
    if (!trigger) return;

    const action = trigger.dataset.action;
    const id = trigger.dataset.id;
    if (!id) return;

    if (action === 'open-detail') {
      openTankDialog(id);
    } else if (action === 'toggle-compare') {
      toggleCompareId(id);
    }
  });

  // 對比槽位下拉變更
  elements.compareSelectorBar.addEventListener('change', (event) => {
    const select = event.target.closest('.compare-slot-select');
    if (!select) return;

    const slotIndex = Number(select.dataset.slotIndex);
    const chosenId = select.value;

    const nextIds = [...state.compareIds];
    if (!chosenId) {
      nextIds.splice(slotIndex, 1);
    } else {
      const existingIndex = nextIds.indexOf(chosenId);
      if (existingIndex !== -1 && existingIndex !== slotIndex) {
        nextIds.splice(existingIndex, 1);
      }
      nextIds[slotIndex] = chosenId;
    }

    state.compareIds = nextIds.filter(Boolean).slice(0, MAX_COMPARE);
    renderTankCatalog();
    renderCompareSection();
  });

  elements.resetCompareBtn.addEventListener('click', () => {
    state.compareIds = ['m1a2-sepv3', 'leopard-2a7v', 'k2-black-panther'];
    renderTankCatalog();
    renderCompareSection();
  });

  // 彈窗事件
  elements.dialogCloseBtn.addEventListener('click', closeTankDialog);

  elements.dialog.addEventListener('click', (event) => {
    if (event.target === elements.dialog) {
      closeTankDialog();
    }
  });

  elements.dialogBody.addEventListener('click', (event) => {
    const viewBtn = event.target.closest('[data-dialog-view]');
    if (viewBtn && state.activeTankId) {
      state.dialogViewMode = viewBtn.dataset.dialogView;
      const tank = TANKS.find((t) => t.id === state.activeTankId);
      if (tank) renderDialogContent(tank);
      return;
    }

    const compareBtn = event.target.closest('[data-action="toggle-compare-dialog"]');
    if (compareBtn) {
      toggleCompareId(compareBtn.dataset.id);
    }
  });
}

function init() {
  bindEvents();
  renderTankCatalog();
  renderCompareSection();
}

init();
