# Site — Igor Sergio dos Reis (perito contador e assistente técnico)

Site de página única, em português do Brasil, desenvolvido **primeiro para a tela do celular**.

## Estrutura

```
index.html      → página única com todas as seções
css/styles.css  → identidade visual (azul-noite, azul-profundo, latão, azul-gelo)
js/main.js      → menu, animações discretas e medição de cliques no WhatsApp
```

Não há etapa de build: basta abrir `index.html` no navegador.

## Como visualizar

- Abrindo o arquivo `index.html` diretamente, ou
- Com um servidor local na pasta do projeto (ex.: `http://localhost:8765`).

## Seções (ordem da página)

1. Abertura — título, qualificação e faixa de prazo (art. 465, § 1º, do CPC)
2. Para advogados
3. Serviços — perito do juízo, assistente técnico, trabalhos extrajudiciais e áreas de atuação
4. Como trabalho — 6 etapas
5. Sobre — foto, formação, cadastro no TJSP e registro CRC SP315012
6. Conteúdos — estado vazio, pronto para receber artigos e vídeos
7. Dúvidas frequentes
8. Contato e rodapé — inclui aviso de privacidade (LGPD)

## Botões do WhatsApp

Todos os 14 botões usam o mesmo número e a mesma mensagem pré-preenchida:

`https://wa.me/5511914979665?text=Olá, Igor. Sou advogado(a) e gostaria de falar sobre uma perícia.`

## Medição de cliques

Cada link do WhatsApp tem um atributo `data-clique` com o nome da seção
(ex.: `abertura`, `servico-perito`, `flutuante`). Ao clicar, o site empurra o evento
para `window.dataLayer` e, se o `gtag` estiver carregado, envia
`clique_whatsapp` com a dimensão `secao`. Para ligar a medição, basta incluir a
etiqueta de análise (ex.: GA4) antes do `js/main.js`.

## Publicação

- Publicar com **HTTPS** (exige certificado no provedor de hospedagem).
- Domínio ainda não definido — nada foi presumido no código.
- Os textos e a seção de conteúdos são HTML puro: podem ser editados no painel do
  provedor ou em qualquer editor de texto sem alterar o comportamento do site.

## Conteúdo que depende de arquivo externo (não foi criado aqui)

- [ ] **Foto profissional** — há um espaço reservado em "Sobre"; usar o retrato sem
      os textos da arte (ficam ilegíveis no celular).
- [ ] **Roteiro para formular quesitos contábeis** — enquanto o arquivo não for
      fornecido, o material não é oferecido no site.
- [ ] **Artigos e vídeos** — a seção "Conteúdos" está com estado vazio; os cards e o
      botão "Ler ou assistir" entram quando os primeiros conteúdos existirem.
- [ ] **Perfil no Instagram** — nenhum endereço foi inventado; incluir o link quando
      for informado.

## Regras editoriais seguidas

- Nenhum dado inventado: sem clientes, depoimentos, números, prazos de experiência,
  preços nem domínio.
- O site não promete resultado, não anuncia preço promocional, não compara colegas e
  não usa brasão ou logotipo do Tribunal de Justiça.
- Metas, pendências, etapas e observações internas do PRD ficam fora do site.
- Antes de publicar, confirmar a redação vigente da publicidade contábil aplicável
  junto ao CFC/conselho de classe.
