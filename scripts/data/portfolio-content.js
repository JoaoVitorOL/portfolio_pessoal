/*
 * Editable portfolio content catalog.
 * Copy an experience or project object and fill in pt/en.
 * Add technologies to the matching group in skillGroups.
 */

export const experienceLabels = {
  "pt": {
    "summary": "Resumo da empresa:",
    "period": "Período:",
    "role": "Função:",
    "activities": "Atividades:",
    "recommendation": "Carta de Recomendação:",
    "recommendationLink": "Visualizar recomendação (.pdf)",
    "recommendationAria": "Visualizar carta de recomendação em PDF"
  },
  "en": {
    "summary": "Company Summary:",
    "period": "Duration:",
    "role": "Position:",
    "activities": "Activities:",
    "recommendation": "Recommendation Letter (PT-BR):",
    "recommendationLink": "View recommendation (.pdf)",
    "recommendationAria": "View recommendation letter as PDF"
  }
};

export const experiences = [
  {
    "company": "UpQuery",
    "logo": "../assets/jobs/upquerylogo.jpg",
    "summary": {
      "pt": "Empresa de <mark>Business Intelligence</mark> com mais de 25 anos,\n          especializada em fornecer ferramentas e soluções de análise de dados para ajudar empresas a tomar decisões estratégicas.\n          Utiliza Dashboards desenvolvidos individualmente para cada negócio.",
      "en": "<mark>Business Intelligence</mark> company with more than 25 years on market, specialized in providing tools and data analysis solutions to help companies make strategic decisions.\n  Utilizes Dashboards developed individually for each business."
    },
    "period": {
      "pt": "Agosto de 2025 - Outubro de 2025",
      "en": "August 2025 - October 2025"
    },
    "role": {
      "pt": "<mark>Estagiário de Desenvolvimento de Software</mark>",
      "en": "<mark>Software Developer Intern</mark>"
    },
    "activities": {
      "pt": [
        "Implementação de <mark>componentes e funcionalidades simples sob orientação.</mark>",
        "<mark>Manutenção de código existente</mark>, correção de bugs e pequenas melhorias",
        "Desenvolvimento de telas e interfaces (UI) seguindo protótipos",
        "Suporte técnico básico a problemas reportados",
        "<mark>Aprendizado colaborativo</mark> com desenvolvedores experientes."
      ],
      "en": [
        "<mark>Simple component functionality </mark> implementation with supervision.",
        "<mark>Code maintenance</mark>, bug fixes and small additions.",
        "Screen interface development (UI)  following prototipes.",
        "Basic technical suport for reported issues.",
        "<mark>Collaborative learning</mark> with experienced devs."
      ]
    },
    "recommendation": "../assets/downloads/Recomendacao-Upquery.pdf"
  }
];

export const projectLabels = {
  "pt": {
    "tools": "Ferramentas utilizadas:",
    "description": "Descrição do projeto:"
  },
  "en": {
    "tools": "Utilized tools:",
    "description": "Project Description:"
  }
};

