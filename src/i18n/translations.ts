export type Language = 'en' | 'pt';

export interface TextSegment {
  text: string;
  highlight?: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  videoFile: string;
  thumbKey: 'gdd' | 'springboot' | 'cracker' | 'encrypto' | 'downloader' | 'calculator' | 'pygame';
  linkUrl: string;
  linkLabel: string;
  toolsLabel: string;
  tools: string;
  descriptionLabel: string;
  description: string;
}

export interface TranslationContent {
  header: {
    experiencia: string;
    habilidades: string;
    contatos: string;
    sobremim: string;
    photoAlt: string;
    languageHint: string;
  };
  experiencia: {
    titulo: string;
    empresa1: string;
    empresa2: TextSegment[];
    periodo1: string;
    periodo2: string;
    funcao1: string;
    funcao2: TextSegment[];
    atividades1: string;
    atividades2: TextSegment[][];
    recomendacao1: string;
    recomendacao2: string;
    aviso: string;
  };
  habilidades: {
    titulo: string;
    linguagens: string;
    tecnologias: string;
    frameworks: string;
    ide: string;
    engines: string;
    databases: string;
    consulta: string;
    estilo: string;
    parte1: TextSegment[];
    parte2: TextSegment[];
    parte3: TextSegment[];
    parte4: TextSegment[];
    parte5: string;
    materias: string[];
    repositorio: string;
    projetos: ProjectItem[];
  };
  contatos: {
    titulo: string;
    telefoneLabel: string;
    telefoneValue: string;
    emailLabel: string;
    emailValue: string;
    linkedinLabel: string;
    githubLabel: string;
    link: string;
    aviso: string;
  };
  sobremim: {
    titulo: string;
    texto1: string;
    texto2: TextSegment[];
    texto3: string;
    texto4: string;
  };
  footer: {
    texto1: string;
    texto2: string;
    languagePrompt: string;
  };
}

