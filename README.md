# Lidia TV Box

Landing page da **Lidia TV Box**, serviço de venda, configuração e instalação de TV box e aplicativo de canais, com atendimento a domicílio em Coronel Fabriciano-MG, Ipatinga e Timóteo.

O site é pensado para ficar no link da bio do Instagram. Ele apresenta o que a Lidia oferece e leva o visitante para o WhatsApp.

## O que tem no site

- Apresentação do app de canais, filmes, séries, esportes e jogos
- Planos (Mensal, Trimestral, Semestral e Anual) e teste grátis de 3 dias
- TV boxes: MXQ Pro 4K, TX9 e UniTV
- Atendimento a domicílio e formas de pagamento
- Quem é a Lidia
- Botões de WhatsApp com mensagem pronta para cada plano e aparelho

## Tecnologias

HTML, CSS e JavaScript puros, sem frameworks e sem etapa de build.

## Estrutura do projeto

```
/
├── index.html
├── style.css
├── script.js
├── README.md
└── images/
    ├── favicon.png
    ├── logos/      # logos dos serviços (Netflix, Globoplay etc.)
    └── tema/       # fotos temáticas (TV, família, sala)
```

> Se a estrutura do seu projeto for diferente, atualize este bloco.

## Como abrir no computador

1. Baixe ou copie a pasta do projeto.
2. Dê dois cliques no `index.html` para abrir no navegador.

## Como editar

**Número de WhatsApp, Instagram e mensagem padrão**
Estão no topo do arquivo `script.js`, nas constantes de configuração.

```js
const WHATSAPP = "5531988426384";
const INSTAGRAM = "https://www.instagram.com/lidiasouza5584";
```

**Preços e planos**
Edite os valores na seção de planos do `index.html`.

| Plano | Valor |
|---|---|
| Mensal (1 mês) | R$ 30,00 |
| Trimestral (3 meses) | R$ 80,00 |
| Semestral (6 meses) | R$ 140,00 |
| Anual (1 ano) | R$ 260,00 |

**Fotos**
Substitua os arquivos na pasta `images/` mantendo os mesmos nomes. Prefira imagens leves (até cerca de 200 KB) em JPG, PNG ou WebP.

**Logos dos serviços**
Coloque o arquivo (SVG ou PNG com fundo transparente) em `images/logos/` e adicione-o na faixa de logos do `index.html`.

**Favicon**
O ícone fica em `images/favicon.png` e é chamado no `<head>` do `index.html`:

```html
<link rel="icon" type="image/png" href="images/favicon.png">
<link rel="apple-touch-icon" href="images/favicon.png">
```

## Como publicar (grátis)

Qualquer hospedagem estática funciona:

- **Netlify**: acesse app.netlify.com/drop e arraste a pasta do projeto.
- **Cloudflare Pages** ou **Vercel**: crie um projeto e envie a pasta.
- **GitHub Pages**: suba o projeto em um repositório e ative o Pages.

Depois de publicar, copie o link e coloque na bio do Instagram.

## Antes de publicar, confira

- [ ] Número de WhatsApp correto e botões abrindo a conversa
- [ ] Todas as imagens aparecendo (sem imagem quebrada)
- [ ] Site testado no celular
- [ ] Informações do teste grátis e da UniTV (vitalícia, sem mensalidade) confirmadas com a Lidia
- [ ] Favicon aparecendo na aba do navegador

## Créditos e avisos

- Marcas e logos de serviços (Netflix, Globoplay, Prime Video etc.) pertencem aos seus respectivos donos. Este site não tem vínculo oficial com elas.
- Fotos de bancos de imagens: [liste aqui a origem e a licença de cada foto, ex.: Unsplash, Pexels].

## Contato

- WhatsApp: (31) 98842-6384
- Instagram: [@lidiasouza5584](https://www.instagram.com/lidiasouza5584)

© Lidia TV Box
