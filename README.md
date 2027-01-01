# English Path

Sistema de aprendizado de inglês por atividades, no estilo de um app de lições curtas: você aprende fazendo, erra, recebe a correção na hora e revisa no ritmo certo.

Currículo próprio (A1 → B2) em situações reais — dia a dia e trabalho — com exercícios variados, áudio, fala, repetição espaçada, streak e progresso salvo no aparelho.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS
- Progresso no `localStorage` (sem back-end na v1), com cópia de segurança em JSON
- Conteúdo do currículo em TypeScript puro
- Voz: Web Speech API (síntese para o áudio, reconhecimento para a fala), com gravação como alternativa
- PWA: `manifest.webmanifest` + service worker próprio, sem biblioteca extra

## Método

1. **Produzir, não reconhecer** — toda atividade termina com você montando, digitando ou falando.
2. **Frase inteira, não palavra solta** — blocos prontos (`Can I have…?`, `I'm working on…`).
3. **Revisão espaçada** — o que você erra ou acerta com esforço volta em 1, 3, 7, 16 e 35 dias.
4. **Misturar o já visto** — a lição nova sempre traz itens antigos no meio.
5. **Sessões curtas e diárias** — 3, 10 ou 20 minutos, cabendo no ônibus e no intervalo.
6. **Gramática depois do erro** — a explicação aparece em uma ou duas linhas, na hora da correção.

## Como a revisão espaçada funciona

Cada atividade de uma lição fechada entra na fila com um degrau de 1 a 5. O degrau vira o intervalo até a volta: 1, 3, 7, 16 e 35 dias.

- **Acertou de primeira na lição:** degrau 1, volta amanhã.
- **Acertou na revisão:** sobe um degrau, e o intervalo cresce.
- **Errou, na lição ou na revisão:** volta para o degrau 1, com o lapso somado, e aparece na frente da fila.

A sessão de `/revisao` pega só o que venceu hoje, no máximo 10 itens, e não repete a mesma frase. A trilha mostra o aviso quando há fila, e cada resposta reagenda o próprio item na hora — fechar no meio não perde nada. Tudo fica no `localStorage` (`english-path:progress:v1`), junto com as lições e os dias estudados.

## Cenários de sobrevivência, checkpoint adaptativo e selos

Os **cenários de sobrevivência** (`/sobrevivencia`) são quatro situações reais do A1 — mercado, farmácia, banco e hotel —, cada uma com 12 atividades na ordem de uma conversa: ouvir quem atende, pedir, perguntar o preço, entender a resposta e fechar o diálogo. Eles usam o mesmo motor das lições, com progresso salvo no aparelho, e cada cenário desbloqueia um selo “eu consigo…”.

O **checkpoint adaptativo** (`/checkpoint`) é um checkpoint por unidade que muda com as suas respostas. A base tem oito perguntas, duas de cada lição (incluindo o checkpoint da unidade). Cada erro mostra a explicação e coloca até dois reforços da mesma lição logo depois, de preferência do mesmo tipo de atividade; a sessão não passa de catorze itens. Acertar 70% ou mais das perguntas de base desbloqueia o selo da unidade — mesmo antes de fechar todas as lições. O resultado fica salvo em `checkpoint/adaptativo/<unidade>`; no A2, a chave leva o nível, como `checkpoint/adaptativo/a2/unidade-1`.

Os **selos “eu consigo…”** aparecem em `/progresso` e em `/checkpoint`: são as oito unidades escritas (seis do A1 e duas do A2), quatro dos cenários de sobrevivência e cinco das missões de trabalho. Cada um é uma frase que você consegue dizer numa situação real, como “Eu consigo pedir comida e falar de quantidades.”.

## Trabalho: se apresentar, escrever e participar de reunião

O **Trabalho** (`/trabalho`) tem duas partes, com o mesmo motor das lições.

**Trabalho 1** — três missões com **escrita guiada** no fim:

- **Let me introduce myself** (`apresentar`): nome, cargo, empresa, o que você faz, experiência e contato.
- **Small talk that works** (`small-talk`): abrir com How's it going?, perguntar do fim de semana, reagir e encerrar.
- **A short email that gets an answer** (`email`): assunto, saudação, motivo, pedido com prazo e fechamento.

Cada missão tem 12 atividades (`trabalho/trabalho/<missão>`) que entram na revisão espaçada como qualquer lição. Depois da última atividade, a pessoa cai na **escrita guiada** — também aberta direto em `/trabalho/<missão>/escrita`.

