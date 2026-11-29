<div align="center">

# Refund

**O agente que acha o dinheiro que o governo te deve.**

Economia tributária lícita para empresas do Simples Nacional e seus sócios,<br/>
com a conta aberta e o artigo da lei citado em cada centavo.

[**Demo no ar**](https://userefund.com.br/demo) · [**App ao vivo**](https://userefund.com.br/app) · [**Vídeo (3 min)**](#) · [**Motor e testes**](https://userefund.com.br/motor) · [English](README.en.md)

Hack Brasil 2026 · Trilha **Pagamentos & finanças**

</div>

---

## Em 30 segundos

Quem tem empresa no Simples Nacional paga imposto a mais sem saber: receita de exportação misturada com a do mercado interno, pró-labore que deixa a empresa no anexo mais caro, produto monofásico tributado duas vezes. Grandes empresas têm tributarista para achar isso. Os pequenos têm, no máximo, um contador sem tempo para olhar caso a caso.

O **Refund** cruza três fontes:

1. **Dados públicos do CNPJ** (Receita Federal, via bases abertas);
2. **Extratos bancários da empresa e do sócio**, via **Open Finance**;
3. **A lei vigente**, capturada da fonte oficial com data e hash.

Um **motor determinístico** faz todas as contas, em centavos inteiros, e devolve cada economia com o passo a passo e o artigo de lei que a sustenta. A IA só classifica o que as regras não resolveram e escreve a explicação, presa por travas que reprovam qualquer número ou citação que não venha da conta. No fim, **o contador revisa e aprova** antes de qualquer mudança.

> Na persona de demonstração (Marina, dev que exporta software), o Refund encontra **R$ 62.318,92 a menos em imposto nos próximos 12 meses**, todos dentro da lei, cada centavo com a conta e o artigo.

---

## Para os jurados: como avaliar em 5 minutos

Não é preciso instalar nada. Tudo abaixo funciona no navegador, em `https://userefund.com.br`.

### 1. A demonstração guiada (2 min, sem cadastro)

Abra **[userefund.com.br/demo](https://userefund.com.br/demo)** → **Começar com a Marina**.

- Veja a análise rodar: transações organizadas, classificadas e calculadas na hora (o servidor refaz a análise inteira a cada abertura).
- Abra qualquer achado e clique na conta: cada linha mostra a fórmula, os valores e o artigo de lei.
- Mexa no controle de pró-labore: o mesmo motor recalcula no seu navegador.
- Mande o relatório para o "contador" e aprove na outra aba.

### 2. O app de verdade (3 min, sem cadastro até o pagamento)

Abra **[userefund.com.br/app](https://userefund.com.br/app)**.

1. **Digite o CNPJ de uma empresa real do Simples Nacional.** Ele é consultado nas bases públicas da Receita (sem a lista de sócios).
2. Responda as perguntas da trilha (faturamento, funcionários, exportação) e veja a **estimativa**.
3. **Conecte o banco** em "Conectar banco real". A conexão usa o **sandbox da Pluggy** (Open Finance de teste):
   - banco: **Pluggy Bank Business CNPJ**
   - usuário: `user-ok` · senha: `password-ok`
4. Com o extrato conectado, o motor recalcula e mostra os achados com a conta aberta.
5. Em **Desbloquear** ou **Planos**, entre com **Google** (login via WorkOS) e gere um **Pix de teste** (AbacatePay, modo sandbox). O plano muda ao confirmar.

### 3. Onde olhar no código

| Quer ver…                                                        | Vá em                                                                                                                                                         |
| ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| O motor tributário (sem rede, sem banco, sem IA, sem relógio)    | [`packages/engine/src`](packages/engine/src) — regras em [`rules/`](packages/engine/src/rules)                                                                |
| A conferência com exemplos oficiais da Receita                   | [`packages/engine/test/golden`](packages/engine/test/golden)                                                                                                  |
| As travas que impedem a IA de inventar número ou lei             | [`packages/ai/src/guards`](packages/ai/src/guards)                                                                                                            |
| A lista de campos permitidos (nada de sócio, CPF em claro ou IP) | [`packages/sources/src`](packages/sources/src)                                                                                                                |
| A integração Open Finance (Pluggy)                               | [`apps/web/src/server/financial/pluggy.ts`](apps/web/src/server/financial/pluggy.ts) e [`apps/web/src/features/connection`](apps/web/src/features/connection) |
| O pipeline extrato → fatos → motor                               | [`packages/pipeline/src`](packages/pipeline/src)                                                                                                              |
| A integração contínua (7 jobs, todos obrigatórios)               | [`.github/workflows/ci.yml`](.github/workflows/ci.yml)                                                                                                        |

---

## O problema

A tributação de pequenas empresas no Brasil é cheia de escolhas legais que mudam o valor do imposto, mas quase ninguém as aplica:

- A **receita de exportação** tem tratamento próprio no Simples (LC 123/2006, art. 18, § 4º-A). Se for declarada junto com a do mercado interno no PGDAS-D, a empresa paga tributo que não deve.
- O **Fator R** decide se uma empresa de serviços paga pelo Anexo III ou pelo V. Às vezes, aumentar o pró-labore reduz o imposto total (LC 123/2006, art. 18, § 5º-J).
- **Produtos monofásicos** já tiveram PIS e Cofins cobrados na indústria; o revendedor pode excluí-los da base.
- Desde **janeiro de 2026**, dividendos acima de R$ 50 mil por mês da mesma empresa têm retenção na fonte (Lei 15.270/2025), o que muda a conta entre pró-labore e distribuição de lucros.
- E a **reforma tributária** (CBS e IBS a partir de 2027) vai mudar tudo de novo.

O dono da empresa não tem como saber o que se aplica a ele. O contador tem dezenas de clientes e pouco tempo para olhar extrato por extrato. O Refund faz essa leitura e entrega a economia **pronta para o contador aprovar**, com a prova anexada.

---

## Como funciona

```
CNPJ ──► dados públicos da Receita ──┐
                                     ├─► pipeline ──► motor ──► achados com conta + lei ──► contador aprova
Open Finance (PJ + PF) ──► extratos ─┘     │
                                           └─► IA: só classifica o que as regras não resolveram
```

1. **Digite o CNPJ.** O Refund consulta bases públicas da Receita (BrasilAPI e, se ela falhar, outras cinco, uma por vez) e descobre regime, CNAE e atividade. Pelo que a Receita mostra, o motor diz quais regras podem valer.
2. **Conecte as contas da empresa e do sócio.** Open Finance, só leitura. Pró-labore e dividendos ligam as duas contas: sem a pessoa física, a conta fica pela metade.
3. **Veja o valor com a lei.** Cada achado vem com a conta passo a passo, o artigo citado e o grau de certeza: _Confirmado_ (dado do extrato e regra objetiva), _Estimado_ (usa uma premissa que alguém precisa confirmar) ou _Depende de norma_ (tese legal, regulamentação pendente ou decisão do STF).
4. **O contador aprova.** O relatório vai por link para o contador, que revisa, comenta e aprova antes de qualquer mudança.

### As regras do motor

| Código  | Regra                           | O que encontra                                                                                                   |
| ------- | ------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| R01     | Fator R e pró-labore            | Quando aumentar o pró-labore leva a empresa do Anexo V para o III e reduz o imposto total                        |
| R02     | Dividendos acima de R$ 50 mil   | O efeito da retenção de 10% sobre a distribuição de lucros (Lei 15.270/2025)                                     |
| R03     | Limite do Simples e do MEI      | Quanto falta para o teto e o que acontece se passar                                                              |
| R04     | IRPF do sócio                   | O imposto de renda da pessoa física sobre pró-labore e lucros                                                    |
| R05     | Exportação separada             | Receita de exportação declarada junto com a interna no PGDAS-D                                                   |
| R05-REC | Recuperar o que foi pago a mais | O valor pago a mais em PGDAS-D já entregues, para retificar e pedir de volta                                     |
| R06     | Produtos monofásicos            | PIS e Cofins cobrados de novo sobre produto que já pagou na indústria                                            |
| A01     | Despesa pessoal na empresa      | **Alerta de risco**, não economia: gasto pessoal pago pela PJ                                                    |
| A02     | Pró-labore abaixo do mínimo     | **Alerta de risco**: sócio que trabalha na empresa com pró-labore menor que o salário mínimo (ou sem pró-labore) |

Só planejamento **lícito** vira economia. O que é irregular vira **alerta de risco** (A01, A02), nunca sugestão.

---

## Os princípios que não se negociam

**1. A IA não faz conta.** Todo valor sai do motor, que é código puro: sem rede, sem banco, sem IA e sem relógio. A IA só classifica transações que as regras não resolveram. Se essa classificação muda um valor, ela vira uma pergunta para o usuário, nunca é aplicada direto.

**2. Toda citação vem da regra.** O artigo de lei de cada achado é metadado da própria regra, e um teste confere que todo artigo citado existe no acervo de leis do Refund, capturado da fonte oficial com data e hash. A IA escreve a explicação com **lacunas**: números e citações são preenchidos pelo nosso código, e uma trava reprova o texto se aparecer um número ou uma lei que não está na conta. Se reprovar, entra um texto-modelo.

**3. Dinheiro em centavos inteiros.** Nada de `float`. As contas intermediárias usam aritmética decimal exata (`decimal.js`, precisão 34, arredondamento meio para cima). A mesma entrada dá sempre a mesma saída, ao centavo.

**4. Quem decide é o contador.** O Refund mostra a economia com a prova; não age pelo usuário.

**5. Nenhum dado pessoal real na demonstração.** Personas sintéticas, CNPJ de persona que não existe na Receita, Open Finance só em sandbox, CPF só como HMAC, lista de sócios nunca guardada.

---

## O que é real e o que é de teste

|                                   | Real                                                                             | De teste                                                                                                                                      |
| --------------------------------- | -------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| **Motor de cálculo**              | O mesmo código em `/demo` e `/app`, com a conta passo a passo                    | —                                                                                                                                             |
| **Leis e tabelas**                | Alíquotas, faixas e limites de fontes oficiais, com a fonte registrada no código | —                                                                                                                                             |
| **CNPJ em `/app`**                | Consultado em bases públicas da Receita                                          | —                                                                                                                                             |
| **Classificação**                 | Regras determinísticas; a IA só entra no que sobra                               | —                                                                                                                                             |
| **Login**                         | WorkOS AuthKit (Google, Microsoft, GitHub, Apple, código por e-mail)             | Ambiente de staging da WorkOS                                                                                                                 |
| **Pagamento**                     | Fluxo completo de Pix com webhook assinado                                       | AbacatePay em modo sandbox: nenhum dinheiro de verdade                                                                                        |
| **Contas bancárias**              | Integração Open Finance completa (widget, sincronização, webhook)                | Só o sandbox da Pluggy: a janela lista apenas bancos de teste, e uma conexão real feita mesmo assim é apagada na hora, sem copiar nenhum dado |
| **Pessoas e extratos da `/demo`** | —                                                                                | Inventados; o CNPJ da persona não existe na Receita                                                                                           |
| **Ritmo da análise na `/demo`**   | A análise roda de verdade a cada vez                                             | Só o intervalo entre os passos é controlado, para dar tempo de ler                                                                            |
| **IA**                            | No `/app`, quando configurada: classifica e explica, atrás das travas            | Na `/demo` fica desligada: as explicações são textos-modelo com os números do motor                                                           |

---

## Arquitetura

```mermaid
flowchart LR
  subgraph Pessoas
    J[Visitante<br/>/demo]
    D[Dono da PJ + sócio PF<br/>/app]
    C[Contador<br/>link do relatório]
  end
  R[Refund<br/>Next.js 16 na Vercel]
  J --> R
  D --> R
  C --> R
  R -->|Open Finance sandbox| P[Pluggy]
  R -->|CNPJ público| B[BrasilAPI<br/>+ 5 reservas]
  R -->|Selic| S[Banco Central SGS]
  R -->|login| W[WorkOS AuthKit]
  R -->|Pix| A[AbacatePay]
  R -->|classificar e explicar| G[Vercel AI Gateway<br/>Claude]
  P -->|webhook item/* e transactions/*| R
  A -->|webhook de pagamento| R
  R --> DB[(Postgres)]
```

### Monorepo

pnpm workspaces + Turborepo. Fronteiras entre pacotes conferidas por `dependency-cruiser` a cada commit: o motor e o acervo de leis não importam nada do resto do projeto, e o pipeline não faz I/O.

| Pacote                                  | Responsabilidade                                                                              |
| --------------------------------------- | --------------------------------------------------------------------------------------------- |
| [`apps/web`](apps/web)                  | App Next.js 16 (App Router, runtime Node): `/demo`, `/app`, relatório do contador, webhooks   |
| [`@refund/engine`](packages/engine)     | Motor tributário puro: regras, parâmetros da lei, conta passo a passo, centavos inteiros      |
| [`@refund/law`](packages/law)           | Acervo de leis e artigos citados, com fonte, data e hash                                      |
| [`@refund/sources`](packages/sources)   | Fontes externas (Pluggy, CNPJ, Selic) com modo ao vivo e replay, e lista de campos permitidos |
| [`@refund/pipeline`](packages/pipeline) | Normaliza extratos, classifica, monta os fatos e roda o motor                                 |
| [`@refund/ai`](packages/ai)             | Classificação e explicação com travas de número e de citação; texto-modelo de reserva         |
| [`@refund/personas`](packages/personas) | Personas sintéticas, geradas de forma determinística                                          |
| [`@refund/db`](packages/db)             | Esquema Postgres (Drizzle) e repositórios                                                     |

### Stack

| Camada       | Tecnologia                                                                                         |
| ------------ | -------------------------------------------------------------------------------------------------- |
| Linguagem    | TypeScript 6 em modo estrito (`noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`), sem `any` |
| Web          | Next.js 16 (App Router), React 19, Tailwind CSS 4                                                  |
| Dados        | Postgres (Supabase como host), Drizzle ORM; PGlite nos testes                                      |
| Cálculo      | `decimal.js` (precisão 34); `fast-check` para testes de propriedade                                |
| Open Finance | Pluggy (API + Pluggy Connect)                                                                      |
| Login        | WorkOS AuthKit                                                                                     |
| Pagamento    | AbacatePay (Pix)                                                                                   |
| IA           | Vercel AI SDK + AI Gateway, modelo Claude                                                          |
| Qualidade    | Vitest, Playwright (+ axe para acessibilidade), Biome, dependency-cruiser                          |
| Deploy       | Vercel, com deploy automático a partir do `main`                                                   |

---

## Qualidade e testes

O motor é a parte que não pode errar, então é a mais testada. Os números abaixo são contados direto do repositório e publicados em **[/motor](https://userefund.com.br/motor)**:

| Tipo de teste                   | Quantidade | O que garante                                                                                                                             |
| ------------------------------- | ---------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Conferência com fontes oficiais | 39         | O motor refaz exemplos da Receita Federal (manual do PGDAS-D, exemplos da Lei 15.270, tabela do simulador de IR) e chega ao mesmo centavo |
| Casos de referência das regras  | 257        | Valor esperado calculado à mão a partir da lei, inclusive nas fronteiras (Fator R em 27,99% e em 28%)                                     |
| Propriedades                    | 12         | Entradas aleatórias (até 1.000 por teste na CI): imposto nunca negativo, mais receita nunca reduz o DAS, todo valor é centavo inteiro     |
| Invariantes da análise completa | 8          | De ponta a ponta: a soma das economias é igual ao total, sem contar nada duas vezes                                                       |

No projeto inteiro, são **mais de 2.100 testes** de unidade, integração e golden, mais os testes de ponta a ponta com Playwright (demo no desktop e no celular, app com Postgres real, segurança e acessibilidade).

**A integração contínua tem 7 jobs, todos obrigatórios para entrar no `main`:**

1. Qualidade: lint, tipos, fronteiras entre pacotes, convenções
2. Unidade e integração, com cobertura mínima por pacote (motor ≥ 95% das linhas)
3. Motor: golden, invariantes e propriedades
4. Guarda de dados pessoais e segredos
5. Demo com **zero variáveis de ambiente**: build e E2E, falhando se qualquer chamada externa sair
6. E2E do app ao vivo, em replay, contra Postgres 17
7. Verificação final ("CI ok")

### Precisão da classificação

Medida por [`packages/pipeline/test/accuracy.test.ts`](packages/pipeline/test/accuracy.test.ts) contra o gabarito da persona da demonstração (174 transações):

| Critério                                          | Meta                                             | Medido          |
| ------------------------------------------------- | ------------------------------------------------ | --------------- |
| Transações que entram direto, sem pergunta (98)   | ≥ 98% certas                                     | 100% (98 de 98) |
| Transações que viram pergunta para o usuário (76) | sugestão certa, nunca aplicada antes da resposta | 76 de 76        |
| Depois das respostas: todas as 174 transações     | 0 erro                                           | 0 erro          |

**Ressalva honesta:** a persona e o gabarito foram escritos por nós, e as regras foram feitas olhando esse conjunto. O número mede consistência, não a precisão com extratos reais. Um segundo conjunto, com transações ruidosas do sandbox da Pluggy rotuladas à mão, ainda não foi medido.

---

## Segurança e privacidade

- **CPF** nunca é guardado em claro: só um código HMAC e uma máscara (`***.456.789-**`).
- **Lista de sócios** nunca é guardada: os dados do CNPJ passam por uma lista de campos permitidos antes de qualquer cache, log ou gravação.
- **IP** só como HMAC. **Link do contador** só como SHA-256.
- **Identificador da conexão bancária, e-mail do contador** e outros dados sensíveis são cifrados com **AES-256-GCM**.
- **Webhooks** (Pluggy, AbacatePay) só são aceitos com segredo ou assinatura HMAC conferidos antes de qualquer ação.
- **Sessão** em cookie assinado com HMAC-SHA256, `HttpOnly` e só por HTTPS. CSP restritiva, HSTS, proteção contra o site ser aberto dentro de outro.
- **Apagar meus dados** disponível em `/app/conta`, com efeito imediato.

Detalhes em [userefund.com.br/seguranca](https://userefund.com.br/seguranca).

---

## Rodar localmente

Requisitos: **Node 24** e **pnpm 12.18** (sem pnpm? rode `corepack enable`).

```bash
git clone https://github.com/Sataker/refund.git
cd refund
pnpm install
pnpm dev
```

Abra **http://localhost:3000/demo**. Não precisa de nenhuma chave nem arquivo `.env`: a demonstração roda sem banco de dados e sem chamar nenhum serviço externo.

Toda variável de ambiente é opcional. Sem ela, a funcionalidade correspondente se desliga sozinha e o build continua passando. O estado de cada uma aparece em `/api/health`.

### Comandos

```bash
pnpm lint          # Biome
pnpm typecheck     # TypeScript em todos os pacotes
pnpm deps          # fronteiras entre pacotes
pnpm test          # unidade + integração
pnpm test:golden   # motor: oráculos, golden, invariantes, propriedades
pnpm guard         # guarda de dados pessoais
pnpm e2e --project=demo-chromium
```

---

## Decisões de arquitetura

| ADR     | Decisão                                                                   |
| ------- | ------------------------------------------------------------------------- |
| ADR-002 | O motor é puro e a IA não calcula                                         |
| ADR-004 | `/demo` sem banco, com zero variáveis e dados embutidos no build          |
| ADR-005 | Fontes com modo ao vivo e replay, e lista de campos permitidos na entrada |
| ADR-013 | "A lei mudou" grava um alerta e nunca muda um parâmetro sozinha           |
| ADR-016 | Explicações com lacunas: o modelo não escreve dígitos nem citações        |

---

## Limitações conhecidas

- Nesta versão, o motor calcula **só empresas do Simples Nacional**. Lucro Presumido e Lucro Real param na confirmação da empresa, com o motivo explicado.
- O Open Finance roda **só no sandbox** da Pluggy. Conexões com bancos reais são bloqueadas de propósito.
- Login (WorkOS) e pagamento (AbacatePay) estão em **ambiente de teste**.
- Na produção desta versão, a IA, o envio de e-mail e o monitor de mudança de lei estão **desligados**: o app funciona sem eles, com as regras classificando e os textos-modelo explicando.
- O Refund **não é consultoria jurídica nem contábil**. Toda estimativa é informativa e deve ser validada com o contador.

---

## Sobre o projeto

Construído durante o **Hack Brasil 2026** por **Enzo Vaccaro**, com o [Claude Code](https://claude.com/claude-code) orquestrando agentes de desenvolvimento. Todo o código foi escrito a partir de 14/11/2026, neste repositório. O código de terceiros (como o esqueleto gerado pelo `create-next-app`) entrou em commits próprios que citam a origem.

Licença **MIT**: veja [LICENSE](LICENSE).
