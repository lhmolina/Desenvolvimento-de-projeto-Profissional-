// ============================================================
// PORTFÓLIO MOLINA — script.js
//
// Coloque este arquivo na MESMA pasta do portfolio-molina.html
// Regra de organização: terminou um bloco,
// pula uma linha em branco e começa o próximo.
//
// Não tem nenhum efeito de vidro quebrando aqui.
// A animação de entrada é só CSS — veja .animacao no style.css.
// ============================================================


// ------------------------------------------------------------
// 1. SEÇÕES APARECEM AO ROLAR A PÁGINA
// ------------------------------------------------------------

const observadorSecoes = new IntersectionObserver(function (entradas) {

    entradas.forEach(function (entrada) {

        if (entrada.isIntersecting) {

            entrada.target.classList.add("visivel");

            observadorSecoes.unobserve(entrada.target);

        }

    });

}, { threshold: 0.12 });

const secoesRevelar = document.querySelectorAll(".revelar");

secoesRevelar.forEach(function (secao) {

    observadorSecoes.observe(secao);

});


// ------------------------------------------------------------
// 2. BARRAS DAS FERRAMENTAS
// Enchem e contam a porcentagem ao rolar até elas.
// ------------------------------------------------------------

const observadorBarras = new IntersectionObserver(function (entradas) {

    entradas.forEach(function (entrada) {

        if (!entrada.isIntersecting) {

            return;

        }

        const item = entrada.target;

        const nivel = Number(item.dataset.nivel || 0);

        const preenchimento = item.querySelector(".preenchimento");

        const numero = item.querySelector("strong");

        preenchimento.style.width = nivel + "%";

        let atual = 0;

        const passo = setInterval(function () {

            atual = atual + 2;

            if (atual >= nivel) {

                atual = nivel;

                clearInterval(passo);

            }

            numero.textContent = atual + "%";

        }, 24);

        observadorBarras.unobserve(item);

    });

}, { threshold: 0.4 });

const listaHabilidades = document.querySelectorAll(".habilidade");

listaHabilidades.forEach(function (item) {

    observadorBarras.observe(item);

});


// ------------------------------------------------------------
// 3. TEMA CLARO / ESCURO
// ------------------------------------------------------------

const botaoTema = document.getElementById("botao-tema");

botaoTema.addEventListener("click", function () {

    document.body.classList.toggle("claro");

});


// ------------------------------------------------------------
// 4. MENU NO CELULAR
// ------------------------------------------------------------

const botaoMenu = document.getElementById("botao-menu");

const menu = document.getElementById("menu");

botaoMenu.addEventListener("click", function () {

    menu.classList.toggle("aberto");

});

const linksDoMenu = document.querySelectorAll(".menu a");

linksDoMenu.forEach(function (link) {

    link.addEventListener("click", function () {

        menu.classList.remove("aberto");

    });

});


// ------------------------------------------------------------
// 5. FILTROS DOS PROJETOS
// ------------------------------------------------------------

const botoesFiltro = document.querySelectorAll(".filtros button");

botoesFiltro.forEach(function (botao) {

    botao.addEventListener("click", function () {

        botoesFiltro.forEach(function (outroBotao) {

            outroBotao.classList.remove("ativo");

        });

        botao.classList.add("ativo");

        const filtro = botao.dataset.filtro;

        const projetos = document.querySelectorAll(".projeto");

        projetos.forEach(function (projeto) {

            const mostrar = filtro === "todos" || projeto.dataset.tipo === filtro;

            projeto.style.display = mostrar ? "" : "none";

        });

    });

});


// ------------------------------------------------------------
// 6. CRACHÁ ANIMADO
// Vira ao clicar, ou com Enter / Espaço no teclado.
// ------------------------------------------------------------

const cracha = document.getElementById("cracha");

cracha.addEventListener("click", function () {

    cracha.classList.toggle("virado");

});

cracha.addEventListener("keydown", function (evento) {

    if (evento.key === "Enter" || evento.key === " ") {

        evento.preventDefault();

        cracha.classList.toggle("virado");

    }

});


