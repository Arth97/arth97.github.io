export const dict = {
	es: {
		nav: {
			home: 'Inicio',
			about: 'Sobre mí',
			experience: 'Experiencia',
			projects: 'Proyectos',
			education: 'Educación',
			contact: 'Contacto'
		},
		hero: {
			titlePrefix: 'Hola, soy ',
			d1: 'Desarrollador Full Stack con experiencia en productos SaaS y aplicaciones en producción.',
			d2: 'Trabajo con Angular, Python, JavaScript/TypeScript y C#/.NET, y actualmente amplío mi formación en DevOps y Cloud con especial interés en CI/CD, automatización e infraestructura.',
			ctaProjects: 'Ver Proyectos',
			ctaContact: 'Contáctame'
		},
		about: {
			title: 'Sobre Mí',
			p1: 'Mi interés por la programación comenzó en bachillerato, me enganchó el reto de resolver problemas como si fueran acertijos. Desde entonces me he enfocado en el desarrollo de aplicaciones tanto del lado del cliente como del servidor.',
			p2: 'Durante mi experiencia profesional he trabajado como desarrollador Full Stack en productos SaaS, principalmente con Angular en el frontend y con Python, C#/.NET y Node.js en el backend. También he desarrollado APIs REST, trabajado con bases de datos SQL y MongoDB, arquitecturas de microservicios y procesos de CI/CD.',
			p3: 'Actualmente estoy cursando un Programa Avanzado en DevOps y Cloud, ampliando mis conocimientos en Docker, Kubernetes, cloud computing, CI/CD e infraestructura como código. Mi objetivo es comprender cada vez mejor el ciclo completo del software, desde el desarrollo hasta el despliegue y la operación de aplicaciones.'
		},
		experience: {
			title: 'Experiencia',
			thewiseseeker: {
				summary: 'Plataforma impulsada por IA para la evaluación de talento y la toma de decisiones de contratación basadas en datos.',
				bullets: [
					'Desarrollo de la plataforma en Angular, integrando módulos en una arquitectura de microfrontends y gestión de estado con NgXs.',
					'Diseño y desarrollo de APIs REST y gRPC con Python (FastAPI, SQLAlchemy, Pydantic), refactorizando microservicios backend y optimizando el acceso a datos en MongoDB y SQL.',
					'Mejora continua del producto mediante la refactorización de componentes para facilitar su mantenimiento, pruebas automatizadas con Jest y documentación y testing de componentes con Storybook.',
					'Implementación y mantenimiento de pipelines de CI/CD con GitHub Actions para automatizar testing y despliegues.',
				],
			},
			mojito360: {
				summary: 'Plataforma SaaS para la visibilidad logística que centraliza el seguimiento en tiempo real de envíos internacionales, la gestión documental y el análisis de datos para optimizar las operaciones de transporte.',
				bullets: [
					'Desarrollo de funcionalidades de principio a fin, incluyendo frontend, APIs y base de datos, en una plataforma SaaS en producción.',
					'Desarrollo del frontend de la plataforma en Angular, construyendo una arquitectura modular por capas de interfaz, servicios y lógica de dominio que facilitó el mantenimiento y la escalabilidad de la aplicación.',
					'Gestión de estado con NgRx, siguiendo el patrón Redux, y RxJS. Simplificación de los módulos menos críticos con BehaviorSubject y mejora de la estabilidad de la aplicación mediante el control de suscripciones y la refactorización de componentes con principios SOLID.',
					'Desarrollo de APIs REST en C# (.NET) con OpenAPI (Swagger) y Azure Functions serverless, consultando Azure SQL mediante LINQ.',
					'Despliegue mediante CI/CD con Azure Pipelines y pruebas end-to-end con Cypress y unitarias con Jest.',
				],
			},
			shop2front: {
				summary: 'Startup de soluciones digitales para comercio electrónico.',
				bullets: [
					'Desarrollo de aplicación móvil híbrida utilizando Ionic y Angular dentro de un monorepo, facilitando la compartición de código y la organización modular del proyecto.',
					'Integración de servicios de autenticación y base de datos en Firebase.',
					'Implementación de interfaz responsive utilizando Bootstrap, HTML, CSS y JavaScript.',
				],
			}
		},
		education2: {
			degree: 'Programa Avanzado en DevOps y Cloud',
			// specialization: 'Especialización en Ingeniería de Software',
			school: 'Universidad Internacional de La Rioja'
		},
		education: {
			title: 'Educación & Certificaciones',
			degree: 'Ingeniería Informática',
			specialization: 'Especialización en Ingeniería de Software',
			school: 'Universidad Politécnica de Valencia'
		},
		projects: {
			title: 'Proyectos Destacados',
			filterAll: 'Todos',
			descriptions: {
				// dayzMapEditorDescription: "🎮 Editor procedural de mapas para DayZ usando Three.js, React3Fiber, Drei y Turf.js. Carga heightmaps (.asc), dibuja zonas de biomas con Turf.js y posiciona las estructuras seleccionadas automáticamente. Exporta a formatos compatibles con Terrain Builder(.txt).",        
				//dayzMapEditorDescription: "🎮 Sistema full-stack para edición y generación procedural de mapas 3D, diseñado bajo una arquitectura modular en pnpm-workspaces con separación clara entre UI, API y capa de negocio.\n\nEl motor procedural está desacoplado de la infraestructura siguiendo principios de arquitectura hexagonal (Core + Geo + Domain), permitiendo escalabilidad, reutilización y testabilidad.\n\nPermite carga de heightmaps, definición de áreas y distribución automática de assets mediante algoritmos geoespaciales. Exporta resultados en formatos compatibles con herramientas externas.\n\nStack: Node.js, Express, React, Three.js (React3Fiber & Drei), Turf.js, TypeScript, MongoDB, Mongoose.",
				dayzMapEditorDescription: "🎮 Aplicación web full-stack para la edición y generación semiprocedural de mapas 3D para DayZ. Construida como un monorepo modular mediante pnpm workspaces, con un editor basado en React/Three.js, una API REST y servicios compartidos de dominio y geoespaciales.\n\nPermite importar heightmaps en formato Esri ASCII Grid, editar terrenos 3D de forma interactiva, definir zonas y carreteras, seleccionar assets visualmente, generar vegetación de forma procedural mediante Poisson Disk Sampling y generar ciudades proceduralmente con carreteras y edificios.\n\nIncluye importación y exportación compatible con Terrain Builder/GIS mediante transformaciones de coordenadas, además de un catálogo persistente de assets respaldado por MongoDB.\n\nStack: TypeScript, React, Three.js, React Three Fiber, Drei, Vite, Tailwind CSS, Node.js, Express, Turf.js, MongoDB, Mongoose, Vitest.",
				myTaskBoard: "🔧 Aplicación full-stack con Next.Js para gestionar tareas con funciones CRUD vía HTTP (GET, POST, PUT, DELETE) y gestión de estados con persistencia en DB.",
				countryQuiz: "🌍 Aplicación en React que genera quizzes dinámicos a partir de una API REST. Manejo de estados, validación en tiempo real y control de flujo del juego.",
				countryPageWorldRanks: "📊 Web app con tabla dinámica y filtros avanzados usando datos de países. Incluye ordenamiento, búsqueda, filtros combinados y navegación entre países relacionados.",
				timeTrackingDashboard: "⏱️ Dashboard responsive con JavaScript, Tailwind, HTML, CSS y JS. Visualiza datos desde JSON local, cambia entre Daily, Weekly y Monthly con actualización dinámica.",
				restCountriesApi: "🌍 Web app en React que consume la API REST Countries para listar, buscar y filtrar países por región. Incluye detalles con navegación entre fronteras y modo claro/oscuro.",
				githubProfile: "🔍 App responsive en JavaScript que integra múltiples endpoints de la GitHub REST API para buscar usuarios, listar repositorios y abrir detalles en nuevas pestañas.",
				simpleCoffeeListing: "☕ Página con listado dinámico de productos usando componentes reutilizables en React. Incluye filtros, datos desde JSON y renderizado condicional.",
				guessTheWordGame: "🧠 Juego en Vanilla JS con lógica de validación, control de intentos y manipulación del DOM. Palabras aleatorias, inputs automáticos y reinicio al fallar.",
				musicPlayer: "🎵 App en Vanilla JS que permite reproducir, pausar y navegar canciones. Control del progreso y estado del reproductor con manipulación directa del DOM.",
				multistepRegisterForm: "📝 Formulario con validaciones de campos, navegación paso a paso y control de estados usando solo HTML, CSS y JavaScript puro.",
				deviceShopCheckout: "🛒 Checkout de una tienda hecho con HTML y CSS. Diseño responsivo usando Flexbox y CSS Grid. Formulario validado y estructura dividida en dos secciones.",
				contactPage: "📬 Formulario de contacto con inputs, select y diseño responsivo. Hecho con HTML y CSS puro, enfocado en buenas prácticas de estructura y maquetación.",
				meetTheTeamSection: "👥 Componente de presentación de equipo con layout en CSS Grid y posicionamiento relativo/absoluto. Diseño adaptable y estructura semántica en HTML.",
				businessBlogCard: "📰 Tarjeta de blog diseñada con Flexbox y CSS. Estructura semántica, imagen superpuesta y estilo limpio con posicionamiento preciso.",
				simpleFeatureSection: "✨ Diseño de 3 tarjetas responsivas con layout en Flexbox anidado. Estructura HTML semántica y estilo CSS limpio con buen manejo de tipografía y espaciado.",
				testimonialPage: "💬 Layout responsivo con Grid y Flexbox. Contiene testimonios, listas con íconos, y estilos adaptativos usando media queries y tipografía cuidada.",
				articleListing: "📝 Listado de artículos con imagen, título y fecha. Construido con Flexbox y estructura semántica, adaptado a distintos tamaños de pantalla.",
				joinOurNewsletter: "📧 Formulario de suscripción con estructura HTML semántica e interfaz estilizada. Uso de input, botón e íconos en una sección visualmente atractiva.",
				minimalBlogCard: "📰 Componente básico de blog con estructura HTML y estilos CSS. Presenta imagen, título, descripción y tag en un formato simple y elegante.",
				simpleFaq: "❓ Implementación básica de FAQ usando HTML y CSS, enfocada en accesibilidad, navegación por teclado y formato claro de preguntas y respuestas.",
				contactForm: "📧 Formulario accesible con validación en tiempo real, mensajes para lectores de pantalla y navegación completa por teclado. Diseño responsivo con feedback visual y toast de éxito.",
				socialLinksProfile: "🔗 Perfil estático con enlaces sociales, diseño responsivo y estados de hover y focus para accesibilidad y mejor experiencia de usuario.",
				blogPreviewCard: "📝 Componente visual estático con diseño responsivo y efectos de hover y focus para mejorar la interacción y accesibilidad."
			}
		},
		contact: {
			title: 'Contacto',
			description:
				'Estoy buscando nuevas oportunidades como desarrollador full-stack en una empresa donde pueda aportar mis conocimientos y seguir desarrollándome profesionalmente.',
			description2: 'No dudes en contactarme si tienes alguna pregunta.',
			locationLabel: 'Ubicación',
			placeholders: {
				name: 'Tu nombre',
				email: 'Tu email',
				subject: 'Asunto',
				message: 'Tu mensaje'
			},
			submit: 'Enviar Mensaje',
			status: {
				success: '✅ Tu mensaje fue enviado con éxito.',
				error: '❌ Hubo un error al enviar tu mensaje.',
				network: '❌ Error de conexión. Intenta más tarde.'
			}
		},
		footer: {
			links: {
				home: 'Inicio',
				about: 'Sobre mí',
				experience: 'Experiencia',
				projects: 'Proyectos',
				contact: 'Contacto'
			}
		}
	},

	en: {
		nav: {
			home: 'Home',
			about: 'About',
			experience: 'Experience',
			projects: 'Projects',
			education: 'Education',
			contact: 'Contact'
		},
		hero: {
			titlePrefix: 'Hi, I am ',
			d1: 'Full Stack Developer with experience in SaaS products and production applications.',
			d2: 'I work with Angular, Python, JavaScript/TypeScript and C#/.NET, while currently expanding my DevOps and Cloud knowledge with a focus on CI/CD, automation and infrastructure.',
			ctaProjects: 'View Projects',
			ctaContact: 'Contact Me'
		},
		about: {
			title: 'About Me',
			p1: 'My interest in programming started in high school; I got hooked by the challenge of solving problems like puzzles. Since then, I have focused on building applications both on the client and server sides.',
			p2: 'Throughout my professional experience, I have worked as a Full Stack developer on SaaS products, mainly with Angular on the frontend and Python, C#/.NET and Node.js on the backend. I have also developed REST APIs, worked with SQL and MongoDB databases, microservice architectures and CI/CD processes.',
			p3: 'I am currently pursuing an Advanced Program in DevOps and Cloud, expanding my knowledge of Docker, Kubernetes, cloud computing, CI/CD and infrastructure as code. My goal is to gain an increasingly thorough understanding of the complete software lifecycle, from development to deployment and application operations.'
		},
		experience: {
			title: 'Experience',
			thewiseseeker: {
				summary: 'AI-powered platform for talent assessment and data-driven hiring decisions.',
				bullets: [
					'Developed the platform in Angular, integrating modules within a microfrontends architecture and using NgXs for state management.',
					'Designed and developed REST and gRPC APIs with Python (FastAPI, SQLAlchemy, Pydantic), refactoring backend microservices and optimizing data access in MongoDB and SQL.',
					'Continuously improved the product by refactoring components for maintainability, adding automated tests with Jest, and documenting and testing components with Storybook.',
					'Implemented and maintained CI/CD pipelines with GitHub Actions to automate testing and deployments.',
				],
			},
			mojito360:{
				summary: 'SaaS logistics visibility platform centralizing real-time international shipment tracking, document management and data analysis to optimize transport operations.',
				bullets: [
					'Developed end-to-end features including frontend, APIs and database work for a production SaaS platform.',
					'Developed the platform frontend in Angular, building a modular layered architecture for interface, services and domain logic that improved maintainability and scalability.',
					'Managed state with NgRx following the Redux pattern and RxJS. Simplified less critical modules with BehaviorSubject and improved application stability by controlling subscriptions and refactoring components with SOLID principles.',
					'Developed REST APIs in C# (.NET) with OpenAPI (Swagger) and serverless Azure Functions, querying Azure SQL with LINQ.',
					'Deployed through CI/CD with Azure Pipelines and implemented end-to-end tests with Cypress and unit tests with Jest.',
				],
			},
			shop2front: {
				summary: 'Startup offering digital solutions for e-commerce.',
				bullets: [
					'Developed a hybrid mobile application using Ionic and Angular within a monorepo, enabling code sharing and modular project organization.',
					'Integrated authentication and database services with Firebase.',
					'Implemented a responsive interface using Bootstrap, HTML, CSS and JavaScript.',
				],
			}
		},
		education2: {
			degree: 'Advanced Program in DevOps and Cloud',
			// specialization: 'Especialización en Ingeniería de Software',
			school: 'International University of La Rioja'
		},
		education: {
			title: 'Education & Certifications',
			degree: 'Computer Engineering',
			specialization: 'Specialization in Software Engineering',
			school: 'Polytechnic University of Valencia'
		},
		projects: {
			title: 'Featured Projects',
			filterAll: 'All',
			descriptions: {
				// dayzMapEditorDescription: "🎮 Procedural map editor for DayZ using Three.js, React3Fiber, Drei and Turf.js. Imports heightmaps (.asc), draws biomes zones with Turf.js and positions the selected structures automatically. Exports to compatible formats with Terrain Builder(.txt).",
				//dayzMapEditorDescription: "🎮 Full-stack system for 3D map editing and procedural generation, designed with a modular architecture using pnpm workspaces and a clear separation between UI, API, and business logic layers.\n\nThe procedural engine is decoupled from infrastructure following hexagonal architecture principles (Core + Geo + Domain), enabling scalability, reusability, and testability.\n\nIt supports heightmap importing, area definition, and automatic asset distribution through geospatial algorithms. Results can be exported to formats compatible with external tools.\n\nStack: Node.js, Express, React, Three.js (React3Fiber & Drei), Turf.js, TypeScript, MongoDB, Mongoose.",
				dayzMapEditorDescription: "🎮 Full-stack web application for 3D map editing and semi-procedural generation for DayZ. Built as a modular monorepo using pnpm workspaces, with a React/Three.js editor, REST API and shared domain/geospatial services.\n\nSupports Esri ASCII Grid heightmap importing, interactive 3D terrain editing, zones and roads, visual asset selection, procedural vegetation using Poisson Disk Sampling, and procedural city generation with roads and buildings.\n\nIncludes Terrain Builder/GIS import and export with coordinate transformations, plus a persistent asset catalogue backed by MongoDB.\n\nStack: TypeScript, React, Three.js, React Three Fiber, Drei, Vite, Tailwind CSS, Node.js, Express, Turf.js, MongoDB, Mongoose, Vitest.",
				myTaskBoard: "🔧 Full-stack Next.js app to manage tasks with CRUD actions over HTTP (GET, POST, PUT, DELETE) plus state management with DB persistence.",
				countryQuiz: "🌍 React app that generates dynamic quizzes from a REST API. Includes state handling, real-time validation, and game-flow control.",
				countryPageWorldRanks: "📊 Web app with a dynamic table and advanced filters using country data. Supports sorting, search, combined filters, and navigation between related countries.",
				timeTrackingDashboard: "⏱️ Responsive dashboard built with JavaScript, Tailwind, HTML, and CSS. Reads data from local JSON and switches between Daily, Weekly, and Monthly views with dynamic updates.",
				restCountriesApi: "🌍 React web app consuming the REST Countries API to list, search, and filter countries by region. Includes details with border navigation and light/dark mode.",
				githubProfile: "🔍 Responsive JavaScript app integrating multiple GitHub REST API endpoints to search users, list repositories, and open repo details in new tabs.",
				simpleCoffeeListing: "☕ React page with a dynamic product list built from reusable components. Includes filters, JSON data loading, and conditional rendering.",
				guessTheWordGame: "🧠 Vanilla JS game with validation logic, attempt tracking, and DOM manipulation. Features random words, auto-focused inputs, and reset on failure.",
				musicPlayer: "🎵 Vanilla JS app to play, pause, and navigate songs. Manages progress and player state via direct DOM manipulation.",
				multistepRegisterForm: "📝 Form with field validations, step-by-step navigation, and state control using plain HTML, CSS, and JavaScript.",
				deviceShopCheckout: "🛒 Store checkout built with HTML and CSS. Responsive design using Flexbox and CSS Grid, validated form, and two-column layout.",
				contactPage: "📬 Contact form with inputs, a select, and responsive layout. Built with pure HTML and CSS, focusing on structure and markup best practices.",
				meetTheTeamSection: "👥 Team presentation component using CSS Grid and relative/absolute positioning. Adaptive design plus semantic HTML structure.",
				businessBlogCard: "📰 Blog card styled with Flexbox and CSS. Semantic structure, overlapping image, and clean look with precise positioning.",
				simpleFeatureSection: "✨ Three responsive cards using nested Flexbox layouts. Semantic HTML and clean CSS with careful typography and spacing.",
				testimonialPage: "💬 Responsive layout using Grid and Flexbox. Includes testimonials, icon lists, and adaptive styling with media queries and polished typography.",
				articleListing: "📝 Article list showing image, title, and date. Built with Flexbox and semantic structure, adapted for multiple screen sizes.",
				joinOurNewsletter: "📧 Subscription form with semantic HTML structure and a styled interface. Uses input, button, and icons in a visually attractive section.",
				minimalBlogCard: "📰 Minimal blog component using HTML structure and CSS styling. Displays image, title, description, and tag in a simple, elegant format.",
				simpleFaq: "❓ Basic FAQ implementation with HTML and CSS, focused on accessibility, keyboard navigation, and clear question/answer layout.",
				contactForm: "📧 Accessible form with real-time validation, screen-reader messages, and full keyboard navigation. Responsive design with visual feedback and success toast.",
				socialLinksProfile: "🔗 Static profile with social links, responsive layout, and hover/focus states for better accessibility and UX.",
				blogPreviewCard: "📝 Static visual component with responsive design and hover/focus effects to enhance interaction and accessibility."
			}
		},
		contact: {
			title: 'Contact',
			description:
				'I am looking for new opportunities as a full-stack developer in a company where I can contribute my skills and continue growing professionally.',
			description2: 'Feel free to reach out if you have any questions.',
			locationLabel: 'Location',
			placeholders: {
				name: 'Your name',
				email: 'Your email',
				subject: 'Subject',
				message: 'Your message'
			},
			submit: 'Send Message',
			status: {
				success: '✅ Your message was sent successfully.',
				error: '❌ There was an error sending your message.',
				network: '❌ Connection error. Please try again later.'
			}
		},
		footer: {
			links: {
				home: 'Home',
				about: 'About',
				experience: 'Experience',
				projects: 'Projects',
				contact: 'Contact'
			}
		}
	}
} as const;
