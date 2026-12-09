{
  // =========================================================
  //  DADOS DO PORTFÓLIO — edite aqui para atualizar o site
  //  Cada texto tem a versão em português (pt) e em inglês (en).
  // =========================================================
  const projetos = [
    {
      nome: "Tributo ao Linkin Park",
      nomeEn: "Linkin Park Tribute",
      tipo: { pt: "Site interativo", en: "Interactive website" },
      destaque: { pt: "Projeto em destaque", en: "Featured project" },
      img: "assets/projetos/linkin-park.jpg",
      url: "lucacoxta.github.io/tributo-linkin-park",
      resumo: {
        pt: "Site de fã sobre a trajetória da banda, da formação em 1996 à volta com From Zero em 2024, com uma homenagem a Chester Bennington.",
        en: "A fan site about the band's story, from 1996 to their 2024 comeback with From Zero, with a tribute to Chester Bennington."
      },
      desafio: {
        pt: "Transformar uma página longa de texto em algo agradável e interativo, que contasse a história da banda do começo até hoje.",
        en: "Turning a long page of text into something enjoyable and interactive that tells the band's story from start to today."
      },
      solucao: {
        pt: "Tema escuro com linha do tempo, player de vídeos dentro do site, carrossel de letras, quiz com pontuação e uma seção em memória de Chester.",
        en: "Dark theme with a timeline, an in-page video player, a lyrics carousel, a scored quiz and a section in memory of Chester."
      },
      qualidade: {
        pt: "Atalhos de teclado, vídeos que só carregam quando aparecem, responsivo do celular ao desktop e respeito ao modo de movimento reduzido.",
        en: "Keyboard shortcuts, videos that only load when visible, responsive from phone to desktop and support for reduced motion."
      },
      stack: ["HTML", "CSS", "JavaScript", "YouTube API"],
      site: "https://lucacoxta.github.io/tributo-linkin-park/",
      codigo: "https://github.com/lucacoxta/tributo-linkin-park"
    },
    {
      nome: "Campus Connect",
      tipo: { pt: "Aplicação web", en: "Web app" },
      contexto: {
        pt: "Projeto da disciplina de Gerência de Configuração e Manutenção de Software · UTFPR",
        en: "Software Configuration Management and Maintenance course project · UTFPR"
      },
      img: "assets/projetos/campus-connect.jpg",
      url: "lucacoxta.github.io/campus-connect",
      resumo: {
        pt: "Plataforma para divulgar e organizar eventos acadêmicos do campus, com controle de vagas e publicação automatizada.",
        en: "A platform to promote and organize campus events, with seat limits and automated publishing."
      },
      desafio: {
        pt: "Eventos do campus eram divulgados em murais e grupos soltos, sem controle de vagas.",
        en: "Campus events were spread across bulletin boards and group chats, with no control over seats."
      },
      solucao: {
        pt: "Programação única por data, com cadastro validado, busca sem diferenciar acentos, filtro por tipo e reserva de vagas que nunca passa do limite.",
        en: "A single schedule by date, with validated sign-up, accent-insensitive search, type filters and seat booking that never goes over the limit."
      },
      qualidade: {
        pt: "11 testes automatizados das regras de negócio e pipeline CI/CD no GitHub Actions: o deploy só acontece se o build e os testes passarem.",
        en: "11 automated tests for the business rules and a CI/CD pipeline on GitHub Actions: it only deploys if the build and tests pass."
      },
      stack: ["JavaScript", "HTML", "CSS", "Node.js", "GitHub Actions"],
      site: "https://lucacoxta.github.io/campus-connect/",
      codigo: "https://github.com/lucacoxta/campus-connect",
      estudo: "estudo-de-caso/campus-connect.html"
    },
    {
      nome: "Atlética Fúria XV de Março",
      tipo: { pt: "Site institucional", en: "Institutional website" },
      img: "assets/projetos/furia.jpg",
      url: "lucacoxta.github.io/site-atletica-furia",
      resumo: {
        pt: "Site oficial da atlética da UTFPR-CP, criado para fortalecer a marca e aproximar a comunidade acadêmica.",
        en: "Official website of UTFPR-CP's student sports association, built to strengthen the brand and bring students closer."
      },
      desafio: {
        pt: "Reunir em um só lugar a história, as modalidades, a diretoria, os parceiros e os eventos da atlética.",
        en: "Bringing the association's history, sports, board, partners and events together in one place."
      },
      solucao: {
        pt: "Site com 7 páginas na identidade preta e amarela da Fúria: modalidades com contato direto no WhatsApp, diretoria organizada por setores e formulário de contato que funciona sem servidor.",
        en: "A 7-page site in Fúria's black and yellow identity: sports with direct WhatsApp contact, a board organized by area and a contact form that works without a server."
      },
      qualidade: {
        pt: "Imagens otimizadas de mais de 40 MB para 1,4 MB, layout responsivo, animações com IntersectionObserver, acessibilidade e metadados para redes sociais.",
        en: "Images optimized from over 40 MB to 1.4 MB, responsive layout, IntersectionObserver animations, accessibility and social media metadata."
      },
      stack: ["HTML", "CSS", "JavaScript", "UX/UI"],
      site: "https://lucacoxta.github.io/site-atletica-furia/",
      codigo: "https://github.com/lucacoxta/site-atletica-furia"
    },
    {
      nome: "HIM! Sneakers",
      tipo: { pt: "E-commerce (loja fictícia)", en: "E-commerce (mock store)" },
      contexto: {
        pt: "Projeto final da disciplina de Programação Web Front-end · UTFPR",
        en: "Final project for the Front-end Web Programming course · UTFPR"
      },
      img: "assets/projetos/him.jpg",
      url: "lucacoxta.github.io/him-sneakers",
      resumo: {
        pt: "Loja virtual de sneakers inspirada na cultura urbana, com catálogo, página de produto e carrinho.",
        en: "A streetwear-inspired sneaker store with a catalog, product page and shopping cart."
      },
      desafio: {
        pt: "Fazer uma loja que funcionasse de verdade no navegador, sem backend e sem framework.",
        en: "Building a store that really works in the browser, with no backend and no framework."
      },
      solucao: {
        pt: "Catálogo gerado a partir de dados em JavaScript, com filtro e ordenação, uma página de produto para todos os tênis e carrinho lateral salvo no localStorage.",
        en: "A catalog generated from JavaScript data, with filters and sorting, one product page for every sneaker and a side cart saved in localStorage."
      },
      qualidade: {
        pt: "GIFs de 77 MB convertidos em vídeos de 3 MB, layout responsivo, validação de formulários e acessibilidade.",
        en: "77 MB of GIFs converted into 3 MB of video, responsive layout, form validation and accessibility."
      },
      stack: ["HTML", "CSS", "JavaScript", "localStorage"],
      site: "https://lucacoxta.github.io/him-sneakers/",
      codigo: "https://github.com/lucacoxta/him-sneakers"
    }
  ];

  // Projetos menores, mostrados em lista
  const outros = [
    { nome: "Porsche 911", info: { pt: "Página de fã com linha do tempo interativa das gerações", en: "Fan page with an interactive timeline of every generation" }, stack: "HTML · CSS · JavaScript", site: "https://lucacoxta.github.io/porsche-911/", codigo: "https://github.com/lucacoxta/porsche-911" },
    { nome: "Portal do Rock", info: { pt: "Cards das lendas do rock com busca e filtro por década", en: "Rock legends cards with search and decade filter" }, stack: "HTML · CSS · JavaScript", site: "https://lucacoxta.github.io/portal-do-rock/", codigo: "https://github.com/lucacoxta/portal-do-rock" },
    { nome: { pt: "Laboratório JS", en: "JS Lab" }, info: { pt: "Média escolar, formulário que gera TXT e lista dinâmica", en: "Grade calculator, form to TXT file and dynamic list" }, stack: "HTML · CSS · JavaScript", site: "https://lucacoxta.github.io/exemplos-interativos-js/", codigo: "https://github.com/lucacoxta/exemplos-interativos-js" },
    { nome: "Fúria E-Sports Lookbook", info: { pt: "Lookbook de lançamento do uniforme da equipe de e-sports", en: "Launch lookbook for the e-sports team jersey" }, stack: "HTML · CSS · JavaScript", site: "https://lucacoxta.github.io/furia-esports-lookbook/", codigo: "https://github.com/lucacoxta/furia-esports-lookbook" }
  ];

  // Linha do tempo da seção Sobre
  const trajetoria = [
    { quando: { pt: "2025 – hoje", en: "2025 – now" }, titulo: { pt: "Assistente Administrativo", en: "Administrative Assistant" }, info: { pt: "Secretaria de Estado da Educação do Paraná · documentos, relatórios e suporte administrativo", en: "Paraná State Department of Education · documents, reports and administrative support" }, agora: true },
    { quando: { pt: "2025 – 2026", en: "2025 – 2026" }, titulo: { pt: "Diretor de Marketing", en: "Marketing Director" }, info: { pt: "Atlética Fúria XV de Março · campanhas, redes sociais e o site da atlética", en: "Fúria XV de Março student association · campaigns, social media and the association's website" } },
    { quando: { pt: "2024 – 2025", en: "2024 – 2025" }, titulo: { pt: "Formação em TIC · 960 horas", en: "ICT Training · 960 hours" }, info: { pt: "Talento Tech-PR / UEPG · web, mobile, Python e banco de dados · conceito 9,25", en: "Talento Tech-PR / UEPG · web, mobile, Python and databases · final grade 9.25" } },
    { quando: { pt: "2022 – hoje", en: "2022 – now" }, titulo: { pt: "Engenharia de Software", en: "Software Engineering" }, info: { pt: "UTFPR · Universidade Tecnológica Federal do Paraná, Cornélio Procópio", en: "UTFPR · Federal University of Technology – Paraná, Cornélio Procópio" }, agora: true },
    { quando: { pt: "2022", en: "2022" }, titulo: { pt: "Agente Recenseador", en: "Census Agent" }, info: { pt: "IBGE · Censo Demográfico · coleta de dados em campo e atendimento ao público", en: "IBGE · Brazilian Census · field data collection and public service" } }
  ];

  const formacao = [
    { quando: { pt: "2022 – em curso", en: "2022 – in progress" }, curso: { pt: "Bacharelado em Engenharia de Software", en: "Bachelor's in Software Engineering" }, inst: { pt: "Universidade Tecnológica Federal do Paraná · Cornélio Procópio", en: "Federal University of Technology – Paraná · Cornélio Procópio" }, tags: { pt: ["UTFPR", "Em curso"], en: ["UTFPR", "In progress"] } },
    { quando: { pt: "2024 – 2025", en: "2024 – 2025" }, curso: { pt: "Formação em TIC", en: "ICT Training" }, inst: { pt: "Talento Tech-PR / UEPG · web, mobile, Python, POO e banco de dados", en: "Talento Tech-PR / UEPG · web, mobile, Python, OOP and databases" }, tags: { pt: ["960 horas", "Conceito 9,25"], en: ["960 hours", "Final grade 9.25"] } }
  ];

  const certificados = [
    {
      nome: "AI for App Building", org: "Google · Coursera", data: { pt: "jul 2026", en: "Jul 2026" },
      info: { pt: "Credencial QQJQYBLIVF37", en: "Credential QQJQYBLIVF37" }, pdf: "assets/certificados/ia-google.pdf",
      paginas: ["assets/certificados/ia-google-1.jpg"]
    },
    {
      nome: { pt: "Imersão Arquitetura Web com IA", en: "Web Architecture with AI Immersion" }, org: "Alura", data: { pt: "jul 2026", en: "Jul 2026" },
      info: { pt: "Carga horária de 4 horas", en: "4-hour course" }, pdf: "assets/certificados/alura.pdf",
      paginas: ["assets/certificados/alura-1.jpg"]
    },
    {
      nome: { pt: "Formação em TIC · 960h", en: "ICT Training · 960h" }, org: "Talento Tech-PR · UEPG", data: { pt: "out 2025", en: "Oct 2025" },
      info: { pt: "Conceito final 9,25 · registro BF955-96D60-E4439", en: "Final grade 9.25 · record BF955-96D60-E4439" }, pdf: "assets/certificados/talento-tech.pdf",
      paginas: ["assets/certificados/talento-tech-1.jpg", "assets/certificados/talento-tech-2.jpg"]
    },
    {
      nome: { pt: "Scrum na Prática", en: "Scrum in Practice" }, org: "UTFPR · SECOMP", data: { pt: "dez 2024", en: "Dec 2024" },
      info: { pt: "Minicurso de 3h30", en: "3.5-hour workshop" }, pdf: "assets/certificados/scrum.pdf",
      paginas: ["assets/certificados/scrum-1.jpg"]
    }
  ];

  const stack = [
    [{ pt: "Front-end", en: "Front-end" }, { pt: ["HTML5", "CSS3", "JavaScript (ES6+)", "Design responsivo", "APIs REST"], en: ["HTML5", "CSS3", "JavaScript (ES6+)", "Responsive design", "REST APIs"] }],
    [{ pt: "Design", en: "Design" }, { pt: ["Figma", "Photoshop", "Canva", "UX/UI"], en: ["Figma", "Photoshop", "Canva", "UX/UI"] }],
    [{ pt: "Qualidade e entrega", en: "Quality and delivery" }, { pt: ["Git", "GitHub", "GitHub Actions", "CI/CD", "Testes automatizados"], en: ["Git", "GitHub", "GitHub Actions", "CI/CD", "Automated tests"] }],
    [{ pt: "Back-end e dados", en: "Back-end and data" }, { pt: ["Node.js", "Python", "SQL", "SQLite", "MySQL"], en: ["Node.js", "Python", "SQL", "SQLite", "MySQL"] }],
    [{ pt: "Mobile", en: "Mobile" }, { pt: ["Flutter", "Dart"], en: ["Flutter", "Dart"] }],
    [{ pt: "Métodos", en: "Methods" }, { pt: ["Scrum", "IA generativa"], en: ["Scrum", "Generative AI"] }],
    [{ pt: "Idiomas", en: "Languages" }, { pt: ["Português · nativo", "Inglês · intermediário (técnico)"], en: ["Portuguese · native", "English · intermediate (technical)"] }]
  ];

  // Textos da interface montados pelo JavaScript
  const UI = {
    pt: {
      como: "Como eu fiz", ideia: "A ideia", fiz: "O que fiz", detalhes: "Detalhes",
      visitar: "Visitar site", codigo: "Ver código", paginas: "páginas", pagina: "Página",
      verCert: "Ver certificado", maisSkills: "Ver todas as competências", menosSkills: "Mostrar menos",
      copiar: "Copiar e-mail", copiado: "Copiado ✓", selecione: "Selecione e copie",
      foto: "passe o mouse na foto", fotoToque: "toque na foto",
      temaClaro: "Mudar para o tema claro", temaEscuro: "Mudar para o tema escuro",
      abrirMenu: "Abrir menu", fecharMenu: "Fechar menu", idioma: "Read in English", estudo: "Estudo de caso"
    },
    en: {
      como: "How I built it", ideia: "The idea", fiz: "What I did", detalhes: "Details",
      visitar: "Visit site", codigo: "View code", paginas: "pages", pagina: "Page",
      verCert: "View certificate", maisSkills: "See all skills", menosSkills: "Show less",
      copiar: "Copy e-mail", copiado: "Copied ✓", selecione: "Select and copy",
      foto: "hover over the photo", fotoToque: "tap the photo",
      temaClaro: "Switch to light theme", temaEscuro: "Switch to dark theme",
      abrirMenu: "Open menu", fecharMenu: "Close menu", idioma: "Ler em português", estudo: "Case study"
    }
  };

  // =========================================================
  //  IDIOMA
  // =========================================================
  const $ = (sel) => document.querySelector(sel);
  const raiz = document.documentElement;
  let lang = "pt";
  try { if (localStorage.getItem("idioma") === "en") lang = "en"; } catch (e) {}
  const t = (v) => (v && typeof v === "object" && !Array.isArray(v) ? v[lang] : v);
  const ui = (k) => UI[lang][k];

  // Troca os textos fixos do HTML que têm data-en ou data-en-html
  const traduzirPagina = () => {
    document.querySelectorAll("[data-en]").forEach((el) => {
      if (el.dataset.pt === undefined) el.dataset.pt = el.textContent;
      el.textContent = lang === "en" ? el.dataset.en : el.dataset.pt;
    });
    document.querySelectorAll("[data-en-html]").forEach((el) => {
      if (el.dataset.ptHtml === undefined) el.dataset.ptHtml = el.innerHTML;
      el.innerHTML = lang === "en" ? el.dataset.enHtml : el.dataset.ptHtml;
    });
    document.querySelectorAll("[data-en-label]").forEach((el) => {
      if (el.dataset.ptLabel === undefined) el.dataset.ptLabel = el.getAttribute("aria-label");
      el.setAttribute("aria-label", lang === "en" ? el.dataset.enLabel : el.dataset.ptLabel);
    });
    document.querySelectorAll("[data-en-ph]").forEach((el) => {
      if (el.dataset.ptPh === undefined) el.dataset.ptPh = el.placeholder;
      el.placeholder = lang === "en" ? el.dataset.enPh : el.dataset.ptPh;
    });
    raiz.lang = lang === "en" ? "en" : "pt-BR";
    document.title = lang === "en" ? "Lucas Costa | Portfolio" : "Lucas Costa | Portfólio";
    const botao = $("#idioma");
    botao.textContent = lang === "en" ? "PT" : "EN";
    botao.setAttribute("aria-label", `${botao.textContent} · ${ui("idioma")}`);
    botao.title = ui("idioma");
  };

  // =========================================================
  //  RENDERIZAÇÃO
  // =========================================================
  const chips = (lista) => lista.map((x) => `<span class="chip">${x}</span>`).join("");
  const seta = `<span aria-hidden="true">↗</span>`;

  const render = () => {
    $("#cases").innerHTML = projetos.map((p, n) => {
      const nome = lang === "en" && p.nomeEn ? p.nomeEn : p.nome;
      return `
      <article class="project${n === 0 ? " project--featured" : ""} rv in">
        <a class="project__shot" href="${p.site}" target="_blank" rel="noopener">
          <span class="project__url"><i></i><i></i><i></i>${p.url}</span>
          <img src="${p.img}" alt="${nome}" loading="lazy">
        </a>
        <div class="project__body">
          <div class="project__meta">
            <span class="badge">${t(p.tipo)}</span>
            ${p.destaque ? `<span class="badge badge--accent">${t(p.destaque)}</span>` : ""}
          </div>
          <h3>${nome}</h3>
          ${p.contexto ? `<p class="project__ctx">${t(p.contexto)}</p>` : ""}
          <p class="project__lead">${t(p.resumo)}</p>
          <details class="project__more"${n === 0 ? " open" : ""}>
            <summary>${ui("como")}</summary>
            <dl>
              <div><dt>${ui("ideia")}</dt><dd>${t(p.desafio)}</dd></div>
              <div><dt>${ui("fiz")}</dt><dd>${t(p.solucao)}</dd></div>
              <div><dt>${ui("detalhes")}</dt><dd>${t(p.qualidade)}</dd></div>
            </dl>
          </details>
          <div class="chips">${chips(p.stack)}</div>
          <div class="project__links">
            <a class="btn btn--main btn--sm" href="${p.site}" target="_blank" rel="noopener">${ui("visitar")} ${seta}</a>
            <a class="btn btn--ghost btn--sm" href="${p.codigo}" target="_blank" rel="noopener">${ui("codigo")}</a>
            ${p.estudo ? `<a class="btn btn--ghost btn--sm" href="${p.estudo}">${ui("estudo")} →</a>` : ""}
          </div>
        </div>
      </article>`;
    }).join("");

    $("#outros").innerHTML = outros.map((o) => `
      <li class="more-row">
        <strong><a class="more-row__main" href="${o.site}" target="_blank" rel="noopener">${t(o.nome)}</a></strong>
        <span>${t(o.info)}</span>
        <small>${o.stack}</small>
        <span class="more-row__links">
          <a class="more-row__code" href="${o.codigo}" target="_blank" rel="noopener">${ui("codigo")}</a>
          <span class="more-row__go" aria-hidden="true">↗</span>
        </span>
      </li>`).join("");

    $("#journey").innerHTML = trajetoria.map((j) => `
      <li class="journey__item${j.agora ? " is-now" : ""}">
        <span class="journey__when">${t(j.quando)}</span>
        <div><strong>${t(j.titulo)}</strong><span>${t(j.info)}</span></div>
      </li>`).join("");

    const aberto = $("#skills").classList.contains("is-open");
    $("#skills").innerHTML = stack.map(([grupo, itens], n) => `
      <div class="skills__row${n > 2 ? " skills__row--extra" : ""}"><span class="skills__name">${t(grupo)}</span><div class="tags">${t(itens).map((x) => `<span class="tag">${x}</span>`).join("")}</div></div>`).join("");
    $("#skills-mais").innerHTML = aberto
      ? `${ui("menosSkills")} <span aria-hidden="true">−</span>`
      : `${ui("maisSkills")} <span aria-hidden="true">+</span>`;

    $("#edu").innerHTML = formacao.map((f) => `
      <article class="degree">
        <span class="degree__when">${t(f.quando)}</span>
        <h3>${t(f.curso)}</h3>
        <p>${t(f.inst)}</p>
        <div class="degree__tags">${t(f.tags).map((x) => `<span>${x}</span>`).join("")}</div>
      </article>`).join("");

    $("#certs").innerHTML = certificados.map((c, n) => `
      <li>
        <button class="cert-row" data-cert="${n}" data-thumb="${c.paginas[0]}">
          <span class="cert-row__num">${String(n + 1).padStart(2, "0")}</span>
          <img class="cert-row__thumb" src="${c.paginas[0]}" alt="" loading="lazy">
          <span class="cert-row__text">
            <strong>${t(c.nome)}</strong>
            <span>${c.org} · ${t(c.data)}</span>
            <small>${t(c.info)}${c.paginas.length > 1 ? " · " + c.paginas.length + " " + ui("paginas") : ""}</small>
          </span>
          <span class="cert-row__go" aria-hidden="true">↗</span>
        </button>
      </li>`).join("");

    $("#copiar").textContent = ui("copiar");
    $(".sticker--a span").textContent = matchMedia("(hover: hover)").matches ? ui("foto") : ui("fotoToque");
    rotuloTema();
    brilhoNosCards();
  };

  // =========================================================
  //  INTERAÇÕES
  // =========================================================

  // Tema claro e escuro
  const botaoTema = $("#tema");
  const rotuloTema = () => botaoTema.setAttribute("aria-label", raiz.dataset.theme === "dark" ? ui("temaClaro") : ui("temaEscuro"));
  botaoTema.addEventListener("click", () => {
    raiz.dataset.theme = raiz.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("tema", raiz.dataset.theme); } catch (e) {}
    rotuloTema();
  });

  // Idioma
  $("#idioma").addEventListener("click", () => {
    lang = lang === "en" ? "pt" : "en";
    try { localStorage.setItem("idioma", lang); } catch (e) {}
    traduzirPagina();
    render();
    marcarHora();
    if (chatIniciado) iniciarChat();
  });

  // Brilho que segue o mouse nos cards
  const brilhoNosCards = () => {
    document.querySelectorAll(".project").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    });
  };

  // Mostrar todas as competências
  $("#skills-mais").addEventListener("click", () => {
    const aberto = $("#skills").classList.toggle("is-open");
    $("#skills-mais").setAttribute("aria-expanded", aberto);
    $("#skills-mais").innerHTML = aberto
      ? `${ui("menosSkills")} <span aria-hidden="true">−</span>`
      : `${ui("maisSkills")} <span aria-hidden="true">+</span>`;
  });

  // Foto vira pixel art (no celular, ao tocar)
  const cartaoFoto = $(".photo-card");
  cartaoFoto.addEventListener("click", () => cartaoFoto.classList.toggle("is-pixel"));

  // Números do topo contando
  const contar = (el) => {
    const fim = parseFloat(el.dataset.count), casas = Number(el.dataset.dec || 0);
    const t0 = performance.now(), dur = 1500;
    const passo = (agora) => {
      const p = Math.min((agora - t0) / dur, 1), v = fim * (1 - Math.pow(1 - p, 3));
      el.textContent = lang === "en" ? v.toFixed(casas) : v.toFixed(casas).replace(".", ",");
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

  // Prévia do certificado que acompanha o mouse
  const previa = $("#cert-preview");
  if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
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

  // Visualizador de certificados
  const viewer = $("#viewer");
  const vImg = $("#v-img");
  const vPages = $("#v-pages");
  let atual = 0, pagina = 0;
  const mostrar = () => {
    const c = certificados[atual];
    vImg.src = c.paginas[pagina];
    vImg.alt = t(c.nome) + (c.paginas.length > 1 ? `, ${ui("pagina").toLowerCase()} ${pagina + 1}` : "");
    $("#v-title").textContent = t(c.nome);
    $("#v-info").textContent = c.org + " · " + t(c.data);
    $("#v-pdf").href = c.pdf;
    vPages.innerHTML = c.paginas.length > 1
      ? c.paginas.map((_, k) => `<button class="${k === pagina ? "on" : ""}" data-pg="${k}">${ui("pagina")} ${k + 1}</button>`).join("")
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
      copiar.textContent = ui("copiado");
    } catch (erro) {
      copiar.textContent = ui("selecione");
    }
    setTimeout(() => { copiar.textContent = ui("copiar"); }, 2200);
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
    raiz.classList.toggle("headbang", abrir); // o avatar balança a cabeça enquanto o player está aberto
    botaoMusica.setAttribute("aria-expanded", abrir);
    botaoMusica.classList.toggle("is-on", abrir);
  };
  botaoMusica.addEventListener("click", () => abrirPlayer(player.hidden));
  $("#player-fechar").addEventListener("click", () => { abrirPlayer(false); botaoMusica.focus(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !player.hidden) abrirPlayer(false); });

  // Menu no celular
  const topo = $(".top");
  const menu = $(".menu");
  const setMenu = (abertoMenu) => {
    topo.classList.toggle("open", abertoMenu);
    menu.setAttribute("aria-expanded", abertoMenu);
    menu.setAttribute("aria-label", abertoMenu ? ui("fecharMenu") : ui("abrirMenu"));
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


  // =========================================================
  //  CHAT DO CONTATO
  // =========================================================
  const EMAIL = "lucasdacostaferreira2@hotmail.com";
  const WHATS = "5543999241260";
  const CHAT = {
    pt: {
      ola: ["Oi! 👋 Eu sou o Lucas.", "Quer falar sobre uma vaga, um projeto ou só trocar uma ideia? Escolhe uma opção aqui embaixo ou escreve o que quiser."],
      opcoes: [
        { id: "vaga", txt: "Tenho uma oportunidade 💼" },
        { id: "site", txt: "Quero um site 🌐" },
        { id: "oi", txt: "Só passei pra dar um oi 👋" }
      ],
      vaga: { r: "Que demais! Me manda os detalhes por e-mail ou fala comigo no LinkedIn.", acts: [["E-mail", "mail", "Oportunidade para Lucas Costa", "Oi, Lucas! Vi seu portfólio e queria conversar sobre uma oportunidade."], ["LinkedIn", "linkedin"]] },
      site: { r: "Bora! Me conta a ideia pelo WhatsApp, que fica mais fácil de conversar.", acts: [["Abrir WhatsApp", "whats", "", "Oi, Lucas! Vi seu portfólio e queria conversar sobre um site."], ["E-mail", "mail", "Projeto de site", "Oi, Lucas! Vi seu portfólio e queria conversar sobre um site."]] },
      oi: { r: "Oi! Valeu por passar por aqui 😄 Se quiser acompanhar o que eu faço, me segue por lá:", acts: [["Instagram", "insta"], ["GitHub", "github"]] },
      escrita: "Boa! Por onde você quer mandar essa mensagem?",
      maisAlgo: "Quer falar de mais alguma coisa?",
      envWhats: "Enviar no WhatsApp", envMail: "Enviar por e-mail", assunto: "Mensagem pelo portfólio"
    },
    en: {
      ola: ["Hi! 👋 I'm Lucas.", "Want to talk about a job, a project or just chat? Pick an option below or write anything you like."],
      opcoes: [
        { id: "vaga", txt: "I have an opportunity 💼" },
        { id: "site", txt: "I need a website 🌐" },
        { id: "oi", txt: "Just saying hi 👋" }
      ],
      vaga: { r: "Awesome! Send me the details by e-mail or reach me on LinkedIn.", acts: [["E-mail", "mail", "Opportunity for Lucas Costa", "Hi Lucas! I saw your portfolio and would like to talk about an opportunity."], ["LinkedIn", "linkedin"]] },
      site: { r: "Let's do it! Tell me your idea on WhatsApp, it's easier to chat there.", acts: [["Open WhatsApp", "whats", "", "Hi Lucas! I saw your portfolio and would like to talk about a website."], ["E-mail", "mail", "Website project", "Hi Lucas! I saw your portfolio and would like to talk about a website."]] },
      oi: { r: "Hi! Thanks for stopping by 😄 If you want to follow what I do, find me here:", acts: [["Instagram", "insta"], ["GitHub", "github"]] },
      escrita: "Nice! Where do you want to send this message?",
      maisAlgo: "Anything else you'd like to talk about?",
      envWhats: "Send on WhatsApp", envMail: "Send by e-mail", assunto: "Message from your portfolio"
    }
  };
  const corpoChat = $("#chat-body");
  const rapidas = $("#chat-quick");
  const reduzir = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let filaChat = Promise.resolve(), sessao = 0;
  const esc = (x) => x.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const linkDe = ([rotulo, tipo, assunto = "", texto = ""], i) => {
    const url = {
      mail: `mailto:${EMAIL}?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(texto)}`,
      whats: `https://wa.me/${WHATS}?text=${encodeURIComponent(texto)}`,
      linkedin: "https://www.linkedin.com/in/lucasdacostaferreira/",
      insta: "https://instagram.com/coxta.luca",
      github: "https://github.com/lucacoxta"
    }[tipo];
    return `<a class="${i ? "alt" : ""}" href="${url}" target="_blank" rel="noopener">${esc(rotulo)} ↗</a>`;
  };
  const rolarChat = () => { corpoChat.scrollTop = corpoChat.scrollHeight; };
  const falar = (texto, acoes) => {
    const minha = sessao;
    filaChat = filaChat.then(() => new Promise((ok) => {
      if (minha !== sessao) return ok();
      const dig = document.createElement("div");
      dig.className = "typing"; dig.innerHTML = "<i></i><i></i><i></i>";
      dig.setAttribute("aria-hidden", "true");
      corpoChat.appendChild(dig); rolarChat();
      setTimeout(() => {
        dig.remove();
        if (minha !== sessao) return ok();
        const m = document.createElement("div");
        m.className = "msg msg--eu";
        m.innerHTML = esc(texto) + (acoes ? `<div class="msg__acts">${acoes.map(linkDe).join("")}</div>` : "");
        corpoChat.appendChild(m); rolarChat(); ok();
      }, reduzir ? 50 : Math.min(400 + texto.length * 18, 1400));
    }));
    return filaChat;
  };
  const euDisse = (texto) => {
    const m = document.createElement("div");
    m.className = "msg msg--voce"; m.textContent = texto;
    corpoChat.appendChild(m); rolarChat();
  };
  const mostrarRapidas = (ids) => {
    const c = CHAT[lang];
    rapidas.innerHTML = c.opcoes.filter((o) => !ids || ids.includes(o.id)).map((o) => `<button type="button" data-op="${o.id}">${o.txt}</button>`).join("");
  };
  const iniciarChat = () => {
    sessao++; filaChat = Promise.resolve();
    corpoChat.innerHTML = ""; rapidas.innerHTML = "";
    const c = CHAT[lang];
    c.ola.forEach((t) => falar(t));
    filaChat.then(() => mostrarRapidas());
  };
  rapidas.addEventListener("click", (e) => {
    const b = e.target.closest("[data-op]");
    if (!b) return;
    const c = CHAT[lang], op = b.dataset.op;
    rapidas.innerHTML = "";
    euDisse(b.textContent);
    falar(c[op].r, c[op].acts);
    falar(c.maisAlgo).then(() => mostrarRapidas(c.opcoes.map((o) => o.id).filter((id) => id !== op)));
  });
  $("#chat-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const campo = $("#chat-msg"), texto = campo.value.trim();
    if (!texto) { campo.focus(); return; }
    const c = CHAT[lang];
    campo.value = "";
    euDisse(texto);
    falar(c.escrita, [[c.envWhats, "whats", "", texto], [c.envMail, "mail", c.assunto, texto]]);
  });
  $("#chat-reset").addEventListener("click", iniciarChat);
  // a conversa só começa quando a pessoa chega no contato
  let chatIniciado = false;
  new IntersectionObserver((es, obs) => {
    if (es.some((x) => x.isIntersecting) && !chatIniciado) { chatIniciado = true; iniciarChat(); obs.disconnect(); }
  }, { threshold: 0.35 }).observe($(".chat"));

  // Relógio de Cornélio Procópio
  const hora = $("#hora");
  const marcarHora = () => {
    hora.textContent = new Intl.DateTimeFormat(lang === "en" ? "en-US" : "pt-BR", { hour: "2-digit", minute: "2-digit", timeZone: "America/Sao_Paulo" }).format(new Date());
  };
  marcarHora(); setInterval(marcarHora, 30000);


  // =========================================================
  //  AVATAR ANIMADO
  // =========================================================
  const semMovimento = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const FRAME = "assets/avatar-0.png", PISCA = "assets/avatar-piscando.png";
  new Image().src = PISCA; // pré-carrega o quadro de olhos fechados
  const piscar = () => {
    document.querySelectorAll(".js-avatar").forEach((im) => { im.src = PISCA; });
    setTimeout(() => document.querySelectorAll(".js-avatar").forEach((im) => { im.src = FRAME; }), 140);
  };
  if (!semMovimento) {
    const agendar = () => setTimeout(() => { piscar(); if (Math.random() < .3) setTimeout(piscar, 260); agendar(); }, 2600 + Math.random() * 3200);
    agendar();
    // aceno de boas-vindas
    const avatar = $(".avatar");
    const acenar = () => { avatar.classList.remove("is-waving"); void avatar.offsetWidth; avatar.classList.add("is-waving"); };
    setTimeout(acenar, 900);
    $(".logo").addEventListener("mouseenter", acenar);
  }

  // =========================================================
  //  BUSCA RÁPIDA (Ctrl + K)
  // =========================================================
  const cmdk = $("#cmdk"), cmdkInput = $("#cmdk-input"), cmdkList = $("#cmdk-list");
  let cmdkItens = [], cmdkSel = 0;
  const irPara = (id) => () => document.getElementById(id).scrollIntoView({ behavior: semMovimento ? "auto" : "smooth" });
  const abrirUrl = (url) => () => window.open(url, "_blank", "noopener");
  const comandos = () => {
    const pt = lang === "pt";
    const G = { secoes: pt ? "Seções" : "Sections", proj: pt ? "Projetos" : "Projects", acoes: pt ? "Ações" : "Actions", links: "Links" };
    return [
      { g: G.secoes, i: "👤", t: pt ? "Sobre mim" : "About me", run: irPara("sobre") },
      { g: G.secoes, i: "🗂", t: pt ? "Projetos" : "Projects", run: irPara("projetos") },
      { g: G.secoes, i: "🎓", t: pt ? "Formação e certificados" : "Education and certificates", run: irPara("formacao") },
      { g: G.secoes, i: "💬", t: pt ? "Contato" : "Contact", run: irPara("contato") },
      ...projetos.map((p) => ({ g: G.proj, i: "↗", t: lang === "en" && p.nomeEn ? p.nomeEn : p.nome, d: t(p.tipo), run: abrirUrl(p.site) })),
      { g: G.proj, i: "📖", t: pt ? "Estudo de caso: Campus Connect" : "Case study: Campus Connect", run: () => { location.href = "estudo-de-caso/campus-connect.html"; } },
      ...outros.map((o) => ({ g: G.proj, i: "↗", t: t(o.nome), d: o.stack, run: abrirUrl(o.site) })),
      { g: G.acoes, i: "✉", t: pt ? "Copiar meu e-mail" : "Copy my e-mail", run: () => { navigator.clipboard?.writeText(EMAIL); } },
      { g: G.acoes, i: "📄", t: pt ? "Baixar currículo (PDF)" : "Download résumé (PDF, Portuguese)", run: abrirUrl("assets/curriculo-lucas-costa.pdf") },
      { g: G.acoes, i: "◐", t: pt ? "Mudar tema claro/escuro" : "Toggle light/dark theme", run: () => botaoTema.click() },
      { g: G.acoes, i: "🌐", t: pt ? "Read in English" : "Ler em português", run: () => $("#idioma").click() },
      { g: G.acoes, i: "♪", t: pt ? "Tocar Linkin Park" : "Play Linkin Park", run: () => { irPara("inicio")(); abrirPlayer(true); } },
      { g: G.links, i: "in", t: "LinkedIn", run: abrirUrl("https://www.linkedin.com/in/lucasdacostaferreira/") },
      { g: G.links, i: "⌥", t: "GitHub", run: abrirUrl("https://github.com/lucacoxta") },
      { g: G.links, i: "☏", t: "WhatsApp", run: abrirUrl(`https://wa.me/${WHATS}`) },
      { g: G.links, i: "◎", t: "Instagram", run: abrirUrl("https://instagram.com/coxta.luca") }
    ];
  };
  const desenharCmdk = () => {
    const termo = cmdkInput.value.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
    cmdkItens = comandos().filter((c) => `${c.t} ${c.d || ""} ${c.g}`.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().includes(termo));
    cmdkSel = Math.min(cmdkSel, Math.max(cmdkItens.length - 1, 0));
    if (!cmdkItens.length) { cmdkList.innerHTML = `<li class="cmdk__empty">${lang === "pt" ? "Nada encontrado." : "Nothing found."}</li>`; return; }
    let grupo = "";
    cmdkList.innerHTML = cmdkItens.map((c, n) => {
      const cab = c.g !== grupo ? `<li class="cmdk__group" role="presentation">${(grupo = c.g)}</li>` : "";
      return `${cab}<li class="cmdk__item" role="option" id="cmd-${n}" data-n="${n}" aria-selected="${n === cmdkSel}"><i aria-hidden="true">${c.i}</i><span>${c.t}</span>${c.d ? `<small>${c.d}</small>` : ""}</li>`;
    }).join("");
    cmdkInput.setAttribute("aria-activedescendant", `cmd-${cmdkSel}`);
    document.getElementById(`cmd-${cmdkSel}`)?.scrollIntoView({ block: "nearest" });
  };
  const abrirCmdk = () => { if (cmdk.open) return; cmdkInput.value = ""; cmdkSel = 0; desenharCmdk(); cmdk.showModal(); cmdkInput.focus(); };
  const executar = (n) => { const c = cmdkItens[n]; if (!c) return; cmdk.close(); c.run(); };
  $("#abrir-cmdk").addEventListener("click", abrirCmdk);
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); cmdk.open ? cmdk.close() : abrirCmdk(); }
  });
  cmdkInput.addEventListener("input", () => { cmdkSel = 0; desenharCmdk(); });
  cmdkInput.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); cmdkSel = (cmdkSel + 1) % cmdkItens.length; desenharCmdk(); }
    if (e.key === "ArrowUp") { e.preventDefault(); cmdkSel = (cmdkSel - 1 + cmdkItens.length) % cmdkItens.length; desenharCmdk(); }
    if (e.key === "Enter") { e.preventDefault(); executar(cmdkSel); }
  });
  cmdkList.addEventListener("mousemove", (e) => { const li = e.target.closest(".cmdk__item"); if (li && +li.dataset.n !== cmdkSel) { cmdkSel = +li.dataset.n; desenharCmdk(); } });
  cmdkList.addEventListener("click", (e) => { const li = e.target.closest(".cmdk__item"); if (li) executar(+li.dataset.n); });
  cmdk.addEventListener("click", (e) => { if (e.target === cmdk) cmdk.close(); });

  // Primeira montagem
  traduzirPagina();
  render();

  // Animação de entrada
  raiz.classList.add("js");
  const revelar = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); revelar.unobserve(e.target); }
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });
  document.querySelectorAll(".rv:not(.in)").forEach((el) => revelar.observe(el));

  // Link ativo no menu
  const links = document.querySelectorAll(".nav a");
  const secoes = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => {
      if (e.isIntersecting) links.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main section[id]").forEach((s) => secoes.observe(s));
}
