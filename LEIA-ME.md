# Alerta AVC (PWA)

Aplicativo web instalável que guia o reconhecimento dos sinais de AVC pelo BE-FAST e orienta a ligar para o 192. Feito só com HTML, JavaScript e Tailwind CSS (já compilado em `site/styles.css`). Funciona sem internet depois da primeira visita.

## Pastas

- `site/`: o aplicativo pronto. É esta pasta que vai para a internet.
  - `index.html`: página principal
  - `app.js`: telas, ilustrações, voz, cronômetro e cartão do socorrista
  - `styles.css`: Tailwind compilado
  - `manifest.webmanifest`: nome, cores e ícones para instalar na tela inicial
  - `sw.js`: service worker (guarda o app para uso sem internet)
  - `icons/`: ícones do aplicativo
- `desenvolvimento/`: arquivos para recompilar o CSS se você mudar as classes do Tailwind.

## Como publicar (precisa de HTTPS)

Um PWA só instala e funciona sem internet quando está num endereço com HTTPS. Opções gratuitas:

1. **Netlify Drop** (mais simples): entre em app.netlify.com/drop e arraste a pasta `site`. Ele gera um endereço na hora.
2. **GitHub Pages**: crie um repositório, envie o conteúdo da pasta `site` e ative o Pages nas configurações.
3. **Vercel** ou **Cloudflare Pages**: também aceitam a pasta `site` como site estático.

Depois de publicar, gere o QR code com o endereço final para o banner.

## Como testar no computador

Abrir o `index.html` com dois cliques funciona para ver as telas, mas o modo sem internet e a instalação só funcionam num servidor. Para testar localmente, dentro da pasta `site`:

    python3 -m http.server 8000

e abra http://localhost:8000.

## Como atualizar

1. Edite os textos em `site/app.js` (o objeto `T` tem as telas; `TESTE`, `EXTRAS`, `ESPERA` e `FALA` têm o conteúdo).
2. Se usar classes novas do Tailwind, recompile o CSS: na pasta `desenvolvimento`, rode `npm install` uma vez e depois `npm run css`.
3. Em `site/sw.js`, troque `alerta-avc-v1` por `alerta-avc-v2` (e assim por diante). Sem isso, quem já instalou continua vendo a versão antiga.
4. Publique a pasta `site` de novo.

## Observações

- A voz procura uma voz feminina em português instalada no celular. Se não houver, usa a voz padrão do aparelho.
- Os "Meus dados de saúde" e o atendimento em andamento ficam salvos só no próprio celular.
- O aplicativo ainda não coleta dados de uso. Essa função só deve ser incluída depois da aprovação do Comitê de Ética.
