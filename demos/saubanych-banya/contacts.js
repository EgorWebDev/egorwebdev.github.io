import { COMPANY_INFO, CATALOG_ITEMS } from './data.js';
import { initSharedPage, setupScrollReveals } from './shared.js';

function boot() {
  initSharedPage('contacts');

  const visitBtn = document.getElementById('tab-btn-visit');
  const deliveryBtn = document.getElementById('tab-btn-delivery');
  const paneVisit = document.getElementById('pane-visit');
  const paneDelivery = document.getElementById('pane-delivery');

  const switchTab = (tabName) => {
    const isDelivery = tabName === 'delivery';
    visitBtn?.classList.toggle('is-active', !isDelivery);
    deliveryBtn?.classList.toggle('is-active', isDelivery);
    visitBtn?.setAttribute('aria-selected', String(!isDelivery));
    deliveryBtn?.setAttribute('aria-selected', String(isDelivery));

    if (paneVisit) paneVisit.hidden = isDelivery;
    if (paneDelivery) paneDelivery.hidden = !isDelivery;
  };

  visitBtn?.addEventListener('click', () => switchTab('visit'));
  deliveryBtn?.addEventListener('click', () => switchTab('delivery'));

  const modelSel = document.getElementById('q-model');
  const regionSel = document.getElementById('q-region');
  const dsMain = document.getElementById('ds-main');
  const dsMeta = document.getElementById('ds-meta');
  const vkLink = document.getElementById('q-vk-link');
  const toastEl = document.getElementById('q-copy-toast');

  const params = new URLSearchParams(window.location.search);
  const preModel = params.get('model');
  const preTab = params.get('tab');

  if (modelSel) {
    modelSel.innerHTML = CATALOG_ITEMS.map(
      (m) => `<option value="${m.id}">${m.name} (${m.size}) — от ${m.price}</option>`
    ).join('');

    if (preModel && CATALOG_ITEMS.some((x) => x.id === preModel)) {
      modelSel.value = preModel;
    } else {
      modelSel.value = 'silva-karkas-6';
    }
  }

  const getCurrentRequest = () => {
    const m = CATALOG_ITEMS.find((x) => x.id === modelSel?.value) || CATALOG_ITEMS[1];
    const region = regionSel?.value || 'Челябинск и Челябинская область';
    return {
      model: m,
      region,
      text: `Здравствуйте, «Саубаныч»! Интересует модель ${m.name} (${m.size}, от ${m.price}), ${m.insulation}. Доставка: ${region}.`,
    };
  };

  const refreshSummary = () => {
    const { model, region } = getCurrentRequest();
    if (dsMain) {
      dsMain.textContent = `${model.name} · ${model.size} · от ${model.price}`;
    }
    if (dsMeta) {
      dsMeta.textContent = `${model.insulation} · сборка ${model.buildTime} · ${region}`;
    }
    if (vkLink) vkLink.href = COMPANY_INFO.vkMessages;
  };

  modelSel?.addEventListener('change', refreshSummary);
  regionSel?.addEventListener('change', refreshSummary);

  vkLink?.addEventListener('click', async () => {
    const { text } = getCurrentRequest();
    try {
      await navigator.clipboard.writeText(text);
      if (toastEl) {
        toastEl.textContent = 'Параметры скопированы — просто вставьте в чат ВК';
      }
    } catch {
      if (toastEl) {
        toastEl.textContent = '';
      }
    }
  });

  refreshSummary();

  if (preTab === 'delivery' || preModel) {
    switchTab('delivery');
  }

  setupScrollReveals();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
