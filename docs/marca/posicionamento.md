# Publishub · posicionamento, nome e voz

O documento de referência da marca: o que a Publishub é, para quem, como os nomes se organizam e como ela fala. Vale para o site, o produto, os e-mails, o README do stillworks e as redes.

*Atualizado em dezembro de 2026: a Publishub se posiciona como **teste de apps feitos com IA num navegador real**. O site vende o que existe hoje (o Publishub Check); a verificação de segurança está em desenvolvimento e a correção no chat está no roadmap, então nenhuma das duas é a mensagem principal. O produto e o MVP estão em [`../produto/proposta-de-valor-e-mvp.md`](../produto/proposta-de-valor-e-mvp.md).*

---

## 1. Em uma frase

**A Publishub testa o app que você criou com IA num navegador real e mostra páginas quebradas, requisições que falham e erros de JavaScript, com a evidência, antes que os seus usuários encontrem.**

A visão de longo prazo é uma plataforma de qualidade e confiabilidade para apps feitos com IA (fluxos com login, segurança, correção). Ela aparece no site só como "em desenvolvimento" ou "roadmap", nunca como algo que já existe.

> *Check that your AI-built app still works, before your users do.*

## 2. O nome e a frase da marca

"Publishub", sozinho, não diz o que o produto faz: lembra "publicar conteúdo". Por isso **o nome nunca aparece sozinho onde a pessoa ainda não conhece a marca** (rodapé, prévias de link, perfis, posts de lançamento, README). Ele vem sempre com a frase:

| Idioma | Frase da marca |
| --- | --- |
| Inglês | **Publishub: check that your AI-built app still works, before your users do.** |
| Português | **Publishub: verifique se o seu app feito com IA continua funcionando, antes dos seus usuários.** |

**O sentido do nome:** *publish* é o momento de publicar, de dar deploy. A Publishub é o ponto de checagem antes, e depois, de cada publicação.

No código, a frase está em `SITE_TAGLINE` (`frontend/src/lib/site.ts`).

## 3. A família de nomes

Um nome por coisa que a pessoa usa. Todos levam "Publishub", menos o motor open source, que já tem nome próprio no npm e no GitHub.

| Nome | O que é | Estado |
| --- | --- | --- |
| **Publishub Check** | O teste grátis (`/check`): abre as páginas públicas num navegador real e lista crashes, requisições que falham e páginas quebradas. Só leitura. | Disponível |
| **Publishub Monitor** | Repete o Check todo dia e manda e-mail só quando aparece um problema novo. Ligado pelo relatório, com confirmação por e-mail. | Beta, grátis |
| **Founding Customers** | Os fluxos críticos (cadastro, login, checkout) testados à mão pelo fundador: a primeira verificação é grátis; depois, uma assinatura mensal opcional com verificação semanal, que inclui o produto automático quando ele lançar. | Disponível, 10 vagas |
| **stillworks** | O motor open source (MIT) por trás da Publishub: CLI e servidor MCP que o próprio dev roda, no terminal ou pelo agente. | Disponível |

Em código (`PRODUCT_NAMES` em `site.ts`). Regras de escrita:
- **Publishub** com P maiúsculo e o resto em minúsculas, nunca "PublisHub" ou "PUBLISHUB".
- **stillworks** sempre em minúsculas, como o pacote no npm. Para apresentar: *"stillworks, o motor open source da Publishub"*.
- Em português, "a Publishub" (a marca, a plataforma). "O Publishub Check" e "o Publishub Monitor" (as ferramentas).

## 4. O problema

Ferramentas como Claude Code, Cursor, Codex, Lovable, Bolt e v0 escrevem código rápido. Mas uma mudança pode compilar, passar no lint e nos testes, e ainda quebrar o cadastro, o login, um formulário ou o checkout, muitas vezes num arquivo que a IA nem devia ter mexido.

Quem decide se a mudança funcionou costuma ser o mesmo agente que a escreveu, e ele sempre diz "pronto". No fim, quem descobre o problema é o usuário.

E tem o que a IA nem tenta fazer: a segurança. Chave secreta no JavaScript, banco sem RLS, rota de admin sem login. Esse é um problema real, mas a Publishub ainda não verifica segurança: enquanto não existir, o site fala dele só como "em desenvolvimento".

**O argumento central:** a verificação precisa ser **independente de quem escreveu o código**, tanto para ver se funciona quanto para ver se está seguro.

## 5. Para quem

- **Principal:** fundadores solo e times pequenos cujo app **já tem usuários pagantes**. Eles perdem dinheiro quando algo quebra.
- **Também:** indie hackers, quem faz vibe coding e quem usa Lovable, Bolt ou v0 sem terminal nem CI.
- **Para o stillworks:** devs que usam Claude Code ou Cursor e preferem rodar no próprio ambiente.

## 6. O que a Publishub não é

- Não é uma auditoria completa de segurança: procura as falhas mais comuns em apps feitos com IA, não todas. Nunca prometa "100% seguro" nem "protegido contra hackers".
- Não testa app de quem não é dono: os testes de segurança só rodam em domínios verificados.
- Não mexe no projeto da pessoa por conta própria: não acessa repositório, servidor nem banco. A pessoa envia o arquivo, recebe ele corrigido (só a parte com problema) e decide se aplica.
- Não substitui testes automatizados: é uma camada externa e independente.
- Não promete "zero bugs", "QA completo" nem "monitoramento 24/7".

## 7. O que existe e o que não existe

| Disponível hoje | Em desenvolvimento | Roadmap |
| --- | --- | --- |
| Publishub Check (páginas públicas, só leitura, e-mail opcional) | Teste automático de fluxos com login (cadastro, login, checkout) | Correção no chat: envia o arquivo, recebe ele corrigido |
| Publishub Monitor (diário, páginas públicas, beta) | Comparação com a última versão que funcionava | Acesso sem login: paga, recebe uma chave e usa |
| Relatório para o agente de IA e "testar de novo" com comparação | Verificação frequente desses fluxos, com alerta só depois de falha repetida | Fluxos mais amplos de qualidade e confiabilidade |
| Verificação manual dos fluxos pelo fundador (Founding Customers) | Verificação das falhas de segurança mais comuns (não é auditoria) | Painel do cliente |
| stillworks (open source) | | |

**Regra:** nunca escreva como se o que está nas colunas "Em desenvolvimento" e "Roadmap" já existisse. Use "em desenvolvimento" ou "no roadmap". A home tem uma seção com essas três colunas (`frontend/src/content/home.tsx`, `status`); mantenha as duas em sincronia.

## 8. Voz

- **Uma pessoa, não uma empresa.** Fale como Valmir ("eu respondo pessoalmente"), não como "nossa equipe".
- **Honesta sobre o estágio.** "Beta", "pré-lançamento", "em desenvolvimento".
- **Concreta.** "Seu cadastro quebrou" em vez de "regressões funcionais".
- **Sem atacar ferramentas.** O problema é de qualquer ferramenta de IA, não de uma.
- **Sem expor ninguém.** Nunca mostre o app, a URL ou o print de outra pessoa sem permissão.

**Mensagem principal do site:** *Não deixe o próximo bug ser descoberto pelo seu usuário.*

## 9. Identidade visual

O "P" em pixel art com a tela `</>` em índigo, Pixelify Sans no nome, Geist no texto e fundo quase preto. Arquivos, cores e regras em [`logo/README.md`](logo/README.md).
