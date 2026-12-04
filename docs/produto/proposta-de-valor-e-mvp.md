# Publishub · proposta de valor e MVP

O documento de referência do produto: o que a Publishub resolve, como a pessoa usa e o que o MVP precisa ter. Quem for construir o MVP (pessoa ou agente de IA) começa por aqui.

*Criado em dezembro de 2026. Complementa [`../marca/posicionamento.md`](../marca/posicionamento.md), que cuida do nome e da voz.*

> **Estado (dezembro de 2026):** este documento descreve a visão do produto completo. Hoje só existe o pilar "Funciona?" para páginas públicas (Publishub Check e Monitor) e a verificação manual pelo fundador. O pilar "Está seguro?" está **em desenvolvimento**; a correção no chat e o acesso sem login estão **no roadmap**. O site vende o que existe e mostra o resto marcado (ver a seção 7 de [`../marca/posicionamento.md`](../marca/posicionamento.md)).

---

## 1. Em uma frase

**A Publishub verifica se o app que você criou com IA continua funcionando e se ele está deixando os dados dos seus usuários expostos, e corrige o código, mexendo só na parte com problema.**

São dois problemas do mesmo app, vistos de fora, num navegador real:

| Pilar | A pergunta que responde | Exemplo |
| --- | --- | --- |
| **Funciona?** | "Alguma coisa quebrou no meu app?" | O checkout parou de funcionar depois da última mudança da IA. |
| **Está seguro?** | "Qualquer pessoa consegue ver ou mexer nos dados dos meus usuários?" | A tabela de usuários do Supabase pode ser lida por qualquer pessoa porque o RLS está desligado. |

## 2. O problema

A IA escreve o essencial para o app funcionar na tela, mas costuma pular o que não aparece na tela: a segurança. Os erros se repetem de app para app:

- chave secreta (Supabase `service_role`, OpenAI, Stripe) dentro do JavaScript que vai para o navegador;
- banco sem regra de acesso (RLS desligado ou política aberta), e qualquer um lê a tabela de usuários;
- rota de admin ou de API que responde sem login;
- arquivos que nunca deviam estar públicos (`.env`, `.git`, source maps);
- falta de cabeçalhos básicos de segurança (HTTPS forçado, CSP, proteção contra iframe).

E, do outro lado, o problema que a Publishub já resolvia: a mudança compila, passa nos testes e quebra o cadastro, o login ou o pagamento.

Quem paga a conta nos dois casos é o usuário final: ou não consegue usar o app, ou tem os dados expostos.

## 3. Para quem

