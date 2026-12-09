export const projects = [
  { number: "01", name: "BarberApp API", type: "Agendamento · Backend", description: "API para agendamento em barbearias, com autenticação, controle de horários e regras de negócio.", tags: ["C#", ".NET", "JWT"], url: "https://github.com/JoseTayllan/barberapp-api", symbol: "calendar" },
  { number: "02", name: "Intelligent Document Assistant", type: "Documentos · IA aplicada", description: "Uma exploração de busca semântica em PDFs para consultar documentos em linguagem natural.", tags: ["Python", "FAISS", "RAG"], url: "https://github.com/JoseTayllan/intelligent-document-assistant", symbol: "document" },
  { number: "03", name: "HPM Software", type: "Integração · Automação", description: "Extração de dados de guias hospitalares em PDF e integração com planilhas do Google Sheets.", tags: ["C#", "PDF", "Google Sheets"], url: "https://github.com/JoseTayllan/HPM-Software", symbol: "flow" },
  { number: "04", name: "Banco API", type: "Finanças · Backend", description: "API bancária com FastAPI, autenticação JWT, banco de dados assíncrono e controle de transações.", tags: ["Python", "FastAPI", "JWT"], url: "https://github.com/JoseTayllan/Banco-API-FastAPI", symbol: "bank" },
] as const;

export const journey = [
  { number: "01", title: "Explorar", subtitle: "Fundamentos e estudos.", text: "Investigo ideias e experimento tecnologias para entender possibilidades e fazer escolhas melhores.", icon: "✳" },
  { number: "02", title: "Construir", subtitle: "APIs, dados e automação.", text: "Coloco o conhecimento em prática, transformando problemas em soluções de software.", icon: "◇" },
  { number: "03", title: "Evoluir", subtitle: "Projetos e aprendizado contínuo.", text: "Reviso, aprendo com os desafios e encontro novas formas de melhorar o que construo.", icon: "∞" },
] as const;