// ------------------------------------------------------------
// 7. COPIAR E-MAIL
// ------------------------------------------------------------

const botaoCopiarEmail = document.getElementById("copiar-email");

botaoCopiarEmail.addEventListener("click", async function () {

    try {

        await navigator.clipboard.writeText("lh209craft@gmail.com");

        botaoCopiarEmail.textContent = "E-mail copiado ✓";

    } catch (erro) {

        botaoCopiarEmail.textContent = "lh209craft@gmail.com";

    }

    setTimeout(function () {

        botaoCopiarEmail.textContent = "Copiar e-mail";

    }, 2000);

});


// ------------------------------------------------------------
// 8. DESTACAR NO MENU A SEÇÃO QUE ESTÁ NA TELA
// ------------------------------------------------------------

const observadorMenu = new IntersectionObserver(function (entradas) {

    entradas.forEach(function (entrada) {

        if (!entrada.isIntersecting) {

            return;

        }

        linksDoMenu.forEach(function (link) {

            const ehAtual = link.getAttribute("href") === "#" + entrada.target.id;

            link.classList.toggle("ativo", ehAtual);

        });

    });

}, { rootMargin: "-40% 0px -50% 0px" });

const idsDasSecoes = ["apresentacao", "sobre", "carreira", "projetos", "contatos"];

idsDasSecoes.forEach(function (id) {

    const secao = document.getElementById(id);

    if (secao) {

        observadorMenu.observe(secao);

    }

});


// ------------------------------------------------------------
// 9. AVISO NOS LINKS AINDA NÃO TROCADOS
// Se o link ainda for um placeholder, avisa em vez de quebrar.
// Apague este bloco depois que trocar todos os links reais.
// ------------------------------------------------------------

const linksPlaceholder = document.querySelectorAll('a[href^="LINK DO"]');

linksPlaceholder.forEach(function (link) {

    link.addEventListener("click", function (evento) {

        evento.preventDefault();

        alert("Este link ainda é um espaço reservado. Troque o texto dentro do href pelo seu link no VS Code.");

    });

});