Na escrita, o texto é livre: não há resposta única. O **banco de frases** é separado por etapa (abrir, pedir, reagir, fechar); tocar em “usar” insere a frase no cursor do texto (ou no fim, em uma nova linha), e cada frase tem áudio. O **checklist** é conferido no próprio texto enquanto a pessoa escreve: cada item tem expressões que o app procura (`I'm writing to`, `Could you`, `by Friday`, `Best regards`…), marca o que já entrou e mostra uma dica do que ainda falta. Com o mínimo de palavras, “Conferir escrita” guarda o texto e o resultado em `writings` (`trabalho/trabalho/<missão>/escrita`) e mostra um exemplo parecido para comparar. Dá para editar e conferir de novo; o rascunho fica salvo enquanto se escreve. Atividades feitas e escrita conferida desbloqueiam o selo “Eu consigo…” da missão.

**Trabalho 2** — duas missões de **escuta e fala**, sem escrita no fim:

- **Stand-up in three lines** (`stand-up`): ontem, hoje e bloqueios no daily stand-up.
- **A meeting that moves forward** (`reuniao`): abrir a pauta, pedir a palavra, concordar, discordar com educação e confirmar quem faz o quê.

Essas missões trazem **áudios de reunião** (`meeting`): cada atividade toca um trecho com várias falas, uma depois da outra, com um tom de voz diferente por pessoa; dá para ouvir de novo, ver o que foi dito e responder uma pergunta sobre o trecho. Também há atividades de **falar no microfone** (`speak`), com a comparação palavra por palavra de sempre, e o treino de pronúncia no fim da missão. Atividades feitas desbloqueiam o selo “Eu consigo…” da missão.

As 36 atividades do Trabalho 1 e as 24 do Trabalho 2 entram na revisão espaçada.

## A2: unidade 2 — Plans and invitations

A unidade 2 do A2, **Plans and invitations** (`/curriculo/a2/unidade-2`), trata do futuro e dos convites. São três lições e um checkpoint:

- **I'm going to…** (`licao-1`): planos e intenções com going to, compromissos marcados com o presente contínuo (I'm meeting Ana on Friday) e as palavras de tempo tonight, tomorrow, next week e this weekend.
- **Are you free on Friday?** (`licao-2`): fazer um convite com Would you like to…?, Do you want to…?, Are you free…?, How about…? e Shall we…?, aceitar com I'd love to, That sounds great e Count me in, e combinar dia, hora e lugar.
- **I can't, sorry** (`licao-3`): recusar com educação — agradecer, dizer que não pode com o motivo (have to, already have plans) e sugerir outro dia ou outra data.
- **Checkpoint — Plans and invitations** (`checkpoint`): a unidade inteira em situações de convite, aceitação e recusa.

Cada lição tem 12 atividades e o checkpoint tem 12: 48 no total, todas na revisão espaçada. Cada uma fecha com uma **mensagem de convite** (`invite`): a pessoa escreve um convite, uma resposta que aceita ou uma resposta que recusa, com um checklist ao vivo (a mensagem precisa fazer o convite, dizer o programa, o dia e a hora e pedir resposta — ou aceitar e combinar a hora, ou recusar com motivo e alternativa) e um banco de frases prontas que entram no texto com um toque. Ao conferir, cada item do checklist aparece como ✓ ou ×, com o que faltou e exemplos prontos; se faltar algo, a mensagem fica na tela e a pessoa corrige só o que faltou. A unidade desbloqueia o selo “Eu consigo fazer planos, convidar e aceitar ou recusar um convite.”.

## A2: unidade 1 — What happened?

O A2 abre com a unidade 1, **What happened?** (`/curriculo/a2/unidade-1`), sobre o passado simples. São três lições e um checkpoint:

- **I worked, I went** (`licao-1`): verbos regulares com -ed, irregulares como went, saw, ate, had e bought, e as palavras de tempo yesterday, last night, last week e ago.
- **I didn't go, did you?** (`licao-2`): negativa com didn't + verbo base, pergunta com did + verbo base, respostas curtas e perguntas com what, where e when.
- **First, then, after that** (`licao-3`): conectores para ordenar uma história e because, so e but para ligar ideias.
- **Checkpoint — What happened?** (`checkpoint`): a unidade inteira numa situação só, do começo ao fim.

Cada lição tem 12 atividades e o checkpoint tem 12: 48 no total, todas na revisão espaçada. Cada uma fecha com uma **narrativa em cinco frases** (`narrative`): a pessoa escreve a história linha por linha, com uma pista de palavras em cada linha, e cada frase é corrigida na hora — verde com ✓ na certa, vermelho com × e a forma certa na errada. Quando alguma frase sai errada, as frases ficam na tela e a pessoa corrige só o que faltou. A unidade desbloqueia o selo “Eu consigo contar o que eu fiz ontem e no fim de semana, do começo ao fim.”.

## Progresso, app instalável e publicação

