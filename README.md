# Site Cyan Certificadora Digital — Jaguariúna

Site institucional de página única para a unidade Jaguariúna da Cyan Certificadora Digital.
Endereço oficial: **https://www.cyanjaguariuna.com.br**

Feito com Next.js (App Router), TypeScript e Tailwind CSS 4.

## Onde mudar as informações

Quase tudo fica em **`src/lib/site.ts`**: telefone, WhatsApp, endereço, links do Google,
Instagram, Facebook, responsável pela LGPD e a lista de cidades atendidas.

| O que mudar | Arquivo |
|---|---|
| Telefone, endereço, links, cidades | `src/lib/site.ts` |
| Textos das seções | `src/components/Sections.tsx` |
| Perguntas do assistente | `src/components/Wizard.tsx` |
| Formulário e Política de Privacidade | `src/components/Contact.tsx` e `src/components/Footer.tsx` |
| Cores, espaçamentos e efeitos | `src/app/globals.css` |
| Logo (escuro) | `public/logo-escuro.webp` |
| Logo (claro) | `public/logo-claro.webp` |
| Ícone da aba e imagem de compartilhamento | `src/app/icon.png`, `apple-icon.png`, `opengraph-image.png` |

## Rodar no computador

Precisa do Node.js 20 ou mais recente.

```bash
npm install
npm run dev
```

Abra http://localhost:3000. Para testar a versão final: `npm run build` e depois `npm start`.

## Publicar na Netlify

O projeto **cyanjaguariuna** já está criado na Netlify (https://app.netlify.com/projects/cyanjaguariuna).

1. Envie esta pasta para o repositório https://github.com/andrecarlosalves/cyanjaguariuna
   (pelo site do GitHub: **Add file → Upload files**, arrastando o conteúdo da pasta).
2. Na Netlify, abra o projeto **cyanjaguariuna** e vá em
   **Project configuration → Build & deploy → Continuous deployment → Link repository**.
3. Escolha **GitHub** e o repositório **cyanjaguariuna**. A Netlify reconhece o Next.js sozinha;
   não altere os campos de build. Clique em **Deploy**.
4. Em poucos minutos o site fica no ar em https://cyanjaguariuna.netlify.app.
   A partir daí, toda alteração enviada ao GitHub é publicada automaticamente.

### Ligar o domínio

1. Na Netlify: **Domain management → Add a domain** → `www.cyanjaguariuna.com.br`.
2. A Netlify mostra os registros de DNS. Crie exatamente esses registros no Registro.br
   (área do domínio → **DNS**).
3. Aguarde a propagação (de minutos a algumas horas). O HTTPS é ativado automaticamente.

## Horário sincronizado com o Google

O horário de atendimento do site vem do **Perfil da Empresa no Google**. Quando vocês mudarem
o horário no Google, o site se atualiza sozinho em até 6 horas. O site também mostra
“Aberto agora” ou “Fechado agora”, pelo horário de Brasília.

Enquanto a conexão com o Google não estiver configurada, o site mostra o horário de reserva
(segunda a sexta, 9h às 12h e 13h30 às 17h), definido em `src/lib/hours.ts`.

### Como configurar (uma vez só, cerca de 15 minutos)

1. **Crie um projeto no Google Cloud:** acesse https://console.cloud.google.com, crie um projeto
   (ex.: “Site Cyan”) e ative o faturamento. O Google pede um cartão, mas o uso deste site fica
   dentro da cota gratuita mensal (o site consulta o Google no máximo 4 vezes por dia).
2. **Ative a API:** em “APIs e serviços → Biblioteca”, procure **Places API (New)** e clique em Ativar.
3. **Crie a chave:** em “APIs e serviços → Credenciais”, clique em “Criar credenciais → Chave de API”.
   Depois clique na chave e, em **Restrições de API**, selecione apenas “Places API (New)”.
   A chave fica só no servidor e nunca aparece para os visitantes.
4. **Descubra o ID do local:** abra
   https://developers.google.com/maps/documentation/places/web-service/place-id,
   procure “Cyan Certificadora Digital Jaguariúna” no mapa e copie o **Place ID** (começa com `ChIJ`).
5. **Cadastre na Netlify:** em **Site configuration → Environment variables**, crie:
   - `GOOGLE_PLACES_API_KEY` = a chave do passo 3
   - `GOOGLE_PLACE_ID` = o ID do passo 4
   - `REVALIDATE_SECRET` = uma senha qualquer, inventada por vocês
6. Faça uma nova publicação (**Deploys → Trigger deploy → Deploy project**).

### Atualizar na hora, sem esperar as 6 horas

Depois de mudar o horário no Google (que pode levar alguns minutos para aprovar a alteração),
acesse no navegador:

```
https://www.cyanjaguariuna.com.br/api/revalidar?chave=SUA_SENHA
```

trocando `SUA_SENHA` pelo valor de `REVALIDATE_SECRET`.

Para testar no computador, copie `.env.example` para `.env.local` e preencha os valores.

## Depois de publicar

- Cadastre o site no **Google Search Console** (https://search.google.com/search-console)
  e envie o sitemap: `https://www.cyanjaguariuna.com.br/sitemap.xml`.
- Coloque o link do site no **Perfil da Empresa no Google**, no Instagram e no Facebook.
- Compartilhe o link no WhatsApp para conferir a imagem de prévia.

## O que já está incluído

- SEO local: título, descrição, dados estruturados da empresa (com as cidades atendidas),
  `sitemap.xml`, `robots.txt`, imagem de compartilhamento e ícones.
- Botões de WhatsApp com mensagens diferentes para cada serviço.
- Assistente “Qual certificado eu preciso?”.
- Formulário com validação, máscara de telefone e proteção contra spam, que envia pelo WhatsApp
  e não guarda nenhum dado.
- Horário de atendimento sincronizado com o Google, com aviso “Aberto agora / Fechado agora”.
- Mapa do Google Maps e link para o perfil no Google (avaliações e rota).
- Política de Privacidade (LGPD).
- Efeitos modernos que funcionam só com CSS (animações ligadas à rolagem, borda animada com
  `@property`, `@starting-style`) e transições de tela com a View Transitions API.
  Todos são desligados para quem prefere menos movimento, e navegadores antigos mostram o
  site normalmente.
- Cabeçalhos de segurança configurados em `next.config.ts`.

## Se quiser adicionar o Google Analytics

O site hoje não usa cookies. Se o Analytics for adicionado, a LGPD exige um aviso de cookies
com opção de recusa, e a Política de Privacidade precisa ser atualizada.