export const projects = [
  {
    "title": {
      "pt": "Jogo 2D feito em Construct 2",
      "en": "Construct 2 Game"
    },
    "tools": "Construct 2 | Assets",
    "description": {
      "pt": "Jogo endless Topdown desenvolvido na ferramenta Construct 2 durante a disciplina de Games. O jogo consiste em um personagem que deve sobreviver o maior tempo possível em um cenário repleto de obstáculos e inimigos que surgem periodicamente. Consiga a maior quantidade de pontos possível antes de ser derrotado. A cada nova horda, as criaturas ficam mais rápidas e mais frequentes. Além disso, novos tipos de seres surgem para serem derrotados. Fim de jogo obtido apenas quando o jogador morre, sem a possibilidade de salvamento de progresso.  O jogador pode coletar moedas para ativar power-ups e melhorar suas habilidades.",
      "en": "Endless Topdown game developed on Construct 2 engine for my university Games subject. The game consists of a character who has to survive as much time as possible in a scenary with obstacles and enemies that spawns periodically. Get as many points as possible before being defeated. In each new wave, creatures get faster and become more frequent. Moreover, new monster types will emerge. The game is over only when you die, with no progress saving possibility. Player can collect coins and activate power-ups to updgrade abilities. "
    },
    "link": "https://joaovitorol.itch.io/ec",
    "linkLabel": "Itch.io-Link",
    "poster": "../assets/videosthumbs/GDDGameThumb.png",
    "video": "../assets/videos/PitchGDDGame.mp4"
  },
  {
    "title": {
      "pt": "Backend de sistema de Petshop",
      "en": "Petshop Backend system"
    },
    "tools": "Java | IntelliJ | SpringBoot | PgAdmin | Postman",
    "description": {
      "pt": "Backend de um sistema de petshop feito em Java com SpringBoot durante a disciplina de Backend, utilizando banco de dados PostgreSQL para armazenamento das informações. O sistema possui funcionalidades básicas de CRUD (Create, Read, Update, Delete) para gerenciar as tabelas de: donos, pets, veterinários, consultas e vacinas oferecidas pelo petshop. Além de ser devidamente organizado entre camadas: Enums, Entity, DTO, Repository, Service e Controller. Foi desenvolvido com o intuito de praticar a criação de APIs RESTful e a integração com bancos de dados relacionais.",
      "en": "Petshop Backend System made using Java and Springboot for an university project, it utilizes PostgreSQL data base for storage. The system has basic CRUD functionalities (Create, Read, Update, Delete) to manage the following tables: owners, pets, veterinarians, consultations and vaccines offered by the petshop. Furthermore, it is properly organized into layers: Enums, Entity, DTO, Repository, Service and Controller. It was developed for practice and learning of API RESTful fundamentals and its integration with relational data base. (No interface)"
    },
    "link": "https://github.com/JoaoVitorOL/PetShopSpringBoot",
    "linkLabel": "Github-Link",
    "poster": "../assets/videosthumbs/SpringBootThumb.png",
    "video": "../assets/videos/SpringBoot petshop.mp4"
  },
  {
    "title": {
      "pt": "Adivinhador de senha brute force",
      "en": "Brute force password guesser"
    },
    "tools": "Python | Itertools Lib | Multiprocessing Lib | TKinter Lib",
    "description": {
      "pt": "Vasculha a senha digitada entre o dicionário 'RockYou.txt'(Lista de senhas já vazadas na internet).  Quando não houver uma correspondência, o programa divide o trabalho entre os núcleos disponíveis do computador e tenta todas as combinações possíveis de caracteres até encontrar a senha correta, sendo limitado apenas pelo número de tentativas de cada processo e o tempo necessário para desvendar a senha. (intuito de informar e ensinar às pessoas o quão frágil sua senha pode ser e como se deve fazer uma senha realmente forte)",
      "en": "It searches the given password through 'RockYou.txt' dictionary (A web-exposed passwords list). When it don't have any matches, the program will divide its work-force between available CPU cores and tries every possible combination of characters until it finds the password given, being only limited by the number of guesses for each process and the time it would take to eventually crack it. (Created for the intent to inform and teach people how fragile their password can be, and how to make really secure passwords)"
    },
    "link": "https://github.com/JoaoVitorOL/PasswordCracker",
    "linkLabel": "Github-Link",
    "poster": "../assets/videosthumbs/PasswordCrackerThumb.png",
    "video": "../assets/videos/PasswordCracker.mp4"
  },
  {
    "title": {
      "pt": "Criptografia simples (não segura)",
      "en": "Simple cryptography (non secure)"
    },
    "tools": "Python | Secrets lib",
    "description": {
      "pt": "Projeto com foco em aprender métodos de criptografia, desde os mais simples até alguns mais avançados. Como funciona? Insira a mensagem a ser criptografada (ou descriptografada) no bloco de notas 'mensagem.txt', execute o código Encrypto.py e selecione o método de criptografia utilizado. Métodos disponíveis: Cifra de César, Cifra Monoalfabética. Métodos a serem feitos: AES.",
      "en": "Project focused on learning cryptography, from the simplest to more advanced ones. How it works? Insert in 'mensagem.txt' the message to be encrypted (or decrypted), then execute the code and choose the utilized method. Available methods: Caesar's cipher, Monoalphabetic cipher. To be done: AES."
    },
    "link": "https://github.com/JoaoVitorOL/Encrypto",
    "linkLabel": "Github-Link",
    "poster": "../assets/videosthumbs/EncryptoThumb.png",
    "video": "../assets/videos/Encrypto.mp4"
  },
  {
    "title": {
      "pt": "URL Downloader",
      "en": "URL Downloader"
    },
    "tools": "Python | ffmpeg | yt_dlp lib | urllib.parse lib | validators lib | Tkinter lib",
    "description": {
      "pt": "O programa baixa com a melhor qualidade disponível, qualquer vídeo que tenha uma URL válida. Suporta downloads de diversas plataformas, como YouTube, Facebook, Instagram, Twitter, TikTok, entre outras. O usuário pode escolher o formato do arquivo a ser baixado (vídeo ou apenas extrair o áudio) e se deve ser baixado com legendas em PT-BR (se disponível). A interface gráfica é simples e intuitiva, facilitando o uso para qualquer pessoa.",
      "en": "The program downloads with the best available quality any video having a valid URL. It supports many platforms: YouTube, Facebook, Instagram, Twitter, TikTok, ... The user can choose whether It'll be a video or an extracted audio only. It also has subtitles if available (PT-BR only)."
    },
    "link": "https://github.com/JoaoVitorOL/VideoDownloader",
    "linkLabel": "Github-Link",
    "poster": "../assets/videosthumbs/VideoDownloaderThumb.png",
    "video": "../assets/videos/VideoDownloader.mp4"
  },
  {
    "title": {
      "pt": "Calculadora com funções extras",
      "en": "Calculator with extras"
    },
    "tools": "Python | Math lib | TKinter lib",
    "description": {
      "pt": "Calculadora capaz de fazer o cálculo de: variância, desvio padrão, próximo valor na posição da sequência de Fibonacci, fatorial e logaritmos(base 10 e natural) além das operações básicas.",
      "en": "Its capable of calculating: variance, standard deviation, next value in Fibonacci sequence position, factorial and logarithms(base 10 and natural) besides basic operations."
    },
    "link": "https://github.com/JoaoVitorOL/Calculator",
    "linkLabel": "Github-Link",
    "poster": "../assets/videosthumbs/CalculadoreThumb.png",
    "video": "../assets/videos/Calculadora.mp4"
  },
  {
    "title": {
      "pt": "Jogo simples de terminal",
      "en": "Simple terminal game"
    },
    "tools": "Python | Random lib",
    "description": {
      "pt": "Jogo de roleta russa que roda no terminal, para dois jogadores. A mecânica principal é a aleatoriedade e a opção de escolher atirar em si (Possibilita a chance de um turno extra) ou em seu oponente (Para uma vitória mais rápida).",
      "en": "Russian roulette game that runs on terminal, for two players. Randomness is its core mechanic and also the choice between picking yourself as the target, (Extra round possibility) or your opponent, (Faster victory)."
    },
    "link": "https://github.com/JoaoVitorOL/Roleta-Russa-Buckshot-roullete",
    "linkLabel": "Github-Link",
    "poster": "../assets/videosthumbs/PygameThumb.png",
    "video": "../assets/videos/PygameRoleta.mp4"
  }
];

