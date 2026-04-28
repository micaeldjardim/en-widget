(function () {
  'use strict';

  const DEFAULTS = {
    corPrimaria:    '#1c4f5e',
    corTexto:       '#1a1a18',
    corFundo:       '#f2efe8',
    idioma:         'pt-BR',
    utmSource:      '',
    utmMedium:      'widget',
    utmCampaign:    'calculadora-pirataria',
    urlBase:        'https://www.estrelaneto.com.br',
    emailContato:   'combatepirataria@estrelaneto.com.br',
  };

  const LABELS = {
    'pt-BR': {
      eyebrow:      'Propriedade Intelectual Digital',
      title:        'Quanto a pirataria está custando ao seu negócio?',
      sub:          'Estime a perda financeira real da pirataria de infoprodutos e cursos online.',
      secEssencial: 'Dados essenciais',
      secOpcional:  'Dados de contexto',
      notaOpcional: 'opcionais — refinam o resultado',
      notaObrig:    'obrigatórios para o cálculo',
      ticket:       'Ticket médio do produto',
      ticketHint:   'Valor pelo qual você vende seu infoproduto principal.',
      vendas:       'Vendas piratas / mês',
      vendasHint:   'Cópias ilegais vendidas mensalmente.',
      fat:          'Faturamento mensal',
      fatHint:      'Contextualiza a perda em meses de receita.',
      cac:          'CAC médio',
      cacHint:      'Custo para adquirir um cliente. Padrão: 8% do ticket.',
      ltv:          'LTV médio por cliente',
      ltvHint:      'Valor total gerado por cliente. Padrão: 2× o ticket.',
      tc:           'Conversão pirata → cliente',
      tcHint:       'Fração que teria comprado o original. Padrão: 25%.',
      opt:          'opcional',
      resHeading:   'Estimativa de perda anual',
      rDireta:      'Receita direta não realizada',
      rCac:         'Custo de aquisição desperdiçado',
      rLtv:         'Receita futura destruída (LTV)',
      rMarca:       'Dano de marca',
      rMarcaEst:    'estimado — 15% da perda total',
      totalLabel:   'Perda total estimada / ano',
      totalEmpty:   'Preencha o ticket e as vendas piratas para calcular.',
      cta:          'Solicitar diagnóstico gratuito →',
      poweredBy:    'Ferramenta desenvolvida por',
      methodDefault:'Metodologia baseada em taxa de conversão de 25% dos piratas em clientes reais.',
      errPositivo:  'Insira um valor maior que zero.',
      estimado:     'estimado com base no ticket',
    }
  };

  function hexToRgb(hex) {
    const r = parseInt(hex.slice(1,3),16);
    const g = parseInt(hex.slice(3,5),16);
    const b = parseInt(hex.slice(5,7),16);
    return `${r},${g},${b}`;
  }

  function buildCSS(opts) {
    const p = opts.corPrimaria;
    const rgb = hexToRgb(p);
    return `
.en-widget{font-family:'Segoe UI',system-ui,-apple-system,sans-serif;font-size:14px;color:${opts.corTexto};background:${opts.corFundo};border-radius:4px;overflow:hidden;line-height:1.5}
.en-widget *{box-sizing:border-box;margin:0;padding:0}
.en-widget .en-hero{padding:32px 32px 24px;text-align:center;border-bottom:1px solid rgba(0,0,0,.08)}
.en-widget .en-eyebrow{font-size:10px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:${p};margin-bottom:12px}
.en-widget h2{font-size:clamp(18px,3vw,24px);font-weight:400;line-height:1.25;color:${opts.corTexto};margin-bottom:10px}
.en-widget h2 em{font-style:italic;color:${p}}
.en-widget .en-sub{font-size:12.5px;color:rgba(${hexToRgb(opts.corTexto)},.6);line-height:1.7}
.en-widget .en-body{display:grid;grid-template-columns:1fr 1fr;gap:0}
.en-widget .en-inputs{padding:28px 28px 28px 28px;background:#fff;border-right:1px solid rgba(0,0,0,.07)}
.en-widget .en-results{padding:28px;background:${p};color:#f0ece3}
.en-widget fieldset{border:none;padding:0;margin:0 0 24px}
.en-widget fieldset:last-of-type{margin-bottom:0}
.en-widget legend{width:100%;padding-bottom:12px;margin-bottom:18px;border-bottom:1px solid rgba(0,0,0,.08);display:flex;align-items:baseline;gap:8px}
.en-widget .en-leg-label{font-size:9px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:${p}}
.en-widget .en-leg-note{font-size:10.5px;color:rgba(${hexToRgb(opts.corTexto)},.45);font-style:italic}
.en-widget .en-fields{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.en-widget .en-field{display:flex;flex-direction:column;gap:6px}
.en-widget .en-flabel{font-size:11px;font-weight:500;color:rgba(${hexToRgb(opts.corTexto)},.75);display:flex;align-items:center;gap:4px}
.en-widget .en-req{color:${p};font-size:14px;line-height:1}
.en-widget .en-opt{font-size:9px;letter-spacing:.08em;text-transform:uppercase;color:rgba(${hexToRgb(opts.corTexto)},.35);margin-left:auto}
.en-widget .en-iw{position:relative}
.en-widget .en-pre,.en-widget .en-suf{position:absolute;top:50%;transform:translateY(-50%);font-size:12px;color:rgba(${hexToRgb(opts.corTexto)},.45);pointer-events:none;user-select:none}
.en-widget .en-pre{left:11px}
.en-widget .en-suf{right:11px}
.en-widget input[type=number]{width:100%;height:40px;background:${opts.corFundo};border:1px solid rgba(0,0,0,.12);border-radius:3px;color:${opts.corTexto};font-family:inherit;font-size:13px;padding:0 36px 0 28px;outline:none;-moz-appearance:textfield;transition:border-color .18s,background .18s,box-shadow .18s}
.en-widget input[type=number].en-bare{padding-left:11px}
.en-widget input[type=number]::-webkit-inner-spin-button,.en-widget input[type=number]::-webkit-outer-spin-button{-webkit-appearance:none}
.en-widget input[type=number]::placeholder{color:rgba(${hexToRgb(opts.corTexto)},.2)}
.en-widget input[type=number]:hover{border-color:rgba(${rgb},.35)}
.en-widget input[type=number]:focus{border-color:${p};background:#fff;box-shadow:0 0 0 3px rgba(${rgb},.12);outline:none}
.en-widget input[type=number].en-filled{border-color:rgba(${rgb},.35);background:#fff}
.en-widget .en-hint{font-size:10px;color:rgba(${hexToRgb(opts.corTexto)},.45);line-height:1.5}
.en-widget .en-rhead{font-size:9px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:rgba(240,236,227,.4);margin-bottom:24px;padding-bottom:14px;border-bottom:1px solid rgba(240,236,227,.1)}
.en-widget .en-rrow{display:flex;justify-content:space-between;align-items:flex-start;padding:10px 0;border-bottom:1px solid rgba(240,236,227,.08);gap:10px}
.en-widget .en-rrow:last-of-type{border-bottom:none}
.en-widget .en-rlabel{font-size:11.5px;font-weight:300;color:rgba(240,236,227,.6);line-height:1.4;flex:1}
.en-widget .en-rest{display:block;font-size:9px;color:rgba(240,236,227,.28);margin-top:2px;font-style:italic}
.en-widget .en-rval{font-size:17px;font-weight:300;color:#f0ece3;white-space:nowrap;flex-shrink:0;transition:opacity .13s ease,transform .13s ease,color .3s ease}
.en-widget .en-rval.en-zero{color:rgba(240,236,227,.18)}
.en-widget .en-total{margin-top:20px;padding:20px 16px;background:rgba(0,0,0,.2);border-radius:3px;text-align:center}
.en-widget .en-tlabel{font-size:9px;font-weight:600;letter-spacing:.18em;text-transform:uppercase;color:rgba(240,236,227,.38);margin-bottom:10px}
.en-widget .en-tval{font-size:36px;font-weight:300;letter-spacing:-.5px;line-height:1;color:#f0ece3;transition:all .3s ease}
.en-widget .en-tval.en-zero{color:rgba(240,236,227,.12);font-size:26px}
.en-widget .en-tval.en-active{color:#d4ae5a}
.en-widget .en-tctx{font-size:10.5px;color:rgba(240,236,227,.36);margin-top:8px;min-height:30px;line-height:1.6;font-style:italic}
.en-widget .en-method{margin-top:16px;font-size:9.5px;color:rgba(240,236,227,.24);line-height:1.7;padding-top:14px;border-top:1px solid rgba(240,236,227,.08)}
.en-widget .en-cta{display:block;width:100%;margin-top:18px;padding:12px;background:transparent;border:1px solid rgba(240,236,227,.25);border-radius:3px;color:rgba(240,236,227,.75);font-family:inherit;font-size:9.5px;font-weight:600;letter-spacing:.15em;text-transform:uppercase;cursor:pointer;text-align:center;transition:background .18s,border-color .18s,color .18s;text-decoration:none}
.en-widget .en-cta:hover{background:rgba(240,236,227,.1);border-color:rgba(240,236,227,.45);color:#f0ece3}
.en-widget .en-cta:focus-visible{outline:2px solid #d4ae5a;outline-offset:3px}
.en-widget .en-footer{padding:14px 28px;background:rgba(0,0,0,.04);border-top:1px solid rgba(0,0,0,.07);display:flex;align-items:center;justify-content:space-between;gap:12px}
.en-widget .en-powered{font-size:10px;color:rgba(${hexToRgb(opts.corTexto)},.4)}
.en-widget .en-powered a{color:${p};text-decoration:none;font-weight:500}
.en-widget .en-powered a:hover{text-decoration:underline}
@media(max-width:640px){
  .en-widget .en-body{grid-template-columns:1fr}
  .en-widget .en-inputs{border-right:none;border-bottom:1px solid rgba(0,0,0,.07)}
  .en-widget .en-fields{grid-template-columns:1fr}
  .en-widget .en-tval{font-size:30px}
}
    `;
  }

  function buildHTML(opts, L, id) {
    const utmParams = [
      opts.utmSource   ? `utm_source=${encodeURIComponent(opts.utmSource)}`   : '',
      opts.utmMedium   ? `utm_medium=${encodeURIComponent(opts.utmMedium)}`   : '',
      opts.utmCampaign ? `utm_campaign=${encodeURIComponent(opts.utmCampaign)}` : '',
    ].filter(Boolean).join('&');

    const ctaHref = `mailto:${opts.emailContato}?subject=Diagnóstico Gratuito — Pirataria Digital&body=Olá, gostaria de solicitar um diagnóstico gratuito de pirataria para o meu negócio.`;
    const homeUrl = `${opts.urlBase}${utmParams ? '?' + utmParams : ''}`;

    const p = (field) => `${id}-${field}`;

    return `
<div class="en-widget" role="main" aria-label="Calculadora de perda por pirataria digital">
  <div class="en-hero">
    <p class="en-eyebrow">${L.eyebrow}</p>
    <h2>${L.title.replace('custando ao seu negócio?', '<em>custando ao seu negócio?</em>')}</h2>
    <p class="en-sub">${L.sub}</p>
  </div>
  <div class="en-body">
    <div class="en-inputs">
      <fieldset>
        <legend>
          <span class="en-leg-label">${L.secEssencial}</span>
          <span class="en-leg-note">${L.notaObrig}</span>
        </legend>
        <div class="en-fields">
          <div class="en-field">
            <label class="en-flabel" for="${p('ticket')}">
              <span class="en-req" aria-hidden="true">·</span>${L.ticket}
            </label>
            <div class="en-iw">
              <span class="en-pre" aria-hidden="true">R$</span>
              <input type="number" id="${p('ticket')}" placeholder="997" min="1" step="1"
                aria-required="true" aria-describedby="${p('hint-ticket')}" autocomplete="off">
            </div>
            <p class="en-hint" id="${p('hint-ticket')}">${L.ticketHint}</p>
          </div>
          <div class="en-field">
            <label class="en-flabel" for="${p('vp')}">
              <span class="en-req" aria-hidden="true">·</span>${L.vendas}
            </label>
            <div class="en-iw">
              <input type="number" id="${p('vp')}" class="en-bare" placeholder="50" min="1" step="1"
                aria-required="true" aria-describedby="${p('hint-vp')}" autocomplete="off">
              <span class="en-suf" aria-hidden="true">/ mês</span>
            </div>
            <p class="en-hint" id="${p('hint-vp')}">${L.vendasHint}</p>
          </div>
        </div>
      </fieldset>
      <fieldset>
        <legend>
          <span class="en-leg-label">${L.secOpcional}</span>
          <span class="en-leg-note">${L.notaOpcional}</span>
        </legend>
        <div class="en-fields">
          <div class="en-field">
            <label class="en-flabel" for="${p('fat')}">
              ${L.fat} <em class="en-opt">${L.opt}</em>
            </label>
            <div class="en-iw">
              <span class="en-pre" aria-hidden="true">R$</span>
              <input type="number" id="${p('fat')}" placeholder="100.000" min="0" step="1000" autocomplete="off">
            </div>
            <p class="en-hint">${L.fatHint}</p>
          </div>
          <div class="en-field">
            <label class="en-flabel" for="${p('cac')}">
              ${L.cac} <em class="en-opt">${L.opt}</em>
            </label>
            <div class="en-iw">
              <span class="en-pre" aria-hidden="true">R$</span>
              <input type="number" id="${p('cac')}" placeholder="80" min="0" step="1" autocomplete="off">
            </div>
            <p class="en-hint">${L.cacHint}</p>
          </div>
          <div class="en-field">
            <label class="en-flabel" for="${p('ltv')}">
              ${L.ltv} <em class="en-opt">${L.opt}</em>
            </label>
            <div class="en-iw">
              <span class="en-pre" aria-hidden="true">R$</span>
              <input type="number" id="${p('ltv')}" placeholder="1.500" min="0" step="1" autocomplete="off">
            </div>
            <p class="en-hint">${L.ltvHint}</p>
          </div>
          <div class="en-field">
            <label class="en-flabel" for="${p('tc')}">
              ${L.tc} <em class="en-opt">${L.opt}</em>
            </label>
            <div class="en-iw">
              <input type="number" id="${p('tc')}" class="en-bare" placeholder="25" min="1" max="100" step="1" autocomplete="off">
              <span class="en-suf" aria-hidden="true">%</span>
            </div>
            <p class="en-hint">${L.tcHint}</p>
          </div>
        </div>
      </fieldset>
    </div>
    <aside class="en-results" aria-live="polite" aria-atomic="false" aria-label="Resultado da estimativa">
      <p class="en-rhead">${L.resHeading}</p>
      <div class="en-rrow">
        <div class="en-rlabel">${L.rDireta}<span class="en-rest" id="${p('est-direta')}"></span></div>
        <span class="en-rval en-zero" id="${p('r-direta')}">R$ 0</span>
      </div>
      <div class="en-rrow">
        <div class="en-rlabel">${L.rCac}<span class="en-rest" id="${p('est-cac')}"></span></div>
        <span class="en-rval en-zero" id="${p('r-cac')}">R$ 0</span>
      </div>
      <div class="en-rrow">
        <div class="en-rlabel">${L.rLtv}<span class="en-rest" id="${p('est-ltv')}"></span></div>
        <span class="en-rval en-zero" id="${p('r-ltv')}">R$ 0</span>
      </div>
      <div class="en-rrow">
        <div class="en-rlabel">${L.rMarca}<span class="en-rest">${L.rMarcaEst}</span></div>
        <span class="en-rval en-zero" id="${p('r-marca')}">R$ 0</span>
      </div>
      <div class="en-total">
        <p class="en-tlabel">${L.totalLabel}</p>
        <p class="en-tval en-zero" id="${p('r-total')}" aria-live="assertive" aria-atomic="true">—</p>
        <p class="en-tctx" id="${p('tctx')}">${L.totalEmpty}</p>
      </div>
      <p class="en-method" id="${p('method')}">${L.methodDefault}</p>
      <a class="en-cta" href="${ctaHref}" role="button"
         aria-label="Solicitar diagnóstico gratuito junto ao Estrela Neto Advogados">
        ${L.cta}
      </a>
    </aside>
  </div>
  <div class="en-footer">
    <span class="en-powered">${L.poweredBy} <a href="${homeUrl}" target="_blank" rel="noopener">Estrela Neto Advogados</a></span>
  </div>
</div>`;
  }

  function initCalc(container, opts, L, id) {
    const fmt = n => 'R$\u00a0' + Math.round(n).toLocaleString('pt-BR');
    const p = f => `${id}-${f}`;
    const g = f => { const n = parseFloat(document.getElementById(p(f)).value); return isNaN(n)||n<=0?null:n; };

    function setVal(f, text, zero) {
      const el = document.getElementById(p(f));
      if (!el) return;
      el.style.opacity = '0.2';
      el.style.transform = 'translateY(3px)';
      setTimeout(() => {
        el.textContent = text;
        el.classList.toggle('en-zero', zero);
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }, 120);
    }

    function calc() {
      const ticket = g('ticket'), vp = g('vp'), fat = g('fat'),
            cacIn = g('cac'), ltvIn = g('ltv'), tcIn = g('tc');

      container.querySelectorAll('input[type=number]').forEach(el =>
        el.classList.toggle('en-filled', el.value !== ''));

      const tot = document.getElementById(p('r-total'));

      if (!ticket || !vp) {
        ['r-direta','r-cac','r-ltv','r-marca'].forEach(f => {
          const e = document.getElementById(p(f));
          if (e) { e.textContent = 'R$ 0'; e.classList.add('en-zero'); }
        });
        if (tot) { tot.textContent = '—'; tot.classList.add('en-zero'); tot.classList.remove('en-active'); }
        ['est-direta','est-cac','est-ltv'].forEach(f => { const e = document.getElementById(p(f)); if(e) e.textContent=''; });
        const tc2 = document.getElementById(p('tctx')); if(tc2) tc2.textContent = L.totalEmpty;
        return;
      }

      const tc = (tcIn ?? 25) / 100, cli = vp * tc;
      const direta = ticket * cli * 12;
      const cac = cacIn ?? (ticket * 0.08), cacEst = !cacIn, cacP = cac * cli * 12;
      const ltv = ltvIn ?? (ticket * 2.0),  ltvEst = !ltvIn,  ltvP = Math.max(0, ltv - ticket) * cli * 12;
      const base = direta + cacP + ltvP, marca = base * 0.15, total = base + marca;

      setVal('r-direta', fmt(direta), false);
      setVal('r-cac',    fmt(cacP),   false);
      setVal('r-ltv',    fmt(ltvP),   false);
      setVal('r-marca',  fmt(marca),  false);
      setVal('r-total',  fmt(total),  false);
      setTimeout(() => { if(tot) tot.classList.add('en-active'); }, 120);

      const ed = document.getElementById(p('est-direta')); if(ed) ed.textContent = '';
      const ec = document.getElementById(p('est-cac'));    if(ec) ec.textContent = cacEst ? L.estimado : '';
      const el = document.getElementById(p('est-ltv'));    if(el) el.textContent = ltvEst ? L.estimado : '';

      const tctx = document.getElementById(p('tctx'));
      if (tctx) tctx.textContent = fat
        ? 'Equivale a ' + (total/fat).toFixed(1) + ' meses do seu faturamento — perdidos silenciosamente.'
        : 'Adicione seu faturamento mensal para contextualizar essa perda.';

      const mn = document.getElementById(p('method'));
      if (mn) mn.textContent = 'Taxa de conversão: ' + Math.round(tcIn ?? 25) + '%. ' +
        ((cacEst || ltvEst) ? 'CAC e/ou LTV estimados com base no ticket.' : 'Cálculo baseado nos seus dados.');
    }

    container.querySelectorAll('input[type=number]').forEach(el => {
      el.style.transition = 'border-color .18s,background .18s,box-shadow .18s';
      el.addEventListener('input', calc);
    });
    container.querySelectorAll('.en-rval,.en-tval').forEach(el =>
      el.style.transition = 'opacity .13s ease,transform .13s ease,color .3s ease');
    calc();
  }

  function init() {
    document.querySelectorAll('[data-en-calculadora], #en-calculadora').forEach((container, i) => {
      if (container.dataset.enInit) return;
      container.dataset.enInit = '1';

      const opts = Object.assign({}, DEFAULTS, {
        corPrimaria:  container.dataset.corPrimaria  || DEFAULTS.corPrimaria,
        corTexto:     container.dataset.corTexto     || DEFAULTS.corTexto,
        corFundo:     container.dataset.corFundo     || DEFAULTS.corFundo,
        idioma:       container.dataset.idioma       || DEFAULTS.idioma,
        utmSource:    container.dataset.utmSource    || DEFAULTS.utmSource,
        utmMedium:    container.dataset.utmMedium    || DEFAULTS.utmMedium,
        utmCampaign:  container.dataset.utmCampaign  || DEFAULTS.utmCampaign,
      });

      const L = LABELS[opts.idioma] || LABELS['pt-BR'];
      const id = 'en-w' + Date.now() + i;

      // inject CSS once
      if (!document.getElementById('en-widget-styles')) {
        const style = document.createElement('style');
        style.id = 'en-widget-styles';
        style.textContent = buildCSS(opts);
        document.head.appendChild(style);
      }

      container.innerHTML = buildHTML(opts, L, id);
      initCalc(container, opts, L, id);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // expose for manual init
  window.ENCalculadora = { init };
})();
