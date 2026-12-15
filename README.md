# Alanis Cruz | Product Designer — Portfólio

Réplica fiel em **HTML, CSS e JavaScript puro** do portfólio [alaniscruz.framer.website](https://alaniscruz.framer.website/), pronta para edição no VS Code e publicação no GitHub Pages, Vercel ou Netlify.

## Estrutura do Projeto

- `index.html` — Página inicial (Hero, faixa geométrica, Projetos selecionados, Sobre mim / Experiências / Formação, Depoimentos e Contato)
- `contestacoes.html` — Case **Simplificação das Contestações Pendentes**
- `dotds.html` — Case **Criação da v.2 de um Design System escalável (DotDS)**
- `flutour.html` — Case **Conexão entre turistas e o Norte Fluminense (FluTour / HackAçu)**
- `css/style.css` — Tokens de cor, tipografia (`Montserrat`), responsividade e estilos
- `js/main.js` — Abas interativas, carrossel de depoimentos, cópia de e-mail com toast e menu mobile

## Como abrir no VS Code

1. Abra o VS Code e clique em **File → Open Folder...** selecionando esta pasta (`alanis-portfolio`).
2. Para visualizar ao vivo, clique duas vezes em `index.html` ou use a extensão **Live Server** no VS Code.

## Links para personalizar

No rodapé de `index.html`, `contestacoes.html`, `dotds.html` e `flutour.html`, atualize os `href` dos cartões:
- **Linkedin**: substitua `https://www.linkedin.com/` pela URL do seu perfil.
- **Currículo**: substitua o `mailto:` pelo link direto do seu currículo no Google Drive ou um arquivo `curriculo.pdf`.

## Como publicar no GitHub (GitHub Pages)

1. Crie um repositório novo no GitHub (ex: `portfolio`).
2. No terminal do VS Code, rode:
   ```bash
   git remote add origin https://github.com/SEU-USUARIO/portfolio.git
   git branch -M main
   git push -u origin main
   ```
3. No GitHub, vá em **Settings → Pages → Branch: `main` / `/ (root)` → Save**. Em poucos minutos o site estará no ar!