O mesmo público de [`posicionamento.md`](../marca/posicionamento.md#5-para-quem): quem cria apps com Lovable, Bolt, v0, Cursor, Claude Code e parecidos, principalmente quem **já tem usuários** (e, portanto, dados de terceiros e dinheiro em jogo).

## 4. Como a pessoa usa (o fluxo do MVP)

Sem conta, sem senha, sem cadastro. A referência é a Mullvad: você paga, recebe uma chave de acesso e usa.

```text
1. Escolhe o plano
2. Paga                       → Pix ou cartão, na hora
3. Recebe a chave de acesso   → mostrada uma vez na tela ("guarde isso")
4. Cola o link do app
5. Prova que o app é dela     → registro TXT no DNS ou arquivo em /.well-known/
6. Recebe o relatório         → o que quebrou + o que está exposto
7. Corrige no chat            → envia o arquivo do código com o problema e recebe ele corrigido
8. Testa de novo              → compara com a rodada anterior (corrigido, continua, novo)
```

### Regras do fluxo

- **Sem login.** A chave de acesso é a única credencial. Ela é longa e aleatória, e o banco guarda **só o hash** (o mesmo padrão do `delete_token_hash` do Publishub Check). A pessoa pode gerar uma chave nova e invalidar a antiga.
- **Plano e pagamento antes do uso.** Como não há login, o pagamento é o que dá acesso: a pessoa escolhe o plano, paga e só então recebe a chave. Nada de período grátis no produto pago. O Publishub Check grátis continua existindo como porta de entrada.
- **E-mail opcional.** Só se a pessoa quiser receber a chave ou os alertas por e-mail. A lista de espera usa e-mail porque é só para avisar do lançamento; ela não vira conta.
- **Dados mínimos.** Guardar só o necessário para entregar o serviço: hash da chave, domínio verificado, resultados. Menos dado guardado é menos dado para vazar, e menos obrigação com a LGPD.
- **Verificação de domínio é obrigatória** antes de qualquer teste de segurança. Sem ela, qualquer um poderia pagar para escanear o app de outra pessoa. Testar app sem autorização do dono é ilegal, e "só testamos apps verificados" também é argumento de venda.

### Corrigir no chat: enviar o arquivo e receber ele corrigido

A pessoa não precisa entender de segurança nem de testes. Depois do relatório:

1. **Envia o arquivo** do código onde está o problema (qualquer linguagem). O relatório indica qual arquivo procurar sempre que der.
2. **Conversa no chat** da Publishub, que já conhece o problema do relatório.
3. **Recebe o arquivo corrigido**, com as mudanças marcadas (o que saiu e o que entrou) e uma explicação curta de cada uma.
4. **Aplica** no próprio projeto e roda o teste de novo.

Regras da correção:

- **Mexe só na parte com problema.** A correção é a menor mudança possível que resolve aquele problema. Não reescreve o arquivo, não renomeia, não "melhora" o resto. O objetivo é não quebrar nada que já funciona.
- **Sempre mostra o que mudou antes de a pessoa aplicar.** Nada é aplicado sem ela ver.
- **A Publishub nunca acessa o repositório, o servidor nem o banco da pessoa.** Ela só vê o arquivo que a pessoa enviou, naquela conversa.
- **Depois de aplicar, testar de novo.** A própria Publishub roda a verificação outra vez e mostra se o problema sumiu e se nada novo quebrou. É essa checagem que segura o risco de uma correção feita por IA.

Regras para o código enviado (é o dado mais sensível do produto):

- **Não guardar o código.** O arquivo vive só durante a conversa e é apagado ao final (ou num prazo curto e informado, como 24 horas). Nunca é usado para treinar modelo.
- **Avisar sobre segredos.** Se o arquivo enviado tiver uma chave ou senha, a Publishub avisa na hora, não repete a chave na resposta e recomenda trocar a chave, porque ela já estava exposta.
- **Dizer quem processa.** Se a correção usa um modelo de IA de terceiros (por exemplo, a API da Anthropic ou da OpenAI), a política de privacidade diz isso claramente.
- **Limites claros:** tamanho máximo de arquivo e de arquivos por conversa, para manter o custo do plano sob controle.

## 5. O que entra no MVP

### Pilar "Funciona?" (já existe em parte)

- O que o Publishub Check já faz: páginas públicas, crashes, requisições que falham, links quebrados, celular.
- Jornadas com login (cadastro, login, checkout), usando o motor do [stillworks](https://github.com/valmirjunior2109-spec/stillworks), configuradas à mão pelo fundador no começo.

### Pilar "Está seguro?" (novo)

Só verificações **passivas e de leitura**, feitas de fora, depois da verificação de domínio:

| Verificação | Como |
| --- | --- |
| Chaves secretas expostas | Procurar padrões de chaves secretas no JavaScript e no HTML entregues ao navegador. |
| Banco aberto (Supabase) | Com a chave pública (anon) que o próprio app expõe, tentar **ler** as tabelas. Reportar só que a tabela está aberta e quantas linhas dá para ler, **nunca guardar os dados**. |
| Rotas sem proteção | Requisições `GET` a rotas de admin e de API comuns, sem login. |
| Arquivos expostos | `/.env`, `/.git/config`, source maps e parecidos. |
| Cabeçalhos e HTTPS | HSTS, CSP, X-Frame-Options, cookies sem `Secure`/`HttpOnly`. |

**Fora do MVP:** qualquer teste que escreva, apague ou envie dados (por exemplo, testar se o webhook de pagamento aceita requisição falsa), teste de força bruta, varredura de portas. Se entrar um dia, só com autorização explícita para cada teste.

### O que a Publishub promete e o que não promete

- **Promete:** "encontramos as falhas mais comuns em apps feitos com IA e mostramos como corrigir".
- **Promete na correção:** "corrigimos o problema apontado mexendo só no necessário, e testamos de novo". Não promete que a correção nunca vai precisar de ajuste.
- **Não promete:** "seu app está 100% seguro", "protegido contra hackers", "auditoria completa". Nenhuma ferramenta garante isso, e prometer cria responsabilidade se o app vazar depois.
- Todo relatório de segurança termina com a frase: *"Este relatório cobre as verificações listadas acima. Não é uma auditoria completa de segurança."*

## 6. Decisões em aberto

| Decisão | Opções | Observação |
| --- | --- | --- |
| Gateway de pagamento | Stripe (já integrado) com Pix, ou um gateway brasileiro | Conferir se a conta Stripe atual aceita Pix e se o gateway exige CPF ou e-mail do pagador, porque isso afeta a promessa de "sem dados". |
| Recuperar chave perdida | Sem recuperação (modelo Mullvad) ou por e-mail opcional | Recomendado: e-mail opcional. |
| Entrega do relatório recorrente | Só no painel (com a chave) ou também por e-mail | Sem nenhum canal, a pessoa esquece que paga e cancela. |
| Preço | A definir | Validar com os 10 Founding Customers antes de fixar. |
| Limite de uso do chat | Por número de correções, de arquivos ou de mensagens por mês | Cada correção custa chamada de modelo de IA; o limite precisa caber no preço do plano. |
| Qual pilar vende mais | "Funciona?" ou "Está seguro?" | Decidido por enquanto: o site vende "Funciona?" (o que existe). Quando a verificação de segurança existir, testar as duas mensagens e deixar os números decidirem. |

## 7. Construção em público

A jornada de construir a Publishub é documentada em público: o que foi lançado, os números (incluindo os ruins, como os 68 cadastros e 0 vendas), o que deu errado e o que mudou. Regras:

- Números reais, nunca arredondados para cima.
- Nunca mostrar o app, a URL, o print ou a falha de segurança de um cliente sem permissão por escrito. Falha de segurança de um app real só aparece **depois de corrigida** e com o dono autorizando.
- Conteúdo educativo sobre as falhas comuns (como a do RLS do Supabase) é o principal canal: ensina, prova que o problema existe e leva para o Publishub Check grátis.
