{
  // =========================================================
  //  DADOS DO PORTFÓLIO — edite aqui para atualizar o site
  // =========================================================
  const projetos = [
    {
      nome: "Campus Connect",
      tipo: "Aplicação web",
      contexto: "Projeto da disciplina de Gerência de Configuração e Manutenção de Software · UTFPR",
      destaque: "Projeto em destaque",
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
    },
    {
      nome: "Tributo ao Linkin Park",
      tipo: "Landing page",
      img: "assets/projetos/linkin-park.jpg",
      url: "lucacoxta.github.io/tributo-linkin-park",
      resumo: "Site de fã sobre a trajetória da banda, da formação em 1996 à volta com From Zero em 2024, com uma homenagem a Chester Bennington.",
      desafio: "Transformar uma página longa de texto em algo agradável de ler, que contasse a história da banda do começo até hoje.",
      solucao: "Redesenhei tudo em tema escuro: linha do tempo, discografia em cards clicáveis, seção em memória de Chester e menu fixo que acompanha a leitura.",
      qualidade: "Responsivo do celular ao desktop, animações ao rolar com IntersectionObserver, respeito ao modo de movimento reduzido e informações revisadas.",
      stack: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
      site: "https://lucacoxta.github.io/tributo-linkin-park/",
      codigo: "https://github.com/lucacoxta/tributo-linkin-park"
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

  const formacao = [
    ["2022 – em curso", "Bacharelado em Engenharia de Software", "UTFPR · Universidade Tecnológica Federal do Paraná, Cornélio Procópio"],
    ["2024 – 2025", "Formação em TIC · 960 horas", "Talento Tech-PR / UEPG · conceito final 9,25 · web, mobile, Python, POO e banco de dados"]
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
    ["Métodos e idiomas", ["Scrum", "IA generativa", "Português nativo", "Inglês intermediário (técnico)"]]
  ];

  // =========================================================
  //  RENDERIZAÇÃO
  // =========================================================
  const chips = (lista) => lista.map((t) => `<span class="chip">${t}</span>`).join("");

  document.getElementById("cases").innerHTML = projetos.map((p) => `
    <article class="case rv">
      <a class="browser" href="${p.site}" target="_blank" rel="noopener" aria-label="Abrir ${p.nome}">
        <div class="browser__bar"><span class="dots"><i></i><i></i><i></i></span><span class="browser__url">${p.url}</span></div>
        <div class="browser__shot"><img src="${p.img}" alt="Tela do projeto ${p.nome}" loading="lazy"></div>
      </a>
      <div>
        <div class="case__meta">
          ${p.destaque ? `<span class="badge badge--g">${p.destaque}</span>` : ""}
          <span class="badge">${p.tipo}</span>
        </div>
        <h3>${p.nome}</h3>
        ${p.contexto ? `<p class="case__ctx">${p.contexto}</p>` : ""}
        <p class="case__lead">${p.resumo}</p>
        <dl>
          <div><dt>a ideia</dt><dd>${p.desafio}</dd></div>
          <div><dt>o que fiz</dt><dd>${p.solucao}</dd></div>
          <div><dt>detalhes</dt><dd>${p.qualidade}</dd></div>
        </dl>
        <div class="chips">${chips(p.stack)}</div>
        <div class="case__links">
          <a class="btn btn--main btn--sm" href="${p.site}" target="_blank" rel="noopener">Ver ao vivo ↗</a>
          <a class="btn btn--ghost btn--sm" href="${p.codigo}" target="_blank" rel="noopener">Ver código</a>
        </div>
      </div>
    </article>`).join("");

  document.getElementById("jobs").innerHTML = experiencias.map((e) => `
    <article class="job rv">
      <div class="job__top"><h3>${e.cargo}</h3><span class="mono">${e.periodo}</span></div>
      <p class="job__org">${e.org}</p>
      <ul>${e.itens.map((i) => `<li>${i}</li>`).join("")}</ul>
    </article>`).join("");

  document.getElementById("edu").innerHTML = formacao.map(([periodo, curso, inst]) => `
    <article class="rv"><span class="mono">${periodo}</span><h3>${curso}</h3><p>${inst}</p></article>`).join("");

  document.getElementById("certs").innerHTML = certificados.map((c, n) => `
    <article class="cert rv">
      <button class="cert__thumb" data-cert="${n}" aria-label="Ampliar certificado ${c.nome}">
        <img src="${c.paginas[0]}" alt="Certificado ${c.nome}" loading="lazy">
        <span class="cert__zoom">Ampliar ⤢</span>
      </button>
      <div class="cert__info">
        <span class="mono">${c.org} · ${c.data}</span>
        <strong>${c.nome}</strong>
        <span>${c.info}${c.paginas.length > 1 ? " · " + c.paginas.length + " páginas" : ""}</span>
      </div>
    </article>`).join("");

  // Visualizador
  const viewer = document.getElementById("viewer");
  const vImg = document.getElementById("v-img");
  const vPages = document.getElementById("v-pages");
  let atual = 0, pagina = 0;
  const mostrar = () => {
    const c = certificados[atual];
    vImg.src = c.paginas[pagina];
    vImg.alt = "Certificado " + c.nome + (c.paginas.length > 1 ? ", página " + (pagina + 1) : "");
    document.getElementById("v-title").textContent = c.nome;
    document.getElementById("v-info").textContent = c.org + " · " + c.data;
    document.getElementById("v-pdf").href = c.pdf;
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
  document.getElementById("certs").addEventListener("click", (e) => {
    const b = e.target.closest("[data-cert]");
    if (b) abrir(Number(b.dataset.cert));
  });
  document.getElementById("v-close").addEventListener("click", fechar);
  document.getElementById("v-prev").addEventListener("click", () => passo(-1));
  document.getElementById("v-next").addEventListener("click", () => passo(1));
  vPages.addEventListener("click", (e) => {
    const b = e.target.closest("[data-pg]");
    if (b) { pagina = Number(b.dataset.pg); mostrar(); }
  });
  viewer.addEventListener("click", (e) => { if (e.target === viewer) fechar(); });
  viewer.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") passo(-1);
    if (e.key === "ArrowRight") passo(1);
  });

  document.getElementById("stack-grid").innerHTML = stack.map(([grupo, itens]) => `
    <article class="rv"><h3>${grupo}</h3><div class="chips">${chips(itens)}</div></article>`).join("");

  document.getElementById("ano").textContent = new Date().getFullYear();

  // Copiar e-mail
  const copiar = document.getElementById("copiar");
  copiar.addEventListener("click", async () => {
    const email = document.getElementById("email-txt").textContent;
    try {
      await navigator.clipboard.writeText(email);
      copiar.textContent = "Copiado ✓";
    } catch (erro) {
      copiar.textContent = "Selecione e copie";
    }
    setTimeout(() => { copiar.textContent = "Copiar e-mail"; }, 2200);
  });

  // Menu mobile
  const topo = document.querySelector(".top");
  const menu = document.querySelector(".menu");
  menu.addEventListener("click", () => {
    const aberto = topo.classList.toggle("open");
    menu.setAttribute("aria-expanded", aberto);
  });
  document.querySelectorAll(".nav a").forEach((a) => a.addEventListener("click", () => {
    topo.classList.remove("open");
    menu.setAttribute("aria-expanded", false);
  }));

  // Animação de entrada
  const revelar = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); revelar.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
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