O progresso não sai do aparelho: lições fechadas, dias estudados, acertos de primeira e a fila da revisão ficam no `localStorage`, na chave `english-path:progress:v1`. A tela `/progresso` mostra sequência, lições concluídas, precisão e o que volta em cada um dos próximos dias.

- **Cópia de segurança:** “Baixar cópia” gera um JSON com tudo. “Restaurar cópia” junta o arquivo com o que já existe — não apaga nada, só mantém o melhor de cada lição.
- **Instalar no celular:** o `manifest.webmanifest` e os ícones em `public/icons` deixam o app abrir em tela cheia. No Android, o botão “Instalar no aparelho” aparece quando o navegador libera; no iPhone, use Compartilhar → Adicionar à Tela de Início.
- **Offline:** o service worker (`public/sw.js`) guarda a casca do app — home, trilha, revisão, sobrevivência, trabalho, checkpoint e progresso — e os arquivos estáticos. Depois da primeira visita, as telas abrem sem internet.
- **Publicação:** o site é um app Next.js comum. Na Vercel, importe o repositório, mantenha o preset “Next.js” e publique; não há variável de ambiente para configurar.

## Como é uma sessão

| Modo | Tempo | O que tem |
|---|---|---|
| Revisão rápida | 3 min | 10 itens que estavam para voltar hoje |
| Lição nova | 7–10 min | 12 a 15 atividades de uma situação, com 3 itens antigos misturados |
| Sessão completa | 20 min | revisão + lição nova + tarefa de fala de 30 segundos |

Cada unidade tem 3 lições + 1 checkpoint. O checkpoint usa a unidade em formato de situação, não de prova de gramática.

## Tipos de atividade

Montar a frase com banco de palavras · completar digitando · escolher pelo sentido · ouvir e escrever (ditado) · falar no microfone · ordenar o diálogo · responder em contexto · transformar a frase · escutar um trecho de reunião e responder · escrever uma narrativa em 5 frases · escrever uma mensagem de convite.

Em **escrever uma narrativa em 5 frases** (`narrative`), a pessoa conta uma história curta em cinco linhas, com uma pista de palavras em cada uma. Ao conferir, cada frase é corrigida na hora: a certa fica verde, a errada fica vermelha e mostra a forma certa ao lado. Dá para corrigir só as frases erradas, sem reescrever a história inteira.

Em **escrever uma mensagem de convite** (`invite`), a pessoa escreve livremente um convite, uma resposta que aceita ou uma resposta que recusa, com um checklist ao vivo e um banco de frases prontas. A mensagem só conta como certa quando todos os itens do checklist aparecem no texto; se faltar algum, ele aparece como × com uma dica e com exemplos prontos, e o texto fica na tela para a pessoa corrigir só o que faltou.

Em **escutar um trecho de reunião** (`meeting`), as falas de um trecho de reunião tocam em sequência, com vozes alternadas; você ouve quantas vezes quiser e responde uma pergunta sobre o que foi dito. A transcrição aparece depois de responder — ou na hora, se o navegador não falar em voz alta.

Dois deles são diálogos interativos: em **ordenar o diálogo** (`order`) as falas de uma conversa aparecem embaralhadas e você toca nelas na ordem certa; em **responder em contexto** (`context`) você ouve a fala da outra pessoa e escreve a resposta que vem a seguir.

Em **transformar a frase** (`transform`) — o jogo de transformação — você recebe uma frase de partida e reescreve na forma pedida: afirmativa, negativa ou pergunta. “She was at the station.” na negativa vira “She wasn't at the station.”.

## Escopo

6 unidades por nível (A1, A2, B1, B2), 3 lições + checkpoint por unidade, com ~15 atividades por lição.

Funcionalidades entregues até o dia 24:

1. Motor de atividades com correção imediata e dica
2. Áudio e fala (ditado, escuta de diálogo, microfone)
3. Revisão espaçada com fila diária e retorno dos erros
4. Progresso salvo: streak, XP, meta diária, selos "eu consigo…"
5. Cenários de sobrevivência e missões de trabalho com escrita guiada, áudios de reunião e fala no microfone
6. Checkpoints e teste de nível adaptativo
7. PWA instalável e offline no celular
8. Site publicado, com link público

## Como o projeto é construído

24 dias (4 semanas × 6, com um dia de descanso por semana). Cada dia entrega uma parte do motor e conteúdo novo, em commits próprios.

