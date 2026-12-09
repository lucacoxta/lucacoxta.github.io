{
  // =========================================================
  //  DADOS DO PORTFÓLIO — edite aqui para atualizar o site
  // =========================================================
  const projetos = [
    {
      nome: "Tributo ao Linkin Park",
      tipo: "Landing page",
      destaque: "Projeto em destaque",
      img: "assets/projetos/linkin-park.jpg",
      url: "lucacoxta.github.io/tributo-linkin-park",
      resumo: "Site de fã sobre a trajetória da banda, da formação em 1996 à volta com From Zero em 2024, com uma homenagem a Chester Bennington.",
      desafio: "Transformar uma página longa de texto em algo agradável de ler, que contasse a história da banda do começo até hoje.",
      solucao: "Redesenhei tudo em tema escuro: linha do tempo, discografia em cards clicáveis, seção em memória de Chester e menu fixo que acompanha a leitura.",
      qualidade: "Responsivo do celular ao desktop, animações ao rolar com IntersectionObserver, respeito ao modo de movimento reduzido e informações revisadas.",
      stack: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
      site: "https://lucacoxta.github.io/tributo-linkin-park/",
      codigo: "https://github.com/lucacoxta/tributo-linkin-park"
    },
    {
      nome: "Campus Connect",
      tipo: "Aplicação web",
      contexto: "Projeto da disciplina de Gerência de Configuração e Manutenção de Software · UTFPR",
      img: "assets/projetos/campus-connect.jpg",
      url: "lucacoxta.github.io/campus-connect",
      resumo: "Plataforma para divulgar e organizar eventos acadêmicos do campus, com controle de vagas e publicação automatizada.",
      desafio: "Eventos do campus eram divulgados em murais e grupos soltos, sem controle de vagas.",
      solucao: "Programação única por data, com cadastro validado, busca sem diferenciar acentos, filtro por tipo e reserva de vagas que nunca passa do limite.",
      qualidade: "11 testes automatizados das regras de negócio e pipeline CI/CD no GitHub Actions: o deploy só acontece se o build e os testes passarem.",
      stack: ["JavaScript", "HTML", "CSS", "Node.js", "GitHub Actions", "GitHub Pages"],
      site: "https://lucacoxta.github.io/campus-connect/",
      codigo: "https://github.com/lucacoxta/campus-connect"
    },
    {
      nome: "Atlética Fúria XV de Março",
      tipo: "Site institucional",
      img: "assets/projetos/furia.jpg",
      url: "lucacoxta.github.io/site-atletica-furia",
      resumo: "Site oficial da atlética da UTFPR-CP, criado para fortalecer a marca e aproximar a comunidade acadêmica.",
      desafio: "Reunir em um só lugar a história, as modalidades, a diretoria, os parceiros e os eventos da atlética.",
      solucao: "Site com 7 páginas na identidade preta e amarela da Fúria: modalidades com contato direto no WhatsApp, diretoria organizada por setores e formulário de contato que funciona sem servidor.",
      qualidade: "Imagens otimizadas de mais de 40 MB para 1,4 MB, layout responsivo, animações com IntersectionObserver, acessibilidade e metadados para redes sociais.",
      stack: ["HTML", "CSS", "JavaScript", "UX/UI"],
      site: "https://lucacoxta.github.io/site-atletica-furia/",
      codigo: "https://github.com/lucacoxta/site-atletica-furia"
    },
    {
      nome: "HIM! Sneakers",
      tipo: "E-commerce (loja fictícia)",
      contexto: "Projeto final da disciplina de Programação Web Front-end · UTFPR",
      img: "assets/projetos/him.jpg",
      url: "lucacoxta.github.io/him-sneakers",
      resumo: "Loja virtual de sneakers inspirada na cultura urbana, com catálogo, página de produto e carrinho.",
      desafio: "Fazer uma loja que funcionasse de verdade no navegador, sem backend e sem framework.",
      solucao: "Catálogo gerado a partir de dados em JavaScript, com filtro e ordenação, uma página de produto para todos os tênis e carrinho lateral salvo no localStorage.",
      qualidade: "GIFs de 77 MB convertidos em vídeos de 3 MB, layout responsivo, validação de formulários e acessibilidade.",
      stack: ["HTML", "CSS", "JavaScript", "localStorage"],
      site: "https://lucacoxta.github.io/him-sneakers/",
      codigo: "https://github.com/lucacoxta/him-sneakers"
    }
  ];

  const experiencias = [
    {
      cargo: "Assistente Administrativo", org: "Secretaria de Estado da Educação do Paraná", periodo: "2025 – atual",
      itens: [
        "Organizo e controlo documentos e informações com foco em precisão.",
        "Elaboro relatórios e dou suporte aos processos administrativos."
      ]
    },
    {
      cargo: "Diretor de Marketing", org: "Atlética Fúria XV de Março · UTFPR-CP", periodo: "2025 – mai 2026",
      itens: [
        "Liderei o planejamento e a execução das campanhas de marketing digital da atlética.",
        "Fiz a gestão das redes sociais e coordenei a criação de peças com Photoshop e Canva.",
        "Desenvolvi o site institucional da atlética, do design à publicação.",
        "Promovido de Assessor de Marketing, cargo que ocupei em 2025."
      ]
    },
    {
      cargo: "Agente Recenseador", org: "IBGE · Censo Demográfico", periodo: "2022",
      itens: [
        "Coletei e validei dados em campo, garantindo a integridade das informações.",
        "Fiz atendimento direto ao público, com comunicação clara e organização."
      ]
    }
  ];

  // Linha do tempo resumida da seção Sobre
  const trajetoria = [
    ["2025 – hoje", "Assistente Administrativo", "Secretaria de Estado da Educação do Paraná · documentos, relatórios e suporte administrativo", true],
    ["2025 – 2026", "Diretor de Marketing", "Atlética Fúria XV de Março · campanhas, redes sociais e o site da atlética"],
    ["2024 – 2025", "Formação em TIC · 960 horas", "Talento Tech-PR / UEPG · web, mobile, Python e banco de dados · conceito 9,25"],
    ["2022 – hoje", "Engenharia de Software", "UTFPR · Universidade Tecnológica Federal do Paraná, Cornélio Procópio", true],
    ["2022", "Agente Recenseador", "IBGE · Censo Demográfico · coleta de dados em campo e atendimento ao público"]
  ];

  const formacao = [
    ["2022 – em curso", "Bacharelado em Engenharia de Software", "Universidade Tecnológica Federal do Paraná · Cornélio Procópio", ["UTFPR", "Em curso"]],
    ["2024 – 2025", "Formação em TIC", "Talento Tech-PR / UEPG · web, mobile, Python, POO e banco de dados", ["960 horas", "Conceito 9,25"]]
  ];

  const certificados = [
    {
      nome: "AI for App Building", org: "Google · Coursera", data: "jul 2026",
      info: "Credencial QQJQYBLIVF37", pdf: "assets/certificados/ia-google.pdf",
      paginas: ["assets/certificados/ia-google-1.jpg"]
    },
    {
      nome: "Imersão Arquitetura Web com IA", org: "Alura", data: "jul 2026",
      info: "Carga horária de 4 horas", pdf: "assets/certificados/alura.pdf",
      paginas: ["assets/certificados/alura-1.jpg"]
    },
    {
      nome: "Formação em TIC · 960h", org: "Talento Tech-PR · UEPG", data: "out 2025",
      info: "Conceito final 9,25 · registro BF955-96D60-E4439", pdf: "assets/certificados/talento-tech.pdf",
      paginas: ["assets/certificados/talento-tech-1.jpg", "assets/certificados/talento-tech-2.jpg"]
    },
    {
      nome: "Scrum na Prática", org: "UTFPR · SECOMP", data: "dez 2024",
      info: "Minicurso de 3h30", pdf: "assets/certificados/scrum.pdf",
      paginas: ["assets/certificados/scrum-1.jpg"]
    }
  ];

  const stack = [
    ["Front-end", ["HTML5", "CSS3", "JavaScript (ES6+)", "Design responsivo", "APIs REST"]],
    ["Mobile", ["Flutter", "Dart"]],
    ["Back-end e dados", ["Node.js", "Python", "SQL", "SQLite", "MySQL"]],
    ["Qualidade e entrega", ["Git", "GitHub", "GitHub Actions", "CI/CD", "Testes automatizados"]],
    ["Design", ["Figma", "Photoshop", "Canva", "UX/UI"]],
    ["Métodos", ["Scrum", "IA generativa"]],
    ["Idiomas", ["Português · nativo", "Inglês · intermediário (técnico)"]]
  ];

  // =========================================================
  //  RENDERIZAÇÃO
  // =========================================================
  const $ = (sel) => document.querySelector(sel);
  const chips = (lista) => lista.map((t) => `<span class="chip">${t}</span>`).join("");
  const seta = `<span aria-hidden="true">↗</span>`;

  // Projetos: o primeiro em destaque, os outros em cards
  $("#cases").innerHTML = projetos.map((p, n) => `
    <article class="project${n === 0 ? " project--featured" : ""} rv">
      <a class="project__shot" href="${p.site}" target="_blank" rel="noopener" aria-label="Visitar o site ${p.nome}">
        <span class="project__url"><i></i><i></i><i></i>${p.url}</span>
        <img src="${p.img}" alt="Tela do projeto ${p.nome}" loading="lazy">
      </a>
      <div class="project__body">
        <div class="project__meta">
          <span class="badge">${p.tipo}</span>
          ${p.destaque ? `<span class="badge badge--accent">${p.destaque}</span>` : ""}
        </div>
        <h3>${p.nome}</h3>
        ${p.contexto ? `<p class="project__ctx">${p.contexto}</p>` : ""}
        <p class="project__lead">${p.resumo}</p>
        <details class="project__more"${n === 0 ? " open" : ""}>
          <summary>Como eu fiz</summary>
          <dl>
            <div><dt>A ideia</dt><dd>${p.desafio}</dd></div>
            <div><dt>O que fiz</dt><dd>${p.solucao}</dd></div>
            <div><dt>Detalhes</dt><dd>${p.qualidade}</dd></div>
          </dl>
        </details>
        <div class="chips">${chips(p.stack)}</div>
        <div class="project__links">
          <a class="btn btn--main btn--sm" href="${p.site}" target="_blank" rel="noopener">Visitar site ${seta}</a>
          <a class="btn btn--ghost btn--sm" href="${p.codigo}" target="_blank" rel="noopener">Ver código</a>
        </div>
      </div>
    </article>`).join("");

  // Sobre: trajetória e competências
  $("#journey").innerHTML = trajetoria.map(([quando, titulo, info, agora]) => `
    <li class="journey__item${agora ? " is-now" : ""}">
      <span class="journey__when">${quando}</span>
      <div><strong>${titulo}</strong><span>${info}</span></div>
    </li>`).join("");

  $("#skills").innerHTML = stack.map(([grupo, itens], n) => `
    <div class="skills__row${n > 2 ? " skills__row--extra" : ""}"><span class="skills__name">${grupo}</span><div class="tags">${itens.map((t) => `<span class="tag">${t}</span>`).join("")}</div></div>`).join("");

  // Formação
  $("#edu").innerHTML = formacao.map(([periodo, curso, inst, tags]) => `
    <article class="degree">
      <span class="degree__when">${periodo}</span>
      <h3>${curso}</h3>
      <p>${inst}</p>
      <div class="degree__tags">${tags.map((t) => `<span>${t}</span>`).join("")}</div>
    </article>`).join("");

  $("#certs").innerHTML = certificados.map((c, n) => `
    <li>
      <button class="cert-row" data-cert="${n}" data-thumb="${c.paginas[0]}" aria-label="Ver certificado ${c.nome}">
        <span class="cert-row__num">${String(n + 1).padStart(2, "0")}</span>
        <img class="cert-row__thumb" src="${c.paginas[0]}" alt="" loading="lazy">
        <span class="cert-row__text">
          <strong>${c.nome}</strong>
          <span>${c.org} · ${c.data}</span>
          <small>${c.info}${c.paginas.length > 1 ? " · " + c.paginas.length + " páginas" : ""}</small>
        </span>
        <span class="cert-row__go" aria-hidden="true">↗</span>
      </button>
    </li>`).join("");

  // Prévia do certificado que acompanha o mouse
  const previa = $("#cert-preview");
  const temMouse = matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (temMouse) {
    $("#certs").addEventListener("pointerover", (e) => {
      const b = e.target.closest(".cert-row");
      if (!b) return;
      previa.src = b.dataset.thumb;
      previa.classList.add("on");
    });
    $("#certs").addEventListener("pointerleave", () => previa.classList.remove("on"));
    $("#certs").addEventListener("pointermove", (e) => {
      previa.style.transform = `translate(${e.clientX + 24}px, ${e.clientY - 90}px)`;
    });
  }

  // Mostrar todas as competências
  const maisSkills = $("#skills-mais");
  maisSkills.addEventListener("click", () => {
    const aberto = $("#skills").classList.toggle("is-open");
    maisSkills.setAttribute("aria-expanded", aberto);
    maisSkills.innerHTML = aberto ? 'Mostrar menos <span aria-hidden="true">−</span>' : 'Ver todas as competências <span aria-hidden="true">+</span>';
  });

  // Foto vira pixel art (no celular, ao tocar)
  const cartaoFoto = $(".photo-card");
  if (!matchMedia("(hover: hover)").matches) $(".sticker--a span").textContent = "toque na foto";
  cartaoFoto.addEventListener("click", () => cartaoFoto.classList.toggle("is-pixel"));

  // Números do topo contando
  const contar = (el) => {
    const fim = parseFloat(el.dataset.count), casas = Number(el.dataset.dec || 0);
    const t0 = performance.now(), dur = 1500;
    const passo = (t) => {
      const p = Math.min((t - t0) / dur, 1), v = fim * (1 - Math.pow(1 - p, 3));
      el.textContent = v.toFixed(casas).replace(".", ",");
      if (p < 1) requestAnimationFrame(passo);
    };
    requestAnimationFrame(passo);
  };
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const obsNum = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { contar(e.target); obsNum.unobserve(e.target); }
    }), { threshold: 0.6 });
    document.querySelectorAll("[data-count]").forEach((el) => obsNum.observe(el));
  }

  // Visualizador de certificados
  const viewer = $("#viewer");
  const vImg = $("#v-img");
  const vPages = $("#v-pages");
  let atual = 0, pagina = 0;
  const mostrar = () => {
    const c = certificados[atual];
    vImg.src = c.paginas[pagina];
    vImg.alt = "Certificado " + c.nome + (c.paginas.length > 1 ? ", página " + (pagina + 1) : "");
    $("#v-title").textContent = c.nome;
    $("#v-info").textContent = c.org + " · " + c.data;
    $("#v-pdf").href = c.pdf;
    vPages.innerHTML = c.paginas.length > 1
      ? c.paginas.map((_, k) => `<button class="${k === pagina ? "on" : ""}" data-pg="${k}">Página ${k + 1}</button>`).join("")
      : "";
  };
  const abrir = (n) => {
    atual = n; pagina = 0; mostrar();
    if (viewer.showModal) viewer.showModal(); else viewer.setAttribute("open", "");
  };
  const fechar = () => { if (viewer.close) viewer.close(); else viewer.removeAttribute("open"); };
  const passo = (d) => { atual = (atual + d + certificados.length) % certificados.length; pagina = 0; mostrar(); };
  $("#certs").addEventListener("click", (e) => {
    const b = e.target.closest("[data-cert]");
    if (b) { previa.classList.remove("on"); abrir(Number(b.dataset.cert)); }
  });
  $("#v-close").addEventListener("click", fechar);
  $("#v-prev").addEventListener("click", () => passo(-1));
  $("#v-next").addEventListener("click", () => passo(1));
  vPages.addEventListener("click", (e) => {
    const b = e.target.closest("[data-pg]");
    if (b) { pagina = Number(b.dataset.pg); mostrar(); }
  });
  viewer.addEventListener("click", (e) => { if (e.target === viewer) fechar(); });
  viewer.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") passo(-1);
    if (e.key === "ArrowRight") passo(1);
  });

  $("#ano").textContent = new Date().getFullYear();

  // Copiar e-mail
  const copiar = $("#copiar");
  copiar.addEventListener("click", async () => {
    const email = $("#email-txt").textContent;
    try {
      await navigator.clipboard.writeText(email);
      copiar.textContent = "Copiado ✓";
    } catch (erro) {
      copiar.textContent = "Selecione e copie";
    }
    setTimeout(() => { copiar.textContent = "Copiar e-mail"; }, 2200);
  });

  // Tema claro e escuro
  const raiz = document.documentElement;
  const botaoTema = $("#tema");
  const rotuloTema = () => botaoTema.setAttribute("aria-label", raiz.dataset.theme === "dark" ? "Mudar para o tema claro" : "Mudar para o tema escuro");
  rotuloTema();
  botaoTema.addEventListener("click", () => {
    raiz.dataset.theme = raiz.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("tema", raiz.dataset.theme); } catch (e) {}
    rotuloTema();
  });

  // Player do Spotify (só carrega quando a pessoa clica)
  const botaoMusica = $("#musica");
  const player = $("#player");
  const moldura = player.querySelector(".player__frame");
  const abrirPlayer = (abrir) => {
    if (abrir && !moldura.firstChild) {
      moldura.innerHTML = `<iframe src="${moldura.dataset.src}" title="Linkin Park no Spotify" width="100%" height="352" frameborder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>`;
    }
    player.hidden = !abrir;
    botaoMusica.setAttribute("aria-expanded", abrir);
    botaoMusica.classList.toggle("is-on", abrir);
  };
  botaoMusica.addEventListener("click", () => abrirPlayer(player.hidden));
  $("#player-fechar").addEventListener("click", () => { abrirPlayer(false); botaoMusica.focus(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !player.hidden) abrirPlayer(false); });

  // Menu no celular
  const topo = $(".top");
  const menu = $(".menu");
  const setMenu = (aberto) => {
    topo.classList.toggle("open", aberto);
    menu.setAttribute("aria-expanded", aberto);
    menu.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
  };
  menu.addEventListener("click", () => setMenu(!topo.classList.contains("open")));
  document.querySelectorAll(".nav a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  // Barra de progresso e cabeçalho ao rolar
  const barra = $(".progress");
  const aoRolar = () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    barra.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`;
    topo.classList.toggle("solid", scrollY > 20);
  };
  aoRolar();
  addEventListener("scroll", aoRolar, { passive: true });

  // Brilho que segue o mouse nos cards
  document.querySelectorAll(".project").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });

  // Animação de entrada
  document.documentElement.classList.add("js");
  const revelar = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); revelar.unobserve(e.target); }
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });
  document.querySelectorAll(".rv").forEach((el) => revelar.observe(el));

  // Link ativo no menu
  const links = document.querySelectorAll(".nav a");
  const secoes = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => {
      if (e.isIntersecting) links.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main section[id]").forEach((s) => secoes.observe(s));
}
