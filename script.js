/* =========================================================
   Configurações principais — Lidia TV Box
   Edite apenas estas constantes para atualizar contato, frase e logos.
   ========================================================= */
const WHATSAPP_NUMERO = '5531988426384';
const INSTAGRAM_URL = 'https://www.instagram.com/lidiasouza5584';
const MENSAGEM_PADRAO = 'Olá Lidia! Vim pelo Instagram e quero saber mais.';

// Frase exibida na seção "Quem é a Lidia"
const FRASE_LIDIA = '“Eu mesma instalo, configuro tudo na sua TV e te ensino a usar com calma, sem complicação.”';

// Logos exibidos na faixa animada (pasta: images/logos/)
// Para adicionar outro serviço, salve o arquivo em images/logos/ e inclua um item abaixo.
const SERVICOS_LOGOS = [
  { nome: 'Netflix', arquivo: 'images/logos/netflix.svg' },
  { nome: 'Globoplay', arquivo: 'images/logos/globoplay.svg' },
  { nome: 'Prime Video', arquivo: 'images/logos/prime-video.svg' },
  { nome: 'Disney+', arquivo: 'images/logos/disney-plus.svg' },
  { nome: 'Max', arquivo: 'images/logos/max.svg' },
  { nome: 'Paramount+', arquivo: 'images/logos/paramount-plus.svg' },
  { nome: 'YouTube', arquivo: 'images/logos/youtube.svg' },
  { nome: 'Telecine', arquivo: 'images/logos/telecine.svg' },
  { nome: 'Premiere', arquivo: 'images/logos/premiere.svg' },
  { nome: 'Spotify', arquivo: 'images/logos/spotify.svg' },
  { nome: 'Apple TV+', arquivo: 'images/logos/apple-tv.svg' },
  { nome: 'Crunchyroll', arquivo: 'images/logos/crunchyroll.svg' }
];

/* =========================================================
   Inicialização
   ========================================================= */
document.documentElement.classList.add('js-ready');

function criarLinkWhatsApp(mensagem) {
  const texto = mensagem && mensagem.trim() ? mensagem : MENSAGEM_PADRAO;
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(texto)}`;
}

function configurarLinksContato() {
  const botoesWa = document.querySelectorAll('.js-wa-link');
  botoesWa.forEach((link) => {
    const msg = link.getAttribute('data-wa-msg') || MENSAGEM_PADRAO;
    link.setAttribute('href', criarLinkWhatsApp(msg));
    link.setAttribute('target', '_blank');
    link.setAttribute('rel', 'noopener noreferrer');
  });

  document.querySelectorAll('.js-ig-link').forEach((link) => {
    link.setAttribute('href', INSTAGRAM_URL);
  });

  const quoteEl = document.getElementById('lidia-quote');
  if (quoteEl && FRASE_LIDIA) {
    quoteEl.textContent = FRASE_LIDIA;
  }

  const anoEl = document.getElementById('ano-atual');
  if (anoEl) {
    anoEl.textContent = String(new Date().getFullYear());
  }
}

function criarChipLogo(item) {
  const chip = document.createElement('div');
  chip.className = 'logo-chip';
  chip.setAttribute('title', item.nome);

  const img = document.createElement('img');
  img.src = item.arquivo;
  img.alt = `Logo ${item.nome}`;
  img.loading = 'lazy';
  img.width = 100;
  img.height = 26;

  // Fallback elegante em texto caso algum arquivo não carregue
  img.addEventListener('error', () => {
    chip.innerHTML = '';
    const span = document.createElement('span');
    span.className = 'logo-chip__text';
    span.textContent = item.nome;
    chip.appendChild(span);
  });

  chip.appendChild(img);
  return chip;
}

function montarMarqueeLogos() {
  const track = document.getElementById('marquee-track');
  const marquee = document.getElementById('logos-marquee');
  if (!track || !marquee) return;

  // Duplica a sequência para rolagem contínua sem corte
  const listaDuplicada = [...SERVICOS_LOGOS, ...SERVICOS_LOGOS];
  listaDuplicada.forEach((servico, index) => {
    const chip = criarChipLogo(servico);
    if (index >= SERVICOS_LOGOS.length) {
      chip.setAttribute('aria-hidden', 'true');
    }
    track.appendChild(chip);
  });

  // Pausa ao tocar no celular
  marquee.addEventListener('touchstart', () => marquee.classList.add('is-paused'), { passive: true });
  marquee.addEventListener('touchend', () => marquee.classList.remove('is-paused'), { passive: true });
}

function configurarAbasMockupTV() {
  const tabs = document.querySelectorAll('.tv-tab');
  const tiles = document.querySelectorAll('.tv-tile');
  if (!tabs.length || !tiles.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const categoria = tab.getAttribute('data-cat');

      tabs.forEach((item) => {
        const ativa = item === tab;
        item.classList.toggle('is-active', ativa);
        item.setAttribute('aria-selected', ativa ? 'true' : 'false');
      });

      tiles.forEach((tile) => {
        const tileCat = tile.getAttribute('data-cat');
        if (categoria === 'todos') {
          tile.classList.remove('is-dimmed', 'is-highlighted');
        } else {
          const match = tileCat === categoria;
          tile.classList.toggle('is-highlighted', match);
          tile.classList.toggle('is-dimmed', !match);
        }
      });
    });
  });
}

function configurarFallbackImagens() {
  document.querySelectorAll('.js-img-fallback').forEach((img) => {
    img.addEventListener('error', () => {
      const label = img.getAttribute('data-fallback-label') || img.alt || 'Lidia TV Box';
      const box = document.createElement('div');
      box.className = 'img-placeholder';
      box.setAttribute('role', 'img');
      box.setAttribute('aria-label', label);
      box.textContent = label;
      img.replaceWith(box);
    });
  });
}

function configurarAnimacoesRolagem() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveals = document.querySelectorAll('.reveal');
  const counters = document.querySelectorAll('.js-counter');

  if (reducedMotion || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );

  reveals.forEach((el) => revealObserver.observe(el));

  const animarContador = (el) => {
    const alvo = Number(el.getAttribute('data-target')) || 0;
    const duracao = 700;
    const inicio = performance.now();

    const passo = (agora) => {
      const progresso = Math.min((agora - inicio) / duracao, 1);
      const valor = Math.max(1, Math.round(progresso * alvo));
      el.textContent = String(valor);
      if (progresso < 1) {
        requestAnimationFrame(passo);
      } else {
        el.textContent = String(alvo);
      }
    };

    requestAnimationFrame(passo);
  };

  const counterObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animarContador(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((counter) => counterObserver.observe(counter));
}

document.addEventListener('DOMContentLoaded', () => {
  configurarLinksContato();
  montarMarqueeLogos();
  configurarAbasMockupTV();
  configurarFallbackImagens();
  configurarAnimacoesRolagem();
});
