{
  // =========================================================
  //  DADOS DO PORTFÓLIO — edite aqui para atualizar o site
  //  Cada texto tem a versão em português (pt) e em inglês (en).
  // =========================================================
  const projetos = [
    {
      nome: "Tributo ao Linkin Park",
      texto: {
        pt: "Site de fã sobre a trajetória da banda, de <b>1996 ao From Zero</b>, com uma homenagem a Chester Bennington. Tem <b>player de vídeos</b>, <b>quiz com pontuação</b>, carrossel de letras e <b>atalhos de teclado</b>, tudo responsivo e com suporte a movimento reduzido.",
        en: "A fan site about the band's story, from <b>1996 to From Zero</b>, with a tribute to Chester Bennington. It has a <b>video player</b>, a <b>scored quiz</b>, a lyrics carousel and <b>keyboard shortcuts</b>, all responsive and with reduced motion support."
      },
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
      nome: "PixelMe",
      texto: {
        pt: "Gerador de <b>avatar em pixel art</b>: a pessoa envia uma foto e recebe a versão em estilo de jogo. Recorte com zoom, <b>paletas de jogos</b> ou cores tiradas da foto com <b>k-means</b>, remoção de fundo e pontilhado, com <b>processamento 100% no navegador</b>.",
        en: "A <b>pixel art avatar</b> generator: upload a photo and get a video game style version. Zoom cropping, <b>game palettes</b> or colors taken from the photo with <b>k-means</b>, background removal and dithering, with <b>100% in-browser processing</b>."
      },
      tipo: { pt: "Ferramenta web", en: "Web tool" },
      img: "assets/projetos/pixelme.jpg",
      url: "lucacoxta.github.io/pixelme",
      resumo: {
        pt: "Gerador de avatar em pixel art: a pessoa envia uma foto e recebe a versão em estilo de jogo, pronta para baixar.",
        en: "A pixel art avatar generator: upload a photo and get a video game style version, ready to download."
      },
      desafio: {
        pt: "Transformar o processo que criou o meu próprio avatar em pixel numa ferramenta que qualquer pessoa usa, sem enviar a foto para servidor nenhum.",
        en: "Turning the process that created my own pixel avatar into a tool anyone can use, without sending the photo to any server."
      },
      solucao: {
        pt: "Recorte com arrastar e zoom, 6 resoluções, paletas de jogos (PICO-8, Game Boy) ou cores tiradas da foto com k-means, remoção de fundo, contorno e pontilhado.",
        en: "Drag-and-zoom cropping, 6 resolutions, game palettes (PICO-8, Game Boy) or colors taken from the photo with k-means, background removal, outline and dithering."
      },
      qualidade: {
        pt: "Processamento de imagem 100% no navegador com Canvas, comparação com a foto original, download em até 1024 px e funciona no celular.",
        en: "Image processing 100% in the browser with Canvas, comparison with the original photo, download up to 1024 px and works on phones."
      },
      stack: ["JavaScript", "Canvas API", "HTML", "CSS"],
      site: "https://lucacoxta.github.io/pixelme/",
      codigo: "https://github.com/lucacoxta/pixelme"
    },
    {
      nome: "Campus Connect",
      texto: {
        pt: "Plataforma para <b>eventos acadêmicos</b> do campus, com busca, filtros e <b>reserva de vagas</b> que nunca passa do limite. Tem <b>11 testes automatizados</b> e <b>pipeline CI/CD</b> no GitHub Actions: o deploy só acontece se o build e os testes passarem.",
        en: "A platform for <b>campus events</b>, with search, filters and <b>seat booking</b> that never goes over the limit. It has <b>11 automated tests</b> and a <b>CI/CD pipeline</b> on GitHub Actions: it only deploys if the build and tests pass."
      },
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
      texto: {
        pt: "Site oficial da atlética da UTFPR-CP, com <b>7 páginas</b> na identidade preta e amarela da Fúria: modalidades com <b>contato direto no WhatsApp</b>, diretoria e formulário sem servidor. Imagens otimizadas de <b>40 MB para 1,4 MB</b>.",
        en: "Official website of UTFPR-CP's student sports association, with <b>7 pages</b> in Fúria's black and yellow identity: sports with <b>direct WhatsApp contact</b>, the board and a serverless form. Images optimized from <b>40 MB to 1.4 MB</b>."
      },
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
      texto: {
        pt: "Loja de sneakers com <b>catálogo gerado em JavaScript</b>, filtro, ordenação, página de produto e <b>carrinho salvo no localStorage</b>, sem backend e sem framework. GIFs de <b>77 MB viraram vídeos de 3 MB</b>.",
        en: "A sneaker store with a <b>catalog generated in JavaScript</b>, filters, sorting, product pages and a <b>cart saved in localStorage</b>, with no backend and no framework. <b>77 MB of GIFs became 3 MB of video</b>."
      },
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

  // Ícones das tecnologias (Simple Icons)
  const ICONES = {
    "HTML": "M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z",
    "CSS": "M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm17.09 4.413L5.41 4.41l.213 2.622 10.125.002-.255 2.716h-6.64l.24 2.573h6.182l-.366 3.523-2.91.804-2.956-.81-.188-2.11h-2.61l.29 3.855L12 19.288l5.373-1.53L18.59 4.414z",
    "JavaScript": "M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z",
    "Node.js": "M11.998,24c-0.321,0-0.641-0.084-0.922-0.247l-2.936-1.737c-0.438-0.245-0.224-0.332-0.08-0.383 c0.585-0.203,0.703-0.25,1.328-0.604c0.065-0.037,0.151-0.023,0.218,0.017l2.256,1.339c0.082,0.045,0.197,0.045,0.272,0l8.795-5.076 c0.082-0.047,0.134-0.141,0.134-0.238V6.921c0-0.099-0.053-0.192-0.137-0.242l-8.791-5.072c-0.081-0.047-0.189-0.047-0.271,0 L3.075,6.68C2.99,6.729,2.936,6.825,2.936,6.921v10.15c0,0.097,0.054,0.189,0.139,0.235l2.409,1.392 c1.307,0.654,2.108-0.116,2.108-0.89V7.787c0-0.142,0.114-0.253,0.256-0.253h1.115c0.139,0,0.255,0.112,0.255,0.253v10.021 c0,1.745-0.95,2.745-2.604,2.745c-0.508,0-0.909,0-2.026-0.551L2.28,18.675c-0.57-0.329-0.922-0.945-0.922-1.604V6.921 c0-0.659,0.353-1.275,0.922-1.603l8.795-5.082c0.557-0.315,1.296-0.315,1.848,0l8.794,5.082c0.57,0.329,0.924,0.944,0.924,1.603 v10.15c0,0.659-0.354,1.273-0.924,1.604l-8.794,5.078C12.643,23.916,12.324,24,11.998,24z M19.099,13.993 c0-1.9-1.284-2.406-3.987-2.763c-2.731-0.361-3.009-0.548-3.009-1.187c0-0.528,0.235-1.233,2.258-1.233 c1.807,0,2.473,0.389,2.747,1.607c0.024,0.115,0.129,0.199,0.247,0.199h1.141c0.071,0,0.138-0.031,0.186-0.081 c0.048-0.054,0.074-0.123,0.067-0.196c-0.177-2.098-1.571-3.076-4.388-3.076c-2.508,0-4.004,1.058-4.004,2.833 c0,1.925,1.488,2.457,3.895,2.695c2.88,0.282,3.103,0.703,3.103,1.269c0,0.983-0.789,1.402-2.642,1.402 c-2.327,0-2.839-0.584-3.011-1.742c-0.02-0.124-0.126-0.215-0.253-0.215h-1.137c-0.141,0-0.254,0.112-0.254,0.253 c0,1.482,0.806,3.248,4.655,3.248C17.501,17.007,19.099,15.91,19.099,13.993z",
    "GitHub Actions": "M10.984 13.836a.5.5 0 0 1-.353-.146l-.745-.743a.5.5 0 1 1 .706-.708l.392.391 1.181-1.18a.5.5 0 0 1 .708.707l-1.535 1.533a.504.504 0 0 1-.354.146zm9.353-.147l1.534-1.532a.5.5 0 0 0-.707-.707l-1.181 1.18-.392-.391a.5.5 0 1 0-.706.708l.746.743a.497.497 0 0 0 .706-.001zM4.527 7.452l2.557-1.585A1 1 0 0 0 7.09 4.17L4.533 2.56A1 1 0 0 0 3 3.406v3.196a1.001 1.001 0 0 0 1.527.85zm2.03-2.436L4 6.602V3.406l2.557 1.61zM24 12.5c0 1.93-1.57 3.5-3.5 3.5a3.503 3.503 0 0 1-3.46-3h-2.08a3.503 3.503 0 0 1-3.46 3 3.502 3.502 0 0 1-3.46-3h-.558c-.972 0-1.85-.399-2.482-1.042V17c0 1.654 1.346 3 3 3h.04c.244-1.693 1.7-3 3.46-3 1.93 0 3.5 1.57 3.5 3.5S13.43 24 11.5 24a3.502 3.502 0 0 1-3.46-3H8c-2.206 0-4-1.794-4-4V9.899A5.008 5.008 0 0 1 0 5c0-2.757 2.243-5 5-5s5 2.243 5 5a5.005 5.005 0 0 1-4.952 4.998A2.482 2.482 0 0 0 7.482 12h.558c.244-1.693 1.7-3 3.46-3a3.502 3.502 0 0 1 3.46 3h2.08a3.503 3.503 0 0 1 3.46-3c1.93 0 3.5 1.57 3.5 3.5zm-15 8c0 1.378 1.122 2.5 2.5 2.5s2.5-1.122 2.5-2.5-1.122-2.5-2.5-2.5S9 19.122 9 20.5zM5 9c2.206 0 4-1.794 4-4S7.206 1 5 1 1 2.794 1 5s1.794 4 4 4zm9 3.5c0-1.378-1.122-2.5-2.5-2.5S9 11.122 9 12.5s1.122 2.5 2.5 2.5 2.5-1.122 2.5-2.5zm9 0c0-1.378-1.122-2.5-2.5-2.5S18 11.122 18 12.5s1.122 2.5 2.5 2.5 2.5-1.122 2.5-2.5zm-13 8a.5.5 0 1 0 1 0 .5.5 0 0 0-1 0zm2 0a.5.5 0 1 0 1 0 .5.5 0 0 0-1 0zm12 0c0 1.93-1.57 3.5-3.5 3.5a3.503 3.503 0 0 1-3.46-3.002c-.007.001-.013.005-.021.005l-.506.017h-.017a.5.5 0 0 1-.016-.999l.506-.017c.018-.002.035.006.052.007A3.503 3.503 0 0 1 20.5 17c1.93 0 3.5 1.57 3.5 3.5zm-1 0c0-1.378-1.122-2.5-2.5-2.5S18 19.122 18 20.5s1.122 2.5 2.5 2.5 2.5-1.122 2.5-2.5z",
    "YouTube API": "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
  };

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
    { quando: { pt: "2022 – em curso", en: "2022 – in progress" }, curso: { pt: "Bacharelado em Engenharia de Software", en: "Bachelor's in Software Engineering" }, inst: { pt: "Universidade Tecnológica Federal do Paraná · Cornélio Procópio", en: "Federal University of Technology – Paraná · Cornélio Procópio" }, tags: { pt: ["Cornélio Procópio", "Em curso"], en: ["Cornélio Procópio", "In progress"] }, logo: "assets/logo-utfpr.png", sigla: "UTFPR" },
    { quando: { pt: "2024 – 2025", en: "2024 – 2025" }, curso: { pt: "Formação em TIC", en: "ICT Training" }, inst: { pt: "Talento Tech-PR / UEPG · web, mobile, Python, POO e banco de dados", en: "Talento Tech-PR / UEPG · web, mobile, Python, OOP and databases" }, tags: { pt: ["960 horas", "Conceito 9,25"], en: ["960 hours", "Final grade 9.25"] }, logo: "assets/logo-talento-tech.png", sigla: "Talento Tech-PR" }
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
      nome: { pt: "Questão Climática: Desafios e os Resíduos Eletrônicos", en: "Climate Issues: Challenges and E-Waste" }, org: "UTFPR · Extensão", data: { pt: "jul 2026", en: "Jul 2026" },
      info: { pt: "Palestra de 2 horas · Semana do Meio Ambiente", en: "2-hour talk · Environment Week" }, pdf: "assets/certificados/questao-climatica.pdf",
      paginas: ["assets/certificados/questao-climatica-1.jpg"]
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
    const tech = (x) => ICONES[x]
      ? `<li title="${x}"><svg viewBox="0 0 24 24" role="img" aria-label="${x}"><path d="${ICONES[x]}"/></svg></li>`
      : `<li class="proj__tag">${x}</li>`;
    $("#cases").innerHTML = projetos.map((p) => {
      const nome = lang === "en" && p.nomeEn ? p.nomeEn : p.nome;
      return `
      <article class="proj rv in">
        <a class="proj__shot" href="${p.site}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">
          <img src="${p.img}" alt="" loading="lazy">
        </a>
        <div class="proj__body">
          <p class="proj__type">${t(p.tipo)}${p.destaque ? ` <span>· ${t(p.destaque)}</span>` : ""}</p>
          <h3><a href="${p.site}" target="_blank" rel="noopener">${nome}</a></h3>
          ${p.contexto ? `<p class="proj__ctx">${t(p.contexto)}</p>` : ""}
          <p class="proj__text">${t(p.texto)}</p>
          <div class="proj__foot">
            <ul class="proj__tech" aria-label="Stack">${p.stack.map(tech).join("")}</ul>
            <a class="proj__code" href="${p.codigo}" target="_blank" rel="noopener">${ui("codigo")}</a>
          </div>
        </div>
        <a class="proj__go" href="${p.site}" target="_blank" rel="noopener" aria-label="${ui("visitar")}: ${nome}">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
        </a>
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
        <div class="degree__logo"><img src="${f.logo}" alt="${f.sigla}" loading="lazy"></div>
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

    $("#copiar-txt").textContent = ui("copiar");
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
    const rotulo = $("#copiar-txt");
    try {
      await navigator.clipboard.writeText(EMAIL);
      rotulo.textContent = ui("copiado");
    } catch (erro) {
      window.location.href = `mailto:${EMAIL}`;
    }
    setTimeout(() => { rotulo.textContent = ui("copiar"); }, 2200);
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
