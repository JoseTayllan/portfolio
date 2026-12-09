# Portfólio — José Tayllan

Portfólio pessoal com Next.js, React e TypeScript, preparado para publicação estática na Vercel.

## Pré-requisitos

- Node.js **20.9.0 ou superior**, com npm instalado.
- Um terminal aberto na pasta do projeto.

Confira as versões instaladas:

```powershell
node --version
npm --version
```

## Instalação

No PowerShell, entre na pasta do projeto e instale as dependências:

```powershell
cd C:\Users\joset\www\Portfolio
npm install
```

## Executar em desenvolvimento

```bash
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador. Para parar o servidor, pressione `Ctrl+C` no terminal.

## Compilar para produção

```powershell
npm run build
```

O comando verifica os tipos, compila o projeto e gera o site estático na pasta `out`. Para visualizar a versão compilada, sirva essa pasta com um servidor HTTP estático, por exemplo:

```powershell
npx serve out
```

O `npx` pode solicitar confirmação para baixar o pacote `serve`. Abra o endereço informado no terminal e pressione `Ctrl+C` para encerrar o servidor.

## Conteúdo

Os projetos e as etapas da seção de trajetória estão em `app/data.ts`. Os textos gerais e links estão em `app/page.tsx`; estilos em `app/styles.css`. A trajetória apresentada descreve o processo de trabalho e não substitui uma linha do tempo profissional. Atualize-a quando cargos, formação e datas forem confirmados.

## Publicação na Vercel

1. Envie o projeto para um repositório Git.
2. Importe o repositório na Vercel e selecione Next.js, caso não seja detectado automaticamente.
3. Use `npm run build` como comando de compilação. A configuração `output: "export"` gera os arquivos estáticos em `out`.
4. Inicie a publicação. Não há variáveis de ambiente obrigatórias.

As fontes do Google são carregadas externamente; o site mantém fontes locais de fallback caso não estejam disponíveis.
