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
      codigo: "https://github.com/lucacoxta/campus-connect"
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
    { nome: "Fúria E-Sports Lookbook", info: { pt: "Lookbook de lançamento do uniforme da equipe de e-sports", en: "Launch lookbook for the e-sports team jersey" }, stack: "HTML · CSS · JavaScript", site: "https://lucacoxta.github.io/furia-esports-lookbook/", codigo: "https://github.com/lucacoxta/furia-esports-lookbook" },
    { nome: { pt: "App Planetas", en: "Planets App" }, info: { pt: "App com cadastro, edição e exclusão de dados", en: "An app to create, edit and delete records" }, stack: "Flutter · SQLite", codigo: "https://github.com/lucacoxta/app-planetas" }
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
      abrirMenu: "Abrir menu", fecharMenu: "Fechar menu", idioma: "Read in English"
    },
    en: {
      como: "How I built it", ideia: "The idea", fiz: "What I did", detalhes: "Details",
      visitar: "Visit site", codigo: "View code", paginas: "pages", pagina: "Page",
      verCert: "View certificate", maisSkills: "See all skills", menosSkills: "Show less",
      copiar: "Copy e-mail", copiado: "Copied ✓", selecione: "Select and copy",
      foto: "hover over the photo", fotoToque: "tap the photo",
      temaClaro: "Switch to light theme", temaEscuro: "Switch to dark theme",
      abrirMenu: "Open menu", fecharMenu: "Close menu", idioma: "Ler em português"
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
          </div>
        </div>
      </article>`;
    }).join("");

    $("#outros").innerHTML = outros.map((o) => `
      <li class="more-row">
        <strong>${o.site ? `<a href="${o.site}" target="_blank" rel="noopener">${t(o.nome)}</a>` : t(o.nome)}</strong>
        <span>${t(o.info)}</span>
        <small>${o.stack}</small>
        <span class="more-row__links">
          ${o.site ? `<a href="${o.site}" target="_blank" rel="noopener">${ui("visitar")} ↗</a>` : ""}
          <a href="${o.codigo}" target="_blank" rel="noopener">${ui("codigo")}</a>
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