export const skillGroups = [
  {
    "title": {
      "pt": "Linguagens de Programação: ",
      "en": "Programming Languages: "
    },
    "items": [
      {
        "name": "Python",
        "icon": "python.svg"
      },
      {
        "name": "Java",
        "icon": "java.svg"
      },
      {
        "name": "CSharp",
        "icon": "csharp.svg"
      },
      {
        "name": "JavaScript",
        "icon": "javascript.svg"
      },
      {
        "name": "Kotlin",
        "icon": "kotlin.svg"
      }
    ]
  },
  {
    "title": {
      "pt": "Tecnologias: ",
      "en": "Technologies: "
    },
    "items": [
      {
        "name": "Postman",
        "icon": "postman.svg"
      },
      {
        "name": "Docker",
        "icon": "docker.svg"
      },
      {
        "name": "Jupyter",
        "icon": "jupyter.svg"
      },
      {
        "name": "Xampp",
        "icon": "xampp.svg"
      },
      {
        "name": "Git",
        "icon": "git.svg"
      }
    ]
  },
  {
    "title": {
      "pt": "Frameworks:",
      "en": "Frameworks:"
    },
    "items": [
      {
        "name": "SpringBoot",
        "icon": "springboot.svg"
      },
      {
        "name": "React",
        "icon": "react.svg"
      }
    ]
  },
  {
    "title": {
      "pt": "IDE",
      "en": "IDE"
    },
    "items": [
      {
        "name": "Vscode",
        "icon": "vscode.svg"
      },
      {
        "name": "IntelliJ",
        "icon": "intellij.svg"
      },
      {
        "name": "AndroidStudio",
        "icon": "android.svg"
      }
    ]
  },
  {
    "title": {
      "pt": "Game engines: ",
      "en": "Game engines: "
    },
    "items": [
      {
        "name": "Unity",
        "icon": "unity.svg"
      },
      {
        "name": "Construct 2",
        "icon": "construct2.svg"
      }
    ]
  },
  {
    "title": {
      "pt": "Data Bases:",
      "en": "Data Bases:"
    },
    "items": [
      {
        "name": "Postgre",
        "icon": "postgresql.svg"
      },
      {
        "name": "DBeaver",
        "icon": "dbeaver.svg"
      }
    ]
  },
  {
    "title": {
      "pt": "Linguagens de Consulta: ",
      "en": "Query Languages: "
    },
    "items": [
      {
        "name": "SQL",
        "icon": "sql.svg"
      }
    ]
  },
  {
    "title": {
      "pt": "Linguagens de Marcação e Estilo",
      "en": "Markup and Style Languages"
    },
    "items": [
      {
        "name": "HTML",
        "icon": "html.svg"
      },
      {
        "name": "CSS",
        "icon": "css.svg"
      }
    ]
  }
];