Dias 1 a 6 e os dias 8 a 15 já estão no ar: base do site, tema, modelo de dados do currículo, as unidades 1 a 4 do A1, a trilha de lições, o áudio — frases lidas pela voz do navegador, ditado e treino de pronúncia pelo microfone —, a revisão espaçada, com fila do dia em `/revisao`, o progresso salvo no aparelho com app instalável e offline, a unidade 5 do A1 com diálogos interativos, a unidade 6 do A1 com o jogo de transformação, os quatro cenários de sobrevivência, o checkpoint adaptativo com os selos “eu consigo…” e o Trabalho 1, com três missões e escrita guiada por checklist e banco de frases, o Trabalho 2, com stand-up e reunião, áudios de reunião e prática de fala no microfone, a unidade 1 do A2, What happened?, com o passado simples e a narrativa em cinco frases com correção imediata, e a unidade 2 do A2, Plans and invitations, com going to, o presente contínuo dos compromissos e a mensagem de convite (escrever, aceitar, recusar). O A1 está completo: seis unidades, 24 lições. O A2 tem duas unidades escritas, oito lições.

### Semana 1 — o motor interativo

| Dia | Conteúdo | Código |
|---|---|---|
| 1 | — | Setup Next+TS+Tailwind, tema, layout, home |
| 2 | A1 · Unidade 1 (to be, pronomes) | Modelo de dados do currículo + páginas de nível, unidade e lição |
| 3 | A1 · Unidade 1 no formato novo + Unidade 2 (rotina, presente simples) | Motor de atividades v1: montar frase, completar digitando, escolher, feedback com dica |
| 4 | A1 · Unidade 3 (casa: there is/are, preposições) | Áudio e fala: voz do navegador, ditado, microfone |
| 5 | A1 · Unidade 4 (comida: pedir, quantidades) | Revisão espaçada: fila do dia, erros voltam, intervalos 1/3/7/16/35 |
| 6 | — | Progresso salvo no aparelho, PWA e deploy na Vercel (link público) |
| 7 | Descanso | — |

### Semana 2 — se virar no dia a dia e no trabalho

| Dia | Conteúdo | Código |
|---|---|---|
| 8 | A1 · Unidade 5 (direções, transporte) | Diálogos interativos: ordenar conversa, responder em contexto |
| 9 | A1 · Unidade 6 (passado e planos) — fecha o A1 | Jogo de transformação: afirmativa ↔ negativa ↔ pergunta |
| 10 | Cenários de sobrevivência (mercado, farmácia, banco, hotel) | Checkpoint adaptativo + selos "eu consigo…" |
| 11 | Trabalho 1: se apresentar, small talk, e-mail curto | Escrita com checklist e banco de frases |
| 12 | Trabalho 2: stand-up e reunião | Escuta de áudios de reunião + fala com microfone |
| 13 | A2 · Unidade 1 (passado simples) | Narrativa em 5 frases com correção imediata |
| 14 | Descanso | — |

### Semana 3 — A2 completo

| Dia | Conteúdo | Código |
|---|---|---|
| 15 | A2 · Unidade 2 (futuro, planos, agendar) | Convites: escrever, aceitar, recusar (atividade `invite` com checklist e banco de frases) |
| 16 | A2 · Unidade 3 (comparar, recomendar, negociar) | Simulação de compra e de serviço |
| 17 | A2 · Unidade 4 (present perfect: experiências) | Mini-entrevista "já fiz / nunca fiz" |
| 18 | A2 · Unidade 5 (pedir, oferecer, reclamar) | Role-play de atendimento e reclamação |
| 19 | A2 · Unidade 6 (conectores, frases longas) | Checkpoint do A2 |
| 20 | Simulação "um dia em inglês": 5 situações encadeadas | Modo desafio com tempo e placar |
| 21 | Descanso | — |

### Semana 4 — B1, publicação e continuidade

| Dia | Conteúdo | Código |
|---|---|---|
| 22 | B1 · Unidade 1 (opinar, concordar, discordar) | Áudios com sotaques diferentes |
| 23 | B1 · Unidade 2 (telefone, vídeo, e-mail profissional) | Teste de nível B1 + revisão de escrita |
| 24 | Fechamento | Painel de progresso, PWA no celular, deploy final e plano dos 90 dias seguintes |

## Prazo realista

Os 24 dias entregam um A2 funcional, com o A1 completo em atividades e o começo do B1, além do app publicado no celular. B2 leva meses (500–600 horas de contato com o idioma); o dia 24 entrega o sistema pronto e o plano de continuidade, não um certificado.

## Fora de escopo (v1)

Back-end próprio, pagamentos, login obrigatório, app nativo, correção por IA, hospedagem paga.

## Publicar na Vercel

1. Abra <https://vercel.com/new> e escolha o repositório `JBtech-cb/english-path`.
2. Mantenha o preset **Next.js**, a pasta raiz e o comando `npm run build`.
3. Clique em **Deploy**. O link sai no formato `english-path-…vercel.app`.

O repositório inclui o `package-lock.json`, então a Vercel instala com `npm ci`. Nenhuma variável de ambiente é necessária: o progresso fica no navegador e não há back-end.