// Tradução completa da página: PT, ES e EN
const traducoes = {
  pt: {
    navApresentacao: "Apresentação",
    navSobre: "Sobre mim",
    navCarreira: "Minha carreira",
    navProjetos: "Projetos",
    navContatos: "Contatos",
    rotuloPortfolio: "Portfólio Profissional",
    titulo: "Transformando ideias em evolução.",
    subtitulo: "Tecnologia, vendas e e-commerce. Construindo minha trajetória profissional através do aprendizado e da prática.",
    botaoProjetos: "Conhecer projetos",
    botaoContato: "Falar comigo",
    estatisticasAnos: "anos",
    estatisticasExperiencias: "experiências",
    estatisticasProjetos: "projetos e estudos",
    estatisticasFerramentas: "ferramentas",
    sobreRotulo: "Um pouco sobre mim",
    sobreTitulo: "Sobre mim",
    sobre1Rotulo: "Minha trajetória",
    sobre1Titulo: "Tudo começa com a vontade de evoluir.",
    sobre1Texto: "Prazer, sou Lucas Molina, tenho 20 anos e trabalho na área de e-commerce em São Paulo. Busco evoluir nas áreas de logística e vendas, enquanto desenvolvo novos conhecimentos e experiências.",
    sobre2Rotulo: "Minha evolução",
    sobre2Titulo: "Sempre existe algo novo para construir.",
    sobre2Texto: "Estudo desenvolvimento de software no Instituto PROA, com foco em HTML, CSS e JavaScript. Gosto de testar ideias, criar projetos e explorar como a tecnologia pode transformar possibilidades em soluções.",
    sobre3Rotulo: "Meu objetivo",
    sobre3Titulo: "Crescer em logística e tecnologia.",
    sobre3Texto: "Quero unir a experiência prática de e-commerce e atendimento com o desenvolvimento front-end, construindo soluções úteis para operações e vendas.",
    sobre4Rotulo: "Como trabalho",
    sobre4Titulo: "Aprendendo, testando e entregando.",
    sobre4Texto: "Estudo, coloco em prática em projetos, reviso o que pode melhorar e sigo evoluindo — com organização e dedicação.",
    ferramentasRotulo: "Meu ambiente de aprendizado",
    ferramentasTitulo: "Ferramentas que uso",
    ferramentasDescricao: "Tecnologias e ferramentas que fazem parte da minha jornada de aprendizado.",
    obsAgentes: "Agentes de IA: ainda estou aprendendo a desenvolver com agentes de IA, como o Muse.",
    areasRotulo: "Onde atuo",
    areasTitulo: "Áreas de atuação",
    area1Titulo: "Logística e expedição",
    area1Texto: "Separação, organização e preparação de produtos no e-commerce.",
    area2Titulo: "E-commerce",
    area2Texto: "Operações de loja on-line, do pedido à entrega.",
    area3Titulo: "Atendimento e vendas",
    area3Texto: "Comunicação com o cliente e atividades de vendas.",
    area4Titulo: "Front-end",
    area4Texto: "HTML, CSS e JavaScript, com foco em páginas claras e funcionais.",
    carreiraRotulo: "Experiências e aprendizado",
    carreiraTitulo: "Minha carreira",
    carreira1Cargo: "Auxiliar de e-commerce",
    carreira1Empresa: "Dourado Importações e Exportação",
    carreira1Descricao: "Atuação nas operações de e-commerce, separação, organização e preparação de produtos.",
    carreira2Cargo: "Consultor de vendas",
    carreira2Empresa: "Almariva",
    carreira2Descricao: "Experiência com atendimento, comunicação e atividades relacionadas a vendas.",
    carreira3Cargo: "Pizzaiolo",
    carreira3Empresa: "Oba Pizza Express",
    carreira3Descricao: "Atuação operacional, organização e trabalho em equipe.",
    carreira4Cargo: "Desenvolvimento de Software",
    carreira4Empresa: "Instituto PROA",
    carreira4Descricao: "Formação em desenvolvimento Front-End, com aprendizado em HTML, CSS e JavaScript, além de experiências que ampliam minha visão sobre o mercado de trabalho.",
    carreira5Cargo: "Logística",
    carreira5Empresa: "UNIP",
    carreira5Descricao: "Inscrição no curso de Logística, Vestibular 2027.",
    projetosRotulo: "Criatividade e desenvolvimento",
    projetosTitulo: "Projetos",
    filtroTodos: "Todos",
    filtroEstudo: "Projetos de estudo",
    filtroFigma: "Figma",
    projeto1Titulo: "Bolsa Jovem",
    projeto1Descricao: "Organizador financeiro desenvolvido para auxiliar jovens na organização de suas finanças.",
    projeto2Titulo: "Meu primeiro portfólio",
    projeto2Descricao: "Projeto desenvolvido durante minha jornada de aprendizado em desenvolvimento web.",
    projeto3Titulo: "Burger Experience",
    projeto3Descricao: "Protótipo visual desenvolvido no Figma, explorando efeitos e animações que simulam a construção de um hambúrguer.",
    projeto4Titulo: "Painel de Expedição",
    projeto4Descricao: "Lista de pedidos com status Separando, Embalado e Despachado, com busca e filtros.",
    projeto5Titulo: "Calculadora de Frete e Prazo",
    projeto5Descricao: "Escolhe a região e o peso e mostra valor e prazo simulados.",
    projeto6Titulo: "Controle de Estoque",
    projeto6Descricao: "Entrada e saída de produtos, saldo atual e alerta quando o estoque fica baixo.",
    contatosRotulo: "Vamos conversar?",
    contatosTitulo: "Contatos",
    contatosDescricao: "Estou disponível para conexões, oportunidades e novas experiências.",
    copiarEmail: "Copiar e-mail",
    crachaCargo: "E-commerce • Logística • Front-End",
    crachaCidade: "São Paulo — Brasil",
    crachaDisponivel: "Disponível para oportunidades",
    crachaVirar: "Toque para virar",
    crachaVersoTitulo: "Meu portfólio",
    crachaVersoTexto: "Escaneie o QR Code para ver meus dados, formação e projetos.",
    rodape: "© 2026 Molina. Desenvolvido com dedicação."
  },
  es: {
    navApresentacao: "Presentación",
    navSobre: "Sobre mí",
    navCarreira: "Mi carrera",
    navProjetos: "Proyectos",
    navContatos: "Contacto",
    rotuloPortfolio: "Portafolio Profesional",
    titulo: "Transformando ideas en evolución.",
    subtitulo: "Tecnología, ventas y comercio electrónico. Construyendo mi trayectoria profesional a través del aprendizaje y la práctica.",
    botaoProjetos: "Conocer proyectos",
    botaoContato: "Hablar conmigo",
    estatisticasAnos: "años",
    estatisticasExperiencias: "experiencias",
    estatisticasProjetos: "proyectos y estudios",
    estatisticasFerramentas: "herramientas",
    sobreRotulo: "Un poco sobre mí",
    sobreTitulo: "Sobre mí",
    sobre1Rotulo: "Mi trayectoria",
    sobre1Titulo: "Todo comienza con las ganas de evolucionar.",
    sobre1Texto: "Hola, soy Lucas Molina, tengo 20 años y trabajo en el área de comercio electrónico en São Paulo. Busco evolucionar en las áreas de logística y ventas, mientras desarrollo nuevos conocimientos y experiencias.",
    sobre2Rotulo: "Mi evolución",
    sobre2Titulo: "Siempre hay algo nuevo para construir.",
    sobre2Texto: "Estudio desarrollo de software en el Instituto PROA, con enfoque en HTML, CSS y JavaScript. Me gusta probar ideas, crear proyectos y explorar cómo la tecnología puede transformar posibilidades en soluciones.",
    sobre3Rotulo: "Mi objetivo",
    sobre3Titulo: "Crecer en logística y tecnología.",
    sobre3Texto: "Quiero unir la experiencia práctica de comercio electrónico y atención al cliente con el desarrollo front-end, construyendo soluciones útiles para operaciones y ventas.",
    sobre4Rotulo: "Cómo trabajo",
    sobre4Titulo: "Aprendiendo, probando y entregando.",
    sobre4Texto: "Estudio, lo pongo en práctica en proyectos, reviso lo que se puede mejorar y sigo evolucionando, con organización y dedicación.",
    ferramentasRotulo: "Mi entorno de aprendizaje",
    ferramentasTitulo: "Herramientas que uso",
    ferramentasDescricao: "Tecnologías y herramientas que forman parte de mi camino de aprendizaje.",
    obsAgentes: "Agentes de IA: todavía estoy aprendiendo a desarrollar con agentes de IA, como Muse.",
    areasRotulo: "Dónde actúo",
    areasTitulo: "Áreas de actuación",
    area1Titulo: "Logística y expedición",
    area1Texto: "Separación, organización y preparación de productos en comercio electrónico.",
    area2Titulo: "Comercio electrónico",
    area2Texto: "Operaciones de tienda en línea, del pedido a la entrega.",
    area3Titulo: "Atención y ventas",
    area3Texto: "Comunicación con el cliente y actividades de ventas.",
    area4Titulo: "Front-end",
    area4Texto: "HTML, CSS y JavaScript, con enfoque en páginas claras y funcionales.",
    carreiraRotulo: "Experiencias y aprendizaje",
    carreiraTitulo: "Mi carrera",
    carreira1Cargo: "Auxiliar de comercio electrónico",
    carreira1Empresa: "Dourado Importações e Exportação",
    carreira1Descricao: "Actuación en operaciones de comercio electrónico, separación, organización y preparación de productos.",
    carreira2Cargo: "Consultor de ventas",
    carreira2Empresa: "Almariva",
    carreira2Descricao: "Experiencia en atención, comunicación y actividades relacionadas con ventas.",
    carreira3Cargo: "Pizzero",
    carreira3Empresa: "Oba Pizza Express",
    carreira3Descricao: "Actuación operativa, organización y trabajo en equipo.",
    carreira4Cargo: "Desarrollo de Software",
    carreira4Empresa: "Instituto PROA",
    carreira4Descricao: "Formación en desarrollo Front-End, con aprendizaje en HTML, CSS y JavaScript, además de experiencias que amplían mi visión sobre el mercado laboral.",
    carreira5Cargo: "Logística",
    carreira5Empresa: "UNIP",
    carreira5Descricao: "Inscripción en el curso de Logística, Vestibular 2027.",
    projetosRotulo: "Creatividad y desarrollo",
    projetosTitulo: "Proyectos",
    filtroTodos: "Todos",
    filtroEstudo: "Proyectos de estudio",
    filtroFigma: "Figma",
    projeto1Titulo: "Bolsa Jovem",
    projeto1Descricao: "Organizador financiero desarrollado para ayudar a los jóvenes a organizar sus finanzas.",
    projeto2Titulo: "Mi primer portafolio",
    projeto2Descricao: "Proyecto desarrollado durante mi camino de aprendizaje en desarrollo web.",
    projeto3Titulo: "Burger Experience",
    projeto3Descricao: "Prototipo visual desarrollado en Figma, explorando efectos y animaciones que simulan la construcción de una hamburguesa.",
    projeto4Titulo: "Panel de Expedición",
    projeto4Descricao: "Lista de pedidos con estado Separando, Empaquetado y Despachado, con búsqueda y filtros.",
    projeto5Titulo: "Calculadora de Envío y Plazo",
    projeto5Descricao: "Elige la región y el peso y muestra el valor y el plazo simulados.",
    projeto6Titulo: "Control de Stock",
    projeto6Descricao: "Entrada y salida de productos, saldo actual y alerta cuando el stock queda bajo.",
    contatosRotulo: "¿Hablamos?",
    contatosTitulo: "Contacto",
    contatosDescricao: "Estoy disponible para conexiones, oportunidades y nuevas experiencias.",
    copiarEmail: "Copiar correo",
    crachaCargo: "Comercio electrónico • Logística • Front-End",
    crachaCidade: "São Paulo — Brasil",
    crachaDisponivel: "Disponible para oportunidades",
    crachaVirar: "Toca para girar",
    crachaVersoTitulo: "Mi portafolio",
    crachaVersoTexto: "Escanea el código QR para ver mis datos, formación y proyectos.",
    rodape: "© 2026 Molina. Desarrollado con dedicación."
  },
  en: {
    navApresentacao: "Introduction",
    navSobre: "About me",
    navCarreira: "My career",
    navProjetos: "Projects",
    navContatos: "Contact",
    rotuloPortfolio: "Professional Portfolio",
    titulo: "Turning ideas into evolution.",
    subtitulo: "Technology, sales and e-commerce. Building my professional journey through learning and practice.",
    botaoProjetos: "See projects",
    botaoContato: "Talk to me",
    estatisticasAnos: "years old",
    estatisticasExperiencias: "experiences",
    estatisticasProjetos: "projects and studies",
    estatisticasFerramentas: "tools",
    sobreRotulo: "A little about me",
    sobreTitulo: "About me",
    sobre1Rotulo: "My journey",
    sobre1Titulo: "It all starts with the will to evolve.",
    sobre1Texto: "Hi, I'm Lucas Molina, I'm 20 years old and I work in e-commerce in São Paulo. I want to grow in logistics and sales, while developing new knowledge and experience.",
    sobre2Rotulo: "My evolution",
    sobre2Titulo: "There is always something new to build.",
    sobre2Texto: "I study software development at Instituto PROA, focused on HTML, CSS and JavaScript. I like testing ideas, creating projects and exploring how technology can turn possibilities into solutions.",
    sobre3Rotulo: "My goal",
    sobre3Titulo: "Growing in logistics and technology.",
    sobre3Texto: "I want to combine hands-on e-commerce and customer service experience with front-end development, building useful solutions for operations and sales.",
    sobre4Rotulo: "How I work",
    sobre4Titulo: "Learning, testing and delivering.",
    sobre4Texto: "I study, put it into practice in projects, review what can be improved and keep evolving — with organization and dedication.",
    ferramentasRotulo: "My learning environment",
    ferramentasTitulo: "Tools I use",
    ferramentasDescricao: "Technologies and tools that are part of my learning journey.",
    obsAgentes: "AI agents: I'm still learning to develop with AI agents, like Muse.",
    areasRotulo: "Where I work",
    areasTitulo: "Areas of work",
    area1Titulo: "Logistics and shipping",
    area1Texto: "Separating, organizing and preparing products in e-commerce.",
    area2Titulo: "E-commerce",
    area2Texto: "Online store operations, from order to delivery.",
    area3Titulo: "Customer service and sales",
    area3Texto: "Customer communication and sales activities.",
    area4Titulo: "Front-end",
    area4Texto: "HTML, CSS and JavaScript, focused on clear and functional pages.",
    carreiraRotulo: "Experience and learning",
    carreiraTitulo: "My career",
    carreira1Cargo: "E-commerce Assistant",
    carreira1Empresa: "Dourado Importações e Exportação",
    carreira1Descricao: "Working in e-commerce operations, separating, organizing and preparing products.",
    carreira2Cargo: "Sales Consultant",
    carreira2Empresa: "Almariva",
    carreira2Descricao: "Experience with customer service, communication and sales-related activities.",
    carreira3Cargo: "Pizza Maker",
    carreira3Empresa: "Oba Pizza Express",
    carreira3Descricao: "Operational work, organization and teamwork.",
    carreira4Cargo: "Software Development",
    carreira4Empresa: "Instituto PROA",
    carreira4Descricao: "Front-End development training, learning HTML, CSS and JavaScript, plus experiences that broaden my view of the job market.",
    carreira5Cargo: "Logistics",
    carreira5Empresa: "UNIP",
    carreira5Descricao: "Enrolled in the Logistics course, Vestibular 2027.",
    projetosRotulo: "Creativity and development",
    projetosTitulo: "Projects",
    filtroTodos: "All",
    filtroEstudo: "Study projects",
    filtroFigma: "Figma",
    projeto1Titulo: "Bolsa Jovem",
    projeto1Descricao: "Financial organizer built to help young people organize their finances.",
    projeto2Titulo: "My first portfolio",
    projeto2Descricao: "Project built during my learning journey in web development.",
    projeto3Titulo: "Burger Experience",
    projeto3Descricao: "Visual prototype built in Figma, exploring effects and animations that simulate building a hamburger.",
    projeto4Titulo: "Shipping Dashboard",
    projeto4Descricao: "Order list with Separating, Packed and Shipped status, with search and filters.",
    projeto5Titulo: "Shipping and Deadline Calculator",
    projeto5Descricao: "Choose the region and weight and it shows the simulated price and deadline.",
    projeto6Titulo: "Stock Control",
    projeto6Descricao: "Product inflow and outflow, current balance and an alert when stock runs low.",
    contatosRotulo: "Let's talk?",
    contatosTitulo: "Contact",
    contatosDescricao: "I'm available for connections, opportunities and new experiences.",
    copiarEmail: "Copy email",
    crachaCargo: "E-commerce • Logistics • Front-End",
    crachaCidade: "São Paulo — Brazil",
    crachaDisponivel: "Available for opportunities",
    crachaVirar: "Tap to flip",
    crachaVersoTitulo: "My portfolio",
    crachaVersoTexto: "Scan the QR code to see my details, education and projects.",
    rodape: "© 2026 Molina. Built with dedication."
  }
};

const seletorIdioma = document.getElementById("idioma");

seletorIdioma.addEventListener("change", () => {
  const idioma = seletorIdioma.value;
  document.documentElement.lang = idioma;

  document.querySelectorAll("[data-i18n]").forEach((elemento) => {
    const chave = elemento.dataset.i18n;
    if (traducoes[idioma][chave]) {
      elemento.textContent = traducoes[idioma][chave];
    }
  });
});


const bolinha = document.getElementById("bolinha");

let mouseX = 0;
let mouseY = 0;

let bolinhaX = 0;
let bolinhaY = 0;

document.addEventListener("mousemove", function (evento) {
    mouseX = evento.clientX;
    mouseY = evento.clientY;
});