export const translations: Record<Language, TranslationContent> = {
  pt: {
    header: {
      experiencia: 'Experiência',
      habilidades: 'Habilidades',
      contatos: 'Contatos',
      sobremim: 'Sobre mim',
      photoAlt: 'foto do dono do Portifólio',
      languageHint: 'Idioma',
    },
    experiencia: {
      titulo: 'Minha Experiência',
      empresa1: 'Resumo da empresa:',
      empresa2: [
        { text: 'Empresa de ' },
        { text: 'Business Intelligence', highlight: true },
        {
          text: ' com mais de 25 anos, especializada em fornecer ferramentas e soluções de análise de dados para ajudar empresas a tomar decisões estratégicas. Utiliza Dashboards desenvolvidos individualmente para cada negócio.',
        },
      ],
      periodo1: 'Período:',
      periodo2: 'Agosto de 2025 - Outubro de 2025',
      funcao1: 'Função:',
      funcao2: [{ text: 'Estagiário de Desenvolvimento de Software', highlight: true }],
      atividades1: 'Atividades:',
      atividades2: [
        [
          { text: 'Implementação de ' },
          { text: 'componentes e funcionalidades simples sob orientação.', highlight: true },
        ],
        [
          { text: 'Manutenção de código existente', highlight: true },
          { text: ', correção de bugs e pequenas melhorias' },
        ],
        [{ text: 'Desenvolvimento de telas e interfaces (UI) seguindo protótipos' }],
        [{ text: 'Suporte técnico básico a problemas reportados' }],
        [
          { text: 'Aprendizado colaborativo', highlight: true },
          { text: ' com desenvolvedores experientes.' },
        ],
      ],
      recomendacao1: 'Carta de Recomendação:',
      recomendacao2: 'Visualizar recomendação (.pdf)',
      aviso:
        'Sente que esta página está um pouco vazia ainda? Você pode me ajudar a adquirir experiência e oportunidades de trabalho !',
    },
    habilidades: {
      titulo: 'Minhas Habilidades',
      linguagens: 'Linguagens de Programação: ',
      tecnologias: 'Tecnologias: ',
      frameworks: 'Frameworks: ',
      ide: 'IDE',
      engines: 'Game engines: ',
      databases: 'Data Bases: ',
      consulta: 'Linguagens de Consulta: ',
      estilo: 'Linguagens de Marcação e Estilo',
      parte1: [
        { text: 'Estudante de ' },
        { text: 'Engenharia de Software', highlight: true },
        { text: ' na UniSatc (2024–2028), ' },
        { text: '5º semestre', highlight: true },
        { text: '. Além das competências em programação, possuo ' },
        { text: 'fluência em inglês', highlight: true },
        { text: '. Foco em ' },
        { text: 'Backend', highlight: true },
        { text: ', com conhecimentos ' },
        { text: 'básicos em Frontend', highlight: true },
        { text: '.' },
      ],
      parte2: [
        { text: 'Em relação ao Backend, minhas linguagens principais atualmente são ' },
        { text: 'Python', highlight: true },
        { text: ' e ' },
        { text: 'Java', highlight: true },
        { text: '. Também estou aprendendo ' },
        { text: 'C#', highlight: true },
        { text: ' e ' },
        { text: 'Kotlin', highlight: true },
        { text: '.' },
      ],
      parte3: [
        {
          text: 'Durante meu percurso na faculdade, fui introduzido a várias tecnologias úteis ao mercado: Utilizo ',
        },
        { text: 'VsCode', highlight: true },
        { text: ' e ' },
        { text: 'Intellij', highlight: true },
        { text: ' para programar; Criação da parte de Backend com ' },
        { text: 'Springboot', highlight: true },
        { text: '; Testes destes endpoints criados com o Spring utilizando ' },
        { text: 'Postman', highlight: true },
        { text: ' e criação de banco temporário com o ' },
        { text: 'XAMPP', highlight: true },
        { text: '; Criação de contêiners e imagens ' },
        { text: 'Docker', highlight: true },
        { text: ' Criação de banco de dados com ' },
        { text: 'Postgre', highlight: true },
        { text: ' e ' },
        { text: 'Dbeaver', highlight: true },
        { text: '; E claro, ' },
        { text: 'Git', highlight: true },
        { text: ' e ' },
        { text: 'Github', highlight: true },
        { text: ' para versionamento de arquivos.' },
      ],
      parte4: [
        { text: 'Possuo um conhecimento mais básico em ' },
        { text: 'React.', highlight: true },
      ],
      parte5: 'Minha matriz curricular inclui disciplinas como:',
      materias: [
        'Machine Learning',
        'Estrutura de Dados',
        'POO',
        'Games (Construct 2)',
        'Engenharia de requisitos',
        'Banco de dados',
        'Engenharia de dados',
        'UX design',
        'Soluções Mobile',
      ],
      repositorio:
        'Além deste portfólio, aqui estão alguns de meus outros repositórios do Github, seguido de vídeos explicativos para cada um deles:',
      projetos: [
        {
          id: 'construct2-game',
          title: 'Jogo 2D feito em Construct 2',
          videoFile: 'PitchGDDGame.mp4',
          thumbKey: 'gdd',
          linkUrl: 'https://joaovitorol.itch.io/ec',
          linkLabel: 'Itch.io-Link',
          toolsLabel: 'Ferramentas utilizadas:',
          tools: 'Construct 2 | Assets',
          descriptionLabel: 'Descrição do projeto:',
          description:
            'Jogo endless Topdown desenvolvido na ferramenta Construct 2 durante a disciplina de Games. O jogo consiste em um personagem que deve sobreviver o maior tempo possível em um cenário repleto de obstáculos e inimigos que surgem periodicamente. Consiga a maior quantidade de pontos possível antes de ser derrotado. A cada nova horda, as criaturas ficam mais rápidas e mais frequentes. Além disso, novos tipos de seres surgem para serem derrotados. Fim de jogo obtido apenas quando o jogador morre, sem a possibilidade de salvamento de progresso.  O jogador pode coletar moedas para ativar power-ups e melhorar suas habilidades.',
        },
        {
          id: 'petshop-springboot',
          title: 'Backend de sistema de Petshop',
          videoFile: 'SpringBoot petshop.mp4',
          thumbKey: 'springboot',
          linkUrl: 'https://github.com/JoaoVitorOL/PetShopSpringBoot',
          linkLabel: 'Github-Link',
          toolsLabel: 'Ferramentas utilizadas:',
          tools: 'Java | IntelliJ | SpringBoot | PgAdmin | Postman',
          descriptionLabel: 'Descrição do projeto:',
          description:
            'Backend de um sistema de petshop feito em Java com SpringBoot durante a disciplina de Backend, utilizando banco de dados PostgreSQL para armazenamento das informações. O sistema possui funcionalidades básicas de CRUD (Create, Read, Update, Delete) para gerenciar as tabelas de: donos, pets, veterinários, consultas e vacinas oferecidas pelo petshop. Além de ser devidamente organizado entre camadas: Enums, Entity, DTO, Repository, Service e Controller. Foi desenvolvido com o intuito de praticar a criação de APIs RESTful e a integração com bancos de dados relacionais.',
        },
        {
          id: 'password-cracker',
          title: 'Adivinhador de senha brute force',
          videoFile: 'PasswordCracker.mp4',
          thumbKey: 'cracker',
          linkUrl: 'https://github.com/JoaoVitorOL/PasswordCracker',
          linkLabel: 'Github-Link',
          toolsLabel: 'Ferramentas utilizadas:',
          tools: 'Python | Itertools Lib | Multiprocessing Lib | TKinter Lib',
          descriptionLabel: 'Descrição do projeto:',
          description:
            "Vasculha a senha digitada entre o dicionário 'RockYou.txt'(Lista de senhas já vazadas na internet).  Quando não houver uma correspondência, o programa divide o trabalho entre os núcleos disponíveis do computador e tenta todas as combinações possíveis de caracteres até encontrar a senha correta, sendo limitado apenas pelo número de tentativas de cada processo e o tempo necessário para desvendar a senha. (intuito de informar e ensinar às pessoas o quão frágil sua senha pode ser e como se deve fazer uma senha realmente forte)",
        },
        {
          id: 'encrypto',
          title: 'Criptografia simples (não segura)',
          videoFile: 'Encrypto.mp4',
          thumbKey: 'encrypto',
          linkUrl: 'https://github.com/JoaoVitorOL/Encrypto',
          linkLabel: 'Github-Link',
          toolsLabel: 'Ferramentas utilizadas:',
          tools: 'Python | Secrets lib',
          descriptionLabel: 'Descrição do projeto:',
          description:
            "Projeto com foco em aprender métodos de criptografia, desde os mais simples até alguns mais avançados. Como funciona? Insira a mensagem a ser criptografada (ou descriptografada) no bloco de notas 'mensagem.txt', execute o código Encrypto.py e selecione o método de criptografia utilizado. Métodos disponíveis: Cifra de César, Cifra Monoalfabética. Métodos a serem feitos: AES.",
        },
        {
          id: 'video-downloader',
          title: 'URL Downloader',
          videoFile: 'VideoDownloader.mp4',
          thumbKey: 'downloader',
          linkUrl: 'https://github.com/JoaoVitorOL/VideoDownloader',
          linkLabel: 'Github-Link',
          toolsLabel: 'Ferramentas utilizadas:',
          tools: 'Python | ffmpeg | yt_dlp lib | urllib.parse lib | validators lib | Tkinter lib',
          descriptionLabel: 'Descrição do projeto:',
          description:
            'O programa baixa com a melhor qualidade disponível, qualquer vídeo que tenha uma URL válida. Suporta downloads de diversas plataformas, como YouTube, Facebook, Instagram, Twitter, TikTok, entre outras. O usuário pode escolher o formato do arquivo a ser baixado (vídeo ou apenas extrair o áudio) e se deve ser baixado com legendas em PT-BR (se disponível). A interface gráfica é simples e intuitiva, facilitando o uso para qualquer pessoa.',
        },
        {
          id: 'calculator',
          title: 'Calculadora com funções extras',
          videoFile: 'Calculadora.mp4',
          thumbKey: 'calculator',
          linkUrl: 'https://github.com/JoaoVitorOL/Calculator',
          linkLabel: 'Github-Link',
          toolsLabel: 'Ferramentas utilizadas:',
          tools: 'Python | Math lib | TKinter lib',
          descriptionLabel: 'Descrição do projeto:',
          description:
            'Calculadora capaz de fazer o cálculo de: variância, desvio padrão, próximo valor na posição da sequência de Fibonacci, fatorial e logaritmos(base 10 e natural) além das operações básicas.',
        },
        {
          id: 'pygame-roleta',
          title: 'Jogo simples de terminal',
          videoFile: 'PygameRoleta.mp4',
          thumbKey: 'pygame',
          linkUrl: 'https://github.com/JoaoVitorOL/Roleta-Russa-Buckshot-roullete',
          linkLabel: 'Github-Link',
          toolsLabel: 'Ferramentas utilizadas:',
          tools: 'Python | Random lib ',
          descriptionLabel: 'Descrição do projeto:',
          description:
            'Jogo de roleta russa que roda no terminal, para dois jogadores. A mecânica principal é a aleatoriedade e a opção de escolher atirar em si (Possibilita a chance de um turno extra) ou em seu oponente (Para uma vitória mais rápida).',
        },
      ],
    },
    contatos: {
      titulo: 'Meus Contatos',
      telefoneLabel: 'Telefone',
      telefoneValue: '+55 (48) 991759959',
      emailLabel: 'Email',
      emailValue: 'joaovitorolcontrateme@gmail.com',
      linkedinLabel: 'Linkedin',
      githubLabel: 'Github',
      link: 'Clique aqui',
      aviso:
        'Interessado em entrar em contato? Pois tenha certeza que eu estarei interessado em trabalhar convosco !',
    },
    sobremim: {
      titulo: 'Sobre Mim',
      texto1:
        'Olá! Meu nome é João Vitor, tenho 20 anos e sou um entusiasta de tecnologia e programação. Desde cedo, sempre tive uma curiosidade natural sobre como as coisas funcionam, o que me levou a explorar o mundo da informática e do desenvolvimento de software.',
      texto2: [
        { text: 'Atualmente, estou  focado em aprimorar minhas habilidades em ' },
        { text: 'Backend', highlight: true },
        { text: ' (Python, Java, C# ..) e o ' },
        { text: 'básico de Frontend.', highlight: true },
        { text: ' Na faculadade, estou vendo sobre ' },
        { text: 'Springboot', highlight: true },
        { text: ', ' },
        { text: 'React', highlight: true },
        { text: ', ' },
        { text: 'Machine Learning', highlight: true },
        { text: ', ' },
        { text: 'Games', highlight: true },
        {
          text: ' ... Gosto de criar projetos que desafiem minha criatividade e me permitam aprender algo novo a cada dia.',
        },
      ],
      texto3:
        'Além da programação, também sou apaixonado por música e jogos eletrônicos. Acredito que essas paixões complementam minha vida e me ajudam a manter um equilíbrio saudável entre trabalho e lazer.',
      texto4:
        'Estou sempre aberto a novas oportunidades de aprendizado e colaboração. Se você quiser saber mais sobre mim ou discutir possíveis projetos, sinta-se à vontade para entrar em contato!',
    },
    footer: {
      texto1: '© 2026. Todos os direitos reservados.',
      texto2: 'Desenvolvido por João Vitor de Oliveira Lima',
      languagePrompt: 'Alterar idioma:',
    },
  },
  en: {
    header: {
      experiencia: 'Experience',
      habilidades: 'Abilities',
      contatos: 'Contacts',
      sobremim: 'About me',
      photoAlt: 'Portfolio owner photo',
      languageHint: 'Language',
    },
    experiencia: {
      titulo: 'My Experience',
      empresa1: 'Company Summary:',
      empresa2: [
        { text: 'Business Intelligence', highlight: true },
        {
          text: ' company with more than 25 years on market, specialized in providing tools and data analysis solutions to help companies make strategic decisions. Utilizes Dashboards developed individually for each business.',
        },
      ],
      periodo1: 'Duration:',
      periodo2: 'August 2025 - October 2025',
      funcao1: 'Position:',
      funcao2: [{ text: 'Software Developer Intern', highlight: true }],
      atividades1: 'Activities:',
      atividades2: [
        [
          { text: 'Simple component functionality ', highlight: true },
          { text: ' implementation with supervision.' },
        ],
        [
          { text: 'Code maintenance', highlight: true },
          { text: ', bug fixes and small additions.' },
        ],
        [{ text: 'Screen interface development (UI)  following prototipes.' }],
        [{ text: 'Basic technical suport for reported issues.' }],
        [
          { text: 'Collaborative learning', highlight: true },
          { text: ' with experienced devs.' },
        ],
      ],
      recomendacao1: 'Recommendation Letter (PT-BR):',
      recomendacao2: 'View recommendation (.pdf)',
      aviso:
        'Feeling like this page is quite empty? You can help me acquire experience and job opportuinities !',
    },
    habilidades: {
      titulo: 'My Abilities',
      linguagens: 'Programming Languages: ',
      tecnologias: 'Technologies: ',
      frameworks: 'Frameworks: ',
      ide: 'IDE',
      engines: 'Game engines: ',
      databases: 'Data Bases: ',
      consulta: 'Query Languages: ',
      estilo: 'Markup and Style Languages',
      parte1: [
        { text: 'Software Engineering', highlight: true },
        { text: ' graduate at UniSatc (2024–2028), ' },
        { text: '5th semester', highlight: true },
        { text: '. Besides programming skills, I have ' },
        { text: 'English fluency', highlight: true },
        { text: ". I'm focused on " },
        { text: 'Backend', highlight: true },
        { text: ', with basic knowledge in ' },
        { text: 'Frontend', highlight: true },
        { text: '.' },
      ],
      parte2: [
        { text: 'Regarding Backend, my main languages are currently ' },
        { text: 'Python', highlight: true },
        { text: ' and ' },
        { text: 'Java', highlight: true },
        { text: '. Im also learning ' },
        { text: 'C#', highlight: true },
        { text: ' and ' },
        { text: 'Kotlin', highlight: true },
        { text: '.' },
      ],
      parte3: [
        { text: 'During my journey at university, I was introduced to many  market useful technologies : I utilize ' },
        { text: 'VsCode', highlight: true },
        { text: ' and ' },
        { text: 'Intellij', highlight: true },
        { text: ' for programming; Backend creation with ' },
        { text: 'Springboot', highlight: true },
        { text: '; Endpoint tests done with ' },
        { text: 'Postman', highlight: true },
        { text: ' and temporary data base creation with ' },
        { text: 'XAMPP', highlight: true },
        { text: '; Conteiner and image creation with ' },
        { text: 'Docker', highlight: true },
        { text: '; I made data base using ' },
        { text: 'Postgre', highlight: true },
        { text: ' and ' },
        { text: 'Dbeaver', highlight: true },
        { text: '; And of course, ' },
        { text: 'Git', highlight: true },
        { text: ' and ' },
        { text: 'Github', highlight: true },
        { text: ' for version control.' },
      ],
      parte4: [
        { text: 'I have ' },
        { text: 'React', highlight: true },
        { text: ' basic knowledge.' },
      ],
      parte5: 'My curriculum matrix includes subjects such as:',
      materias: [
        'Machine Learning',
        'Data Structures',
        'POO',
        'Games (Construct 2)',
        'Requirements Engineering',
        'Data Base',
        'Data Engineering',
        'UX design',
        'Mobile Solutions',
      ],
      repositorio:
        'Besides this portfolio, here are some of my other Github repositories, followed by explanatory videos for each of them:',
      projetos: [
        {
          id: 'construct2-game',
          title: 'Construct 2 Game',
          videoFile: 'PitchGDDGame.mp4',
          thumbKey: 'gdd',
          linkUrl: 'https://joaovitorol.itch.io/ec',
          linkLabel: 'Itch.io-Link',
          toolsLabel: 'Utilized tools:',
          tools: 'Construct 2 | Assets',
          descriptionLabel: 'Project Description:',
          description:
            'Endless Topdown game developed on Construct 2 engine for my university Games subject. The game consists of a character who has to survive as much time as possible in a scenary with obstacles and enemies that spawns periodically. Get as many points as possible before being defeated. In each new wave, creatures get faster and become more frequent. Moreover, new monster types will emerge. The game is over only when you die, with no progress saving possibility. Player can collect coins and activate power-ups to updgrade abilities.',
        },
        {
          id: 'petshop-springboot',
          title: 'Petshop Backend system',
          videoFile: 'SpringBoot petshop.mp4',
          thumbKey: 'springboot',
          linkUrl: 'https://github.com/JoaoVitorOL/PetShopSpringBoot',
          linkLabel: 'Github-Link',
          toolsLabel: 'Utilized tools:',
          tools: 'Java | IntelliJ | SpringBoot | PgAdmin | Postman',
          descriptionLabel: 'Project Description:',
          description:
            'Petshop Backend System made using Java and Springboot for an university project, it utilizes PostgreSQL data base for storage. The system has basic CRUD functionalities (Create, Read, Update, Delete) to manage the following tables: owners, pets, veterinarians, consultations and vaccines offered by the petshop. Furthermore, it is properly organized into layers: Enums, Entity, DTO, Repository, Service and Controller. It was developed for practice and learning of API RESTful fundamentals and its integration with relational data base. (No interface)',
        },
        {
          id: 'password-cracker',
          title: 'Brute force password guesser',
          videoFile: 'PasswordCracker.mp4',
          thumbKey: 'cracker',
          linkUrl: 'https://github.com/JoaoVitorOL/PasswordCracker',
          linkLabel: 'Github-Link',
          toolsLabel: 'Utilized tools:',
          tools: 'Python | Itertools Lib | Multiprocessing Lib | TKinter Lib',
          descriptionLabel: 'Project Description:',
          description:
            "It searches the given password through 'RockYou.txt' dictionary (A web-exposed passwords list). When it don't have any matches, the program will divide its work-force between available CPU cores and tries every possible combination of characters until it finds the password given, being only limited by the number of guesses for each process and the time it would take to eventually crack it. (Created for the intent to inform and teach people how fragile their password can be, and how to make really secure passwords)",
        },
        {
          id: 'encrypto',
          title: 'Simple cryptography (non secure)',
          videoFile: 'Encrypto.mp4',
          thumbKey: 'encrypto',
          linkUrl: 'https://github.com/JoaoVitorOL/Encrypto',
          linkLabel: 'Github-Link',
          toolsLabel: 'Utilized tools:',
          tools: 'Python | Secrets lib',
          descriptionLabel: 'Project Description:',
          description:
            "Project focused on learning cryptography, from the simplest to more advanced ones. How it works? Insert in 'mensagem.txt' the message to be encrypted (or decrypted), then execute the code and choose the utilized method. Available methods: Caesar's cipher, Monoalphabetic cipher. To be done: AES.",
        },
        {
          id: 'video-downloader',
          title: 'URL Downloader',
          videoFile: 'VideoDownloader.mp4',
          thumbKey: 'downloader',
          linkUrl: 'https://github.com/JoaoVitorOL/VideoDownloader',
          linkLabel: 'Github-Link',
          toolsLabel: 'Utilized tools:',
          tools: 'Python | ffmpeg | yt_dlp lib | urllib.parse lib | validators lib | Tkinter lib',
          descriptionLabel: 'Project Description:',
          description:
            "The program downloads with the best available quality any video having a valid URL. It supports many platforms: YouTube, Facebook, Instagram, Twitter, TikTok, ... The user can choose whether It'll be a video or an extracted audio only. It also has subtitles if available (PT-BR only).",
        },
        {
          id: 'calculator',
          title: 'Calculator with extras',
          videoFile: 'Calculadora.mp4',
          thumbKey: 'calculator',
          linkUrl: 'https://github.com/JoaoVitorOL/Calculator',
          linkLabel: 'Github-Link',
          toolsLabel: 'Utilized tools:',
          tools: 'Python | Math lib | TKinter lib',
          descriptionLabel: 'Project Description:',
          description:
            'Its capable of calculating: variance, standard deviation, next value in Fibonacci sequence position, factorial and logarithms(base 10 and natural) besides basic operations.',
        },
        {
          id: 'pygame-roleta',
          title: 'Simple terminal game',
          videoFile: 'PygameRoleta.mp4',
          thumbKey: 'pygame',
          linkUrl: 'https://github.com/JoaoVitorOL/Roleta-Russa-Buckshot-roullete',
          linkLabel: 'Github-Link',
          toolsLabel: 'Utilized tools:',
          tools: 'Python | Random lib ',
          descriptionLabel: 'Project Description:',
          description:
            'Russian roulette game that runs on terminal, for two players. Randomness is its core mechanic and also the choice between picking yourself as the target, (Extra round possibility) or your opponent, (Faster victory).',
        },
      ],
    },
    contatos: {
      titulo: 'My Contacts',
      telefoneLabel: 'Phone',
      telefoneValue: '+55 (48) 991759959',
      emailLabel: 'Email',
      emailValue: 'joaovitorolcontrateme@gmail.com',
      linkedinLabel: 'Linkedin',
      githubLabel: 'Github',
      link: 'Click here',
      aviso: "Interested in calling me? You can be sure I'd be willing to work with you !",
    },
    sobremim: {
      titulo: 'About Me',
      texto1:
        'Hello! My name is João Vitor, I am 20 years old, and I am an enthusiast of technology and programming. From an early age, I have always had a natural curiosity about how things work, which led me to explore the world of computing and software development.',
      texto2: [
        { text: 'Currently, I am focused on improving my skills in ' },
        { text: 'Backend', highlight: true },
        { text: ' (Python, Java, C# ..) and ' },
        { text: 'basic Frontend.', highlight: true },
        { text: ' In college, I am studying ' },
        { text: 'Springboot', highlight: true },
        { text: ', ' },
        { text: 'React', highlight: true },
        { text: ', ' },
        { text: 'Machine Learning', highlight: true },
        { text: ', ' },
        { text: 'Games', highlight: true },
        {
          text: ' ... I enjoy creating projects that challenge my creativity and allow me to learn something new every day.',
        },
      ],
      texto3:
        'In addition to programming, I am also passionate about music and video games. I believe these passions complement my life and help me maintain a healthy balance between work and leisure.',
      texto4:
        'I am always open to new learning and collaboration opportunities. If you would like to know more about me or discuss possible projects, feel free to get in touch!',
    },
    footer: {
      texto1: '© 2026. All rights reserved.',
      texto2: 'Developed by João Vitor de Oliveira Lima',
      languagePrompt: 'Switch language:',
    },
  },
};
