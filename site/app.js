{
'use strict';
const $ = s => document.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ler = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
const gravar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
const apagar = k => { try { localStorage.removeItem(k); } catch (e) {} };
const hhmm = t => new Date(t).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
const dur = ms => { const s = Math.max(0, Math.floor(ms / 1000)), h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60, p = n => String(n).padStart(2, '0'); return h ? `${h}:${p(m)}:${p(x)}` : `${p(m)}:${p(x)}`; };

/* ---------- ilustrações ---------- */
const SK='#E9BE9C',SKD='#C99572',SKL='#F3D3BA',LN='#9C6A4E',HAIR='#3A2A20',SHIRT='#3E6FA6',SHIRTD='#2E5584',RED='#d3161d';
const rosto=(cx,cy,s,droop,id)=>{
  const d=droop?1:0;
  const browL=d?'M-28 -13 Q-18 -16 -8 -13':'M-28 -16 Q-18 -22 -8 -16';
  const eyeL=d?`<path d="M-27 -3 Q-18 -6 -9 -3 Q-18 1 -27 -3 Z" fill="#fff" stroke="${LN}" stroke-width="1.2"/><circle cx="-18" cy="-2.6" r="2.6" fill="#5a3b25"/><path d="M-28 -4 Q-18 -9 -8 -4" fill="none" stroke="${LN}" stroke-width="2"/>`
                :`<ellipse cx="-18" cy="-4" rx="9" ry="5" fill="#fff" stroke="${LN}" stroke-width="1.2"/><circle cx="-18" cy="-4" r="3.6" fill="#5a3b25"/><circle cx="-18" cy="-4" r="1.6" fill="#111"/>`;
  const nasoL=d?'M-13 16 Q-16 26 -15 34':'M-13 14 Q-22 24 -20 34';
  const boca=d?`<path d="M-15 37 Q-2 41 18 27 Q4 37 -15 37 Z" fill="#fff" stroke="#9E4B45" stroke-width="2" stroke-linejoin="round"/><path d="M-16 37 Q-2 44 19 27" fill="none" stroke="#B5605A" stroke-width="2.4" stroke-linecap="round"/>`
                :`<path d="M-18 28 Q0 33 18 28 Q0 42 -18 28 Z" fill="#fff" stroke="#9E4B45" stroke-width="2" stroke-linejoin="round"/><path d="M-19 28 Q0 46 19 28" fill="none" stroke="#B5605A" stroke-width="2.4" stroke-linecap="round"/>`;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
<path d="M-64 104 Q-62 70 -22 62 L22 62 Q62 70 64 104 Z" fill="${SHIRT}"/><path d="M-14 62 L0 74 L14 62" fill="none" stroke="${SHIRTD}" stroke-width="3"/>
<rect x="-15" y="36" width="30" height="28" rx="8" fill="${SKD}"/>
<ellipse cx="-41" cy="4" rx="7" ry="12" fill="${SK}" stroke="${LN}" stroke-width="1"/><ellipse cx="41" cy="4" rx="7" ry="12" fill="${SK}" stroke="${LN}" stroke-width="1"/>
<ellipse cx="0" cy="0" rx="40" ry="50" fill="url(#pele${id})" stroke="${LN}" stroke-width="1.2"/>
<path d="M-42 -4 Q-48 -60 0 -57 Q46 -60 42 -4 Q38 -32 8 -38 Q-22 -42 -36 -24 Q-40 -14 -42 -4 Z" fill="${HAIR}"/>
<path d="${browL}" fill="none" stroke="${HAIR}" stroke-width="3" stroke-linecap="round"/><path d="M8 -16 Q18 -22 28 -16" fill="none" stroke="${HAIR}" stroke-width="3" stroke-linecap="round"/>
${eyeL}<ellipse cx="18" cy="-4" rx="9" ry="5" fill="#fff" stroke="${LN}" stroke-width="1.2"/><circle cx="18" cy="-4" r="3.6" fill="#5a3b25"/><circle cx="18" cy="-4" r="1.6" fill="#111"/>
<path d="M-2 -2 Q-5 12 -8 17 Q0 21 8 17" fill="none" stroke="${LN}" stroke-width="1.6" stroke-linecap="round"/>
<path d="${nasoL}" fill="none" stroke="${SKD}" stroke-width="1.8" stroke-linecap="round"/><path d="M13 14 Q22 24 20 34" fill="none" stroke="${SKD}" stroke-width="1.8" stroke-linecap="round"/>
${boca}
${d?`<ellipse cx="-17" cy="31" rx="15" ry="12" fill="none" stroke="${RED}" stroke-width="2.4" stroke-dasharray="5 4"/>`:''}
</g>`;};
const grad=id=>`<defs><radialGradient id="pele${id}" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="${SKL}"/><stop offset=".75" stop-color="${SK}"/><stop offset="1" stop-color="${SKD}"/></radialGradient></defs>`;
const FACE=`<svg viewBox="0 0 300 190" role="img" aria-label="Rosto normal sorrindo e rosto com um lado da boca caído">${grad('f')}${rosto(80,62,.9,0,'f')}${rosto(220,62,.9,1,'f')}<text x="80" y="184" text-anchor="middle">Normal</text><text x="220" y="184" text-anchor="middle">Sinal de alerta</text></svg>`;
const corpo=(cx,drop,id)=>{
  const sh=[cx-24,88], sh2=[cx+24,88];
  const el=drop?[cx-38,110]:[cx-42,85], ha=drop?[cx-48,132]:[cx-62,82];
  const el2=[cx+42,85], ha2=[cx+62,82];
  const braco=(s,e,h)=>`<path d="M${s[0]} ${s[1]} L${e[0]} ${e[1]}" stroke="${SHIRT}" stroke-width="14" stroke-linecap="round"/><path d="M${e[0]} ${e[1]} L${h[0]} ${h[1]}" stroke="${SK}" stroke-width="10" stroke-linecap="round"/><circle cx="${h[0]}" cy="${h[1]}" r="6.5" fill="${SK}" stroke="${LN}" stroke-width="1"/>`;
  return `<path d="M${cx-30} 160 L${cx-28} 92 Q${cx-26} 82 ${cx-14} 80 L${cx+14} 80 Q${cx+26} 82 ${cx+28} 92 L${cx+30} 160 Z" fill="${SHIRT}"/>
${braco(sh,el,ha)}${braco(sh2,el2,ha2)}
<g transform="translate(${cx} 44) scale(.5)"><rect x="-15" y="36" width="30" height="40" rx="8" fill="${SKD}"/><ellipse cx="-41" cy="4" rx="7" ry="12" fill="${SK}"/><ellipse cx="41" cy="4" rx="7" ry="12" fill="${SK}"/><ellipse cx="0" cy="0" rx="40" ry="50" fill="url(#pele${id})" stroke="${LN}" stroke-width="1.5"/><path d="M-42 -4 Q-48 -60 0 -57 Q46 -60 42 -4 Q38 -32 8 -38 Q-22 -42 -36 -24 Q-40 -14 -42 -4 Z" fill="${HAIR}"/><circle cx="-16" cy="-2" r="3.5" fill="#3a2a20"/><circle cx="16" cy="-2" r="3.5" fill="#3a2a20"/><path d="M-12 26 Q0 32 12 26" fill="none" stroke="#9E4B45" stroke-width="3" stroke-linecap="round"/></g>
${drop?`<path d="M${cx-24} 88 L${cx-62} 82" stroke="${RED}" stroke-width="2" stroke-dasharray="5 4" fill="none"/><circle cx="${cx-62}" cy="82" r="6.5" fill="none" stroke="${RED}" stroke-width="2" stroke-dasharray="4 3"/><path d="M${cx-64} 94 Q${cx-66} 110 ${cx-58} 122 m-1 -10 l1 10 l-9 -3" stroke="${RED}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`:''}`;};
const ARMS=`<svg viewBox="0 0 300 186" role="img" aria-label="Pessoa com os dois braços estendidos e pessoa com um braço caindo">${grad('a')}${corpo(72,0,'a')}${corpo(228,1,'a')}<text x="72" y="180" text-anchor="middle">Normal</text><text x="228" y="180" text-anchor="middle">Sinal de alerta</text></svg>`;
const bolha=(x,txt,c,w)=>`<rect x="${x}" y="8" width="${w}" height="42" rx="14" fill="#fff" stroke="${c}" stroke-width="2.5"/><path d="M${x+22} 50 l-4 14 l16 -14" fill="#fff" stroke="${c}" stroke-width="2.5" stroke-linejoin="round"/><path d="M${x+21} 49 h14" stroke="#fff" stroke-width="3"/><text x="${x+w/2}" y="35" text-anchor="middle" style="fill:${c};font-size:15px">${txt}</text>`;
const SPEECH=`<svg viewBox="0 0 300 200" role="img" aria-label="Fala normal e fala enrolada">${grad('s')}${bolha(12,'O céu é azul.','#141517',126)}${rosto(62,112,.55,0,'s')}${bolha(156,'O cé... é... zu...',RED,134)}${rosto(206,112,.55,1,'s')}<text x="62" y="194" text-anchor="middle">Normal</text><text x="206" y="194" text-anchor="middle">Sinal de alerta</text></svg>`;

/* ---------- conteúdo ---------- */
const TESTE = {
  F: { n: 1, letra: 'F', palavra: 'Face', titulo: 'Peça para a pessoa sorrir e mostrar os dentes', pergunta: 'Um lado do rosto ficou caído ou torto?', sim: 'Sim, ficou torto', nao: 'Não, sorriu normal', fig: FACE, sinal: 'Rosto torto ao sorrir' },
  A: { n: 2, letra: 'A', palavra: 'Braços', titulo: 'Peça para levantar os dois braços à frente e segurar por 10 segundos', pergunta: 'Um dos braços caiu ou não conseguiu subir?', sim: 'Sim, um braço caiu', nao: 'Não, os dois ficaram', fig: ARMS, sinal: 'Fraqueza em um braço' },
  S: { n: 3, letra: 'S', palavra: 'Fala', titulo: 'Peça para repetir uma frase, como “O céu é azul”', pergunta: 'A fala saiu enrolada, estranha, ou a pessoa não conseguiu falar?', sim: 'Sim, a fala mudou', nao: 'Não, falou normal', fig: SPEECH, sinal: 'Fala alterada' }
};
const ORDEM = ['F', 'A', 'S'];
const EXTRAS = [
  ['B', 'Perda de equilíbrio, tontura forte ou dificuldade para andar'],
  ['E', 'Perda ou alteração da visão, em um ou nos dois olhos'],
  ['', 'Dor de cabeça muito forte, diferente de tudo'],
  ['', 'Confusão ou dificuldade para entender'],
  ['', 'Fraqueza ou formigamento em uma perna']
];
const ESPERA = [
  ['Não ofereça comida, água ou remédios', 'Nem AAS. A pessoa pode engasgar, e só o hospital sabe o tipo de AVC.'],
  ['Se estiver sonolenta ou vomitando, deite-a de lado', 'Isso protege a respiração.'],
  ['Não deixe a pessoa sozinha', 'Observe se os sinais pioram e atenda se o SAMU ligar de volta.'],
  ['Afrouxe roupas apertadas', 'Colarinho, cinto, gravata.'],
  ['Separe documentos e a lista de remédios', 'Leve as caixas, se não souber os nomes.'],
  ['Destranque a porta e acenda a luz', 'Facilita a chegada da equipe.']
];
const LETRAS = [['B', 'Equilíbrio'], ['E', 'Olhos'], ['F', 'Face'], ['A', 'Braços'], ['S', 'Fala'], ['T', 'Tempo']];
const FALA = {
  F: 'Passo 1, face. Peça para a pessoa sorrir e mostrar os dentes. Olhe o rosto. Um lado ficou caído ou torto? Toque em sim ou não.',
  A: 'Passo 2, braços. Peça para a pessoa levantar os dois braços na frente do corpo e segurar por dez segundos. Um dos braços caiu ou não subiu? Toque em sim ou não.',
  S: 'Passo 3, fala. Peça para a pessoa repetir a frase: o céu é azul. A fala saiu enrolada, estranha, ou ela não conseguiu falar? Toque em sim ou não.',
  extra: 'Passo 4, equilíbrio e visão. Algum destes sinais começou de repente? Perda de equilíbrio, alteração na visão, dor de cabeça muito forte, confusão, ou fraqueza em uma perna. Marque os que aparecerem.',
  espera: 'Enquanto o socorro chega: anote o horário em que a pessoa foi vista bem pela última vez. Não ofereça comida, água ou remédios. Se ela estiver sonolenta ou vomitando, deite-a de lado. Não deixe a pessoa sozinha.'
};

/* ---------- estado ---------- */
const ATEND = 'alertaAVC.atendimento';
const novo = () => ({ tela: 'inicio', inicio: null, resp: {}, extras: [], visto: '', vistoTipo: '', feito: [] });
let st = (() => { const a = ler(ATEND, null); return a && a.inicio && Date.now() - a.inicio < 12 * 3600e3 ? Object.assign(novo(), a) : novo(); })();
let perfil = ler('alertaAVC.perfil', { nome: '', remedios: '', anticoag: '', contato: '' });
let voz = false, vozManual = false, volta = 'inicio', instalar = null;
const guarda = () => { if (st.inicio) gravar(ATEND, st); else apagar(ATEND); };
const positivo = () => Object.values(st.resp).includes('sim') || st.extras.length > 0;
const sinais = () => [...ORDEM.filter(k => st.resp[k] === 'sim').map(k => TESTE[k].sinal), ...st.extras];
const vistoTxt = () => st.vistoTipo === 'nao' ? 'Não se sabe' : st.vistoTipo === 'acordou' ? `Acordou com sintomas${st.visto ? ` (dormiu às ${st.visto})` : ''}` : st.visto || 'Não informado';

/* ---------- voz feminina ---------- */
let vozPT = null;
const FEM = /(luciana|francisca|thalita|maria|fernanda|vit[oó]ria|raquel|helo[ií]sa|leila|manuela|yara|camila|brenda|elza|giovanna|let[ií]cia|female|feminin|mulher)/i;
const MASC = /(daniel|ant[oô]nio|felipe|f[aá]bio|donato|humberto|j[uú]lio|nicolau|val[eé]rio|male|masculin)/i;
const achaVoz = () => { try { const v = speechSynthesis.getVoices(), br = v.filter(x => /^pt[-_]BR/i.test(x.lang)), pt = v.filter(x => /^pt/i.test(x.lang)); vozPT = br.find(x => FEM.test(x.name)) || pt.find(x => FEM.test(x.name)) || br.find(x => /google/i.test(x.name)) || br.find(x => !MASC.test(x.name)) || pt.find(x => !MASC.test(x.name)) || br[0] || pt[0] || null; } catch (e) {} };
try { achaVoz(); speechSynthesis.addEventListener('voiceschanged', achaVoz); } catch (e) {}
const falar = t => { if (!voz || !t) return; try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'pt-BR'; if (vozPT) u.voice = vozPT; u.rate = 0.95; speechSynthesis.speak(u); } catch (e) {} };
const falaResultado = () => positivo() ? 'Pode ser um AVC. Ligue um nove dois agora.' : 'Nenhum sinal no teste. Na dúvida, ligue um nove dois.';
const falaDaTela = () => st.tela === 'resultado' ? falaResultado() : FALA[st.tela];

/* ---------- peças de tela ---------- */
const ligar = (txt = 'Ligar 192') => `<a class="btn btn-alerta" href="tel:192">${txt}</a>`;
const barra = n => `<div class="flex gap-1.5" aria-hidden="true">${[1, 2, 3, 4].map(i => `<i class="h-1.5 flex-1 rounded ${i <= n ? 'bg-ink dark:bg-[#f3f3f1]' : 'bg-line dark:bg-[#34363a]'}"></i>`).join('')}</div>`;
const etiqueta = t => `<p class="m-0 text-[15px] text-mut dark:text-[#b3b5b9]">${t}</p>`;
const ouvir = (t = 'Ouvir a instrução de novo') => `<button class="btn btn-leve" data-a="repetir">${t}</button>`;

const T = {
  inicio: () => `
<section class="grid gap-3.5 rounded-[22px] bg-sinal p-5 text-ink">
  <h1 class="titulo">Alguém pode estar tendo um AVC?</h1>
  <button class="btn min-h-[88px] border-ink bg-ink text-[24px] text-white dark:border-ink dark:bg-ink dark:text-white" data-a="comecar">Acho que é um AVC</button>
  <p class="m-0 text-[15px]">Teste guiado em 4 passos pelo BE-FAST. Leva menos de 1 minuto.</p>
  <div class="grid grid-cols-3 gap-2" aria-label="Sinais de alerta BE-FAST">${LETRAS.map(([l, p]) => `<div class="rounded-2xl bg-white px-1 pb-2 pt-2.5 text-center"><b class="block text-[32px] leading-none">${l}</b><span class="text-[13px]">${p}</span></div>`).join('')}</div>
</section>
${ligar('Ligar 192 agora')}
<p class="m-0 text-center text-[15px] text-mut dark:text-[#b3b5b9]">Se o botão não abrir o telefone, disque 192 (SAMU).</p>
<div class="grid grid-cols-2 gap-2.5"><button class="btn btn-leve" data-a="ir" data-t="aprender">Aprender sobre AVC</button><button class="btn btn-leve" data-a="ir" data-t="perfil">Meus dados de saúde</button></div>
${instalar || ehIOS() && !emApp() ? `<button class="btn btn-leve" data-a="instalar">Instalar na tela inicial</button>` : ''}`,

  teste: k => { const t = TESTE[k]; return `${barra(t.n)}
${etiqueta(`Passo ${t.n} de 4 · <b class="text-ink dark:text-[#f3f3f1]">${t.letra} de ${t.palavra}</b>`)}
<h1 class="titulo">${t.titulo}</h1>
<div class="fig">${t.fig}</div>
<p class="m-0 text-[21px] font-bold leading-snug">${t.pergunta}</p>
<button class="btn btn-sinal" data-a="resp" data-k="${k}" data-v="sim">${t.sim}</button>
<button class="btn" data-a="resp" data-k="${k}" data-v="nao">${t.nao}</button>
<button class="btn btn-leve" data-a="resp" data-k="${k}" data-v="nd">Não consegui avaliar</button>
${ouvir()}`; },
  F: () => T.teste('F'), A: () => T.teste('A'), S: () => T.teste('S'),

  extra: () => `${barra(4)}
${etiqueta('Passo 4 de 4 · <b class="text-ink dark:text-[#f3f3f1]">B de Equilíbrio, E de Olhos e outros sinais</b>')}
<h1 class="titulo">Algum destes começou de repente?</h1>
${ouvir()}
<div class="grid gap-2.5">${EXTRAS.map(([l, e], i) => { const on = st.extras.includes(e); return `<button class="chip" data-a="extra" data-i="${i}" aria-pressed="${on}"><span class="caixa">${on ? '✓' : ''}</span><span>${l ? `<b>${l}</b> · ` : ''}${e}</span></button>`; }).join('')}</div>
<button class="btn btn-sinal" data-a="ir" data-t="resultado">${st.extras.length ? 'Continuar' : 'Nenhum destes'}</button>`,

  resultado: () => positivo() ? `
<section class="grid gap-3 rounded-[22px] bg-alerta p-5 text-white">
  <h1 class="titulo text-white">Pode ser um AVC. Ligue 192 agora.</h1>
  <p class="m-0">Sinais encontrados: <b>${sinais().map(esc).join(', ')}</b>.</p>
  <a class="btn min-h-[72px] border-white bg-white text-[22px] text-alerta dark:border-white dark:bg-white dark:text-alerta" href="tel:192">Ligar 192</a>
  <p class="m-0 text-[15px]">Se o botão não abrir o telefone, disque 192 (SAMU). Diga: “suspeita de AVC” e o endereço.</p>
</section>
<button class="btn btn-sinal" data-a="ir" data-t="espera">Já liguei. O que faço agora?</button>` : `
<section class="grid gap-2.5 rounded-[22px] bg-suave p-5 dark:bg-[#1c1e21]">
  <h1 class="titulo">Nenhum sinal no teste BE-FAST</h1>
  <p class="m-0">Isso não descarta um AVC. Se os sintomas começaram de repente, ou se você está em dúvida, ligue 192.</p>
  <p class="m-0">Sinais que somem em minutos podem ser um AIT (“mini-AVC”) e também precisam de avaliação médica no mesmo dia.</p>
</section>
${ligar()}
<button class="btn" data-a="comecar">Repetir o teste</button>
<button class="btn btn-leve" data-a="fim">Voltar ao início</button>`,

  espera: () => `<h1 class="titulo">Enquanto o socorro chega</h1>
${ouvir('Ouvir as orientações')}
<label class="grid gap-1.5 font-bold" for="visto">Quando a pessoa foi vista bem pela última vez?
<input class="campo" type="time" id="visto" value="${esc(st.visto)}"></label>
<div class="grid grid-cols-3 gap-2">${[['hora', 'Horário acima'], ['acordou', 'Acordou assim'], ['nao', 'Não sei']].map(([v, t]) => `<button class="chip min-h-[48px] justify-center px-2 text-center text-[16px]" data-a="vt" data-v="${v}" aria-pressed="${st.vistoTipo === v}">${t}</button>`).join('')}</div>
<p class="m-0 text-[15px] text-mut dark:text-[#b3b5b9]">Esse horário define se o tratamento ainda é possível. Se a pessoa acordou assim, anote a hora em que foi dormir.</p>
<ul class="m-0 grid list-none gap-2.5 p-0">${ESPERA.map(([b, s], i) => `<li><label class="flex cursor-pointer items-start gap-3 rounded-2xl border-2 border-line p-3.5 has-[:checked]:border-ok dark:border-[#34363a]"><input class="mt-0.5 h-6 w-6 flex-none accent-ok" type="checkbox" data-i="${i}" ${st.feito.includes(i) ? 'checked' : ''}><span><b>${b}</b><small class="block text-[15px] text-mut dark:text-[#b3b5b9]">${s}</small></span></label></li>`).join('')}</ul>
<button class="btn btn-sinal" data-a="ir" data-t="cartao">Ver cartão para o socorrista</button>`,

  cartao: () => { const linhas = [['Tempo desde o alerta', `<span id="cdur" class="whitespace-nowrap text-[28px] tabular-nums">${dur(Date.now() - (st.inicio || Date.now()))}</span>`], ['Início do teste', st.inicio ? hhmm(st.inicio) : '—'], ['Visto bem por último', esc(vistoTxt())], ['Sinais', sinais().length ? sinais().map(esc).join('; ') : 'Nenhum no teste'], ['Nome', esc(perfil.nome) || '—'], ['Remédios', esc(perfil.remedios) || '—'], ['Anticoagulante', esc(perfil.anticoag) || 'Não informado'], ['Contato', esc(perfil.contato) || '—']];
    return `<h1 class="titulo">Mostre ao socorrista</h1>
<div class="overflow-hidden rounded-[20px] border-[3px] border-ink dark:border-[#f3f3f1]"><header class="bg-sinal px-4 py-3 text-[18px] font-bold text-ink">Suspeita de AVC</header>
<dl class="m-0 grid grid-cols-1 gap-x-3.5 gap-y-1 px-4 pb-3.5 pt-2 min-[380px]:grid-cols-[auto_minmax(0,1fr)] min-[380px]:gap-y-2">${linhas.map(([t, v]) => `<dt class="pt-0.5 text-[15px] text-mut dark:text-[#b3b5b9]">${t}</dt><dd class="m-0 mb-2 break-words font-bold min-[380px]:mb-0">${v}</dd>`).join('')}</dl></div>
<button class="btn btn-sinal" data-a="enviar">Enviar ou copiar resumo</button>
<button class="btn btn-leve" data-a="ir" data-t="perfil">Completar remédios e contato</button>
<button class="btn btn-leve" data-a="fim">Encerrar atendimento</button>`; },

  perfil: () => `<h1 class="titulo">Meus dados de saúde</h1>
<p class="m-0 text-[15px] text-mut dark:text-[#b3b5b9]">Preencha com calma, antes de uma emergência. Fica salvo só neste celular e aparece no cartão do socorrista.</p>
<label class="grid gap-1.5 font-bold" for="p-nome">Nome<input class="campo font-normal" type="text" id="p-nome" value="${esc(perfil.nome)}" autocomplete="name"></label>
<label class="grid gap-1.5 font-bold" for="p-rem">Remédios de uso contínuo<textarea class="campo min-h-[84px] font-normal" id="p-rem" placeholder="Ex.: losartana 50 mg, metformina 850 mg">${esc(perfil.remedios)}</textarea></label>
<p class="m-0 font-bold">Usa anticoagulante (varfarina, rivaroxabana, apixabana…)?</p>
<div class="grid grid-cols-3 gap-2">${['Sim', 'Não', 'Não sei'].map(v => `<button class="chip min-h-[48px] justify-center px-2 text-[16px]" data-a="ac" data-v="${v}" aria-pressed="${perfil.anticoag === v}">${v}</button>`).join('')}</div>
<label class="grid gap-1.5 font-bold" for="p-cont">Contato de emergência<input class="campo font-normal" type="text" id="p-cont" value="${esc(perfil.contato)}" placeholder="Ex.: Ana (filha) 11 90000-0000"></label>
<button class="btn btn-sinal" data-a="salvar">Salvar e voltar</button>`,

  aprender: () => `<h1 class="titulo">O que saber sobre o AVC</h1>
${[
  ['O que é', '<p class="m-0">O AVC acontece quando falta sangue em uma parte do cérebro. No isquêmico, o tipo mais comum, um coágulo entope uma artéria. No hemorrágico, um vaso se rompe.</p>'],
  ['Tempo é cérebro', '<p class="m-0">A cada minuto sem tratamento, milhões de neurônios morrem. O remédio que desfaz o coágulo costuma ser usado até 4,5 horas do início dos sintomas, por isso o horário importa tanto.</p>'],
  ['Como reconhecer: BE-FAST', '<ul class="m-0 pl-5"><li><b>B</b> (equilíbrio): perda súbita de equilíbrio ou tontura forte</li><li><b>E</b> (olhos): perda ou alteração súbita da visão</li><li><b>F</b> (face): o rosto entorta ao sorrir</li><li><b>A</b> (braços): um braço cai ao levantar os dois</li><li><b>S</b> (fala): fala enrolada ou dificuldade para entender</li><li><b>T</b> (tempo): ligue 192 e anote a hora do início</li></ul>'],
  ['AVC também acontece em jovens', '<p class="m-0">Adultos jovens também têm AVC, por causas próprias, como alterações no coração (por exemplo, o forame oval patente), e por fatores de risco que começam cedo. Ter pouca idade não descarta um AVC.</p>'],
  ['Como prevenir', '<ul class="m-0 pl-5"><li>Controle a pressão arterial: é o principal fator de risco.</li><li>Trate diabetes, colesterol e arritmias como a fibrilação atrial.</li><li>Não fume e evite o excesso de álcool.</li><li>Movimente-se e cuide do peso.</li></ul>']
].map(([h, c]) => `<section class="grid gap-2 border-t-2 border-line pt-3.5 dark:border-[#34363a]"><h2 class="m-0 text-[21px] font-bold leading-tight">${h}</h2>${c}</section>`).join('')}
<button class="btn btn-sinal" data-a="fim">Voltar ao início</button>`,

  instalar: () => `<h1 class="titulo">Instalar na tela inicial</h1>
<p class="m-0">Com o Alerta AVC na tela inicial, ele abre como um aplicativo e funciona mesmo sem internet.</p>
<section class="grid gap-2 rounded-[22px] bg-suave p-5 dark:bg-[#1c1e21]"><h2 class="m-0 text-[21px] font-bold">iPhone (Safari)</h2><ol class="m-0 pl-5"><li>Toque no botão de compartilhar (o quadrado com a seta para cima).</li><li>Escolha “Adicionar à Tela de Início”.</li><li>Toque em “Adicionar”.</li></ol></section>
<section class="grid gap-2 rounded-[22px] bg-suave p-5 dark:bg-[#1c1e21]"><h2 class="m-0 text-[21px] font-bold">Android (Chrome)</h2><ol class="m-0 pl-5"><li>Toque nos três pontinhos, no canto de cima.</li><li>Escolha “Instalar aplicativo” ou “Adicionar à tela inicial”.</li></ol></section>
<button class="btn btn-sinal" data-a="fim">Voltar ao início</button>`
};

/* ---------- topo, render e navegação ---------- */
const ehIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent);
const emApp = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const topo = () => {
  const v = `<button class="voz" data-a="voz" aria-pressed="${voz}">${voz ? 'Voz ligada' : 'Ler em voz'}</button>`;
  $('#topo').innerHTML = st.inicio && !['inicio', 'aprender', 'instalar'].includes(st.tela)
    ? `<div class="flex-1 whitespace-nowrap text-[20px] font-bold tabular-nums max-[380px]:text-[18px]"><small class="block text-[13px] font-normal text-[#c9c9c4]">Desde o alerta</small><span id="relogio">${dur(Date.now() - st.inicio)}</span></div>${v}<a class="whitespace-nowrap rounded-xl bg-alerta px-3.5 py-2.5 font-bold text-white no-underline" href="tel:192">192</a>`
    : `<div class="flex flex-1 items-center gap-2.5 text-[19px] font-bold"><i class="grid h-[30px] w-[30px] place-items-center rounded-lg bg-sinal"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M9 2v14M2 9h14" stroke="#141517" stroke-width="4" stroke-linecap="round"/></svg></i>Alerta AVC</div>${v}`;
};
let trava = null;
const acordado = async () => { const ativo = !!st.inicio && !['inicio', 'aprender', 'perfil', 'instalar'].includes(st.tela); try { if (ativo && !trava && 'wakeLock' in navigator) { trava = await navigator.wakeLock.request('screen'); trava.addEventListener('release', () => { trava = null; }); } else if (!ativo && trava) { await trava.release(); trava = null; } } catch (e) {} };
const render = fala => { $('#tela').innerHTML = T[st.tela](); topo(); guarda(); acordado(); window.scrollTo(0, 0); if (fala) falar(falaDaTela()); };
const ir = t => { st.tela = t; render(true); };
const aviso = m => { const a = $('#aviso'); a.textContent = m; a.classList.add('opacity-100'); clearTimeout(aviso.h); aviso.h = setTimeout(() => a.classList.remove('opacity-100'), 2200); };
const salvaPerfil = () => { const g = id => document.getElementById(id); if (g('p-nome')) { perfil.nome = g('p-nome').value.trim(); perfil.remedios = g('p-rem').value.trim(); perfil.contato = g('p-cont').value.trim(); } gravar('alertaAVC.perfil', perfil); };
const resumo = () => ['SUSPEITA DE AVC', `Início do teste: ${st.inicio ? hhmm(st.inicio) : '-'}`, `Visto bem por último: ${vistoTxt()}`, `Sinais: ${sinais().join('; ') || 'nenhum no teste'}`, `Nome: ${perfil.nome || '-'}`, `Remédios: ${perfil.remedios || '-'}`, `Anticoagulante: ${perfil.anticoag || 'não informado'}`, `Contato: ${perfil.contato || '-'}`].join('\n');
const copiar = txt => { const ok = () => aviso('Resumo copiado'); const alt = () => { try { const t = document.createElement('textarea'); t.value = txt; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0'; document.body.appendChild(t); t.select(); const r = document.execCommand('copy'); t.remove(); r ? ok() : aviso('Não foi possível copiar'); } catch (e) { aviso('Não foi possível copiar'); } }; navigator.clipboard ? navigator.clipboard.writeText(txt).then(ok, alt) : alt(); };

document.addEventListener('click', e => {
  const el = e.target.closest('[data-a]'); if (!el) return; const a = el.dataset.a;
  if (a === 'comecar') { const manter = st.inicio; st = novo(); st.inicio = manter || Date.now(); if (!vozManual) voz = true; ir('F'); }
  else if (a === 'repetir') { voz = true; topo(); falar(falaDaTela()); }
  else if (a === 'resp') { st.resp[el.dataset.k] = el.dataset.v; const i = ORDEM.indexOf(el.dataset.k); ir(i < 2 ? ORDEM[i + 1] : 'extra'); }
  else if (a === 'extra') { const x = EXTRAS[+el.dataset.i][1]; st.extras = st.extras.includes(x) ? st.extras.filter(v => v !== x) : [...st.extras, x]; render(false); }
  else if (a === 'ir') { if (el.dataset.t === 'perfil') volta = st.tela; ir(el.dataset.t); }
  else if (a === 'salvar') { salvaPerfil(); aviso('Dados salvos'); ir(volta === 'perfil' ? 'inicio' : volta); }
  else if (a === 'ac') { perfil.anticoag = el.dataset.v; salvaPerfil(); render(false); }
  else if (a === 'vt') { st.vistoTipo = el.dataset.v; render(false); }
  else if (a === 'voz') { voz = !voz; vozManual = true; topo(); if (voz) falar(falaDaTela() || 'Leitura em voz alta ligada.'); else try { speechSynthesis.cancel(); } catch (e) {} }
  else if (a === 'enviar') { const txt = resumo(); if (navigator.share) navigator.share({ title: 'Suspeita de AVC', text: txt }).catch(err => { if (!err || err.name !== 'AbortError') copiar(txt); }); else copiar(txt); }
  else if (a === 'instalar') { if (instalar) { instalar.prompt(); instalar.userChoice.finally(() => { instalar = null; render(false); }); } else ir('instalar'); }
  else if (a === 'fim') { st = novo(); apagar(ATEND); ir('inicio'); }
});
document.addEventListener('input', e => { if (e.target.id === 'visto') { st.visto = e.target.value; if (!st.vistoTipo || st.vistoTipo === 'nao') { st.vistoTipo = 'hora'; document.querySelectorAll('[data-a=vt]').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === 'hora')); } guarda(); } });
document.addEventListener('change', e => { const i = e.target.dataset?.i; if (e.target.type === 'checkbox' && i !== undefined) { const n = +i; st.feito = e.target.checked ? [...st.feito, n] : st.feito.filter(v => v !== n); guarda(); } });
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') { trava = null; acordado(); } });
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); instalar = e; if (st.tela === 'inicio') render(false); });
window.addEventListener('appinstalled', () => { instalar = null; aviso('Alerta AVC instalado'); if (st.tela === 'inicio') render(false); });
setInterval(() => { if (!st.inicio) return; const t = dur(Date.now() - st.inicio); const r = document.getElementById('relogio'); if (r) r.textContent = t; const c = document.getElementById('cdur'); if (c) c.textContent = t; }, 1000);
if ('serviceWorker' in navigator && location.protocol !== 'file:') { window.addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(() => {}); }); }
render(false);
}
