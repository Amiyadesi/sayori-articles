---
title: "Você comprou o Google AI Pro, não o Gemini Pro"
published: 2026-12-15
created: 2026-12-15
updated: 2026-12-15
lastEdited: 2026-12-15
updateCount: 0
description: "Garanti o plano na Black Friday — do combo Neon-Dragão, GPU grátis e 10 dólares mensais em créditos de API até fazer a IA pedir servidores na nuvem sozinha, veja quantos benefícios do Google AI Pro comprado na Black Friday ainda estão sem uso"
image: ""
tags:
  - Google
  - Gemini
category: "Tutoriais"
draft: false
alias: ""
lang: pt-BR
translationKey: posts/google-pro-intro/google-pro-intro
---
# Como tudo começou

Aproveitei a Black Friday para assinar o plano anual do Google AI Pro pela metade do preço, e finalmente garanti um acesso estável a longo prazo.

Só que notei que muita gente ao meu redor que compra o Google AI Pro usa só o chat do Gemini na web e no app, além do AGY para escrever scripts. Por isso, resolvi listar os verdadeiros benefícios do Google AI Pro para ninguém desperdiçar a assinatura.

Afinal, estamos falando do Google, né? A maior gigante de tecnologia que não ficou para trás nem na era da internet móvel nem agora na era da IA — e o que você comprou foi o Google AI Pro, não o Gemini Pro (brincadeira).

Claro, no fim das contas tudo depende de você realmente precisar dessas coisas. O objetivo é que os benefícios sirvam a você, e não você virar refém das cotas (risos).

O texto abaixo é um retrato dos benefícios em 15 de dezembro de 2026. Regiões, contas e planos de assinatura podem variar, e as cotas e preços também podem mudar; consulte sempre as informações exibidas na sua conta e a documentação oficial. Os trechos identificados como experiência pessoal, estimativas da comunidade ou pontos ainda não verificados não representam promessas oficiais.
# Conhecendo os benefícios

## Gemini Web && Antigravity

Esses dois todo mundo já conhece bem (risos). Na versão web dá para gerar imagens (Nano Banana 3), criar vídeos, fazer Deep Research e por aí vai. Além disso, há também o Flow, voltado para geração de vídeos, e o Gemini Notebook (antigo NotebookLM), para organizar materiais.

- [Gemini](https://gemini.google.com/)
- [Antigravity](https://antigravity.google/)

Vamos falar brevemente sobre as cotas.

Atualmente, o Gemini usa um sistema de cotas baseado no consumo real de computação, com uma cota que renova a cada 5 horas e um limite total semanal. Essa cota até que é bem generosa, tanto que tem gente tentando conectar a versão web via MCP e ferramentas locais para usar como ambiente de desenvolvimento reserva (brincadeira).

Quanto ao Antigravity — que o pessoal costuma chamar de AGY —, ele também tem cota de 5 horas e cota semanal. Além dos modelos próprios do Google, dá para usar outros modelos como o Claude, mas a cota é minúscula, praticamente só um brinde: convertendo por alto o limite semanal do Claude Opus em consumo de API, dá algo em torno de 5 dólares.

Segundo testes de alguns usuários da comunidade, a cota semanal do Pro equivale a cerca de 3 ciclos completos da cota de 5 horas; isso é apenas uma estimativa não oficial, então confira sempre os limites exatos na página da sua conta.

No meu uso prático no CLI, eu basicamente vou de combo Neon-Dragão (brincadeira): o Gemini Neon comandando o GPT Sol/Astra. É só pedir para o agy cli chamar o codex cli para implementar que ele mesmo abre e acompanha tudo, ou então dá para pedir para ele ajustar o próprio modo de orquestração, deixando o Gemini como orquestrador e o GPT como executor, algo nessa linha.

O uso oficial permite chamar o Antigravity CLI sem modificações por meio de interfaces suportadas, mas proíbe modificar ou contornar o runtime, usá-lo como proxy para modelos de terceiros ou compartilhar benefícios pessoais. Antes de testar qualquer orquestração, consulte o [FAQ oficial](https://antigravity.google/docs/faq/) para evitar violar os termos de uso.

Antes da era 6.3, essa combinação funcionava muito bem e ainda economizava bastante cota; depois que o grandioso 6.3 chegou, nem precisa mais de toda essa gambiarra (brincadeira).

Já deixar o próprio Neon mexer no código... na verdade, ele não manda muito bem em frontend, não. Tentei fazer cenas de jogo com ele e, comparado ao rigor do GPT, ele realmente tende a cometer mais errinhos bobos.

Por isso, ainda prefiro usá-lo para tarefas mais abertas e exploratórias, como um parceiro de criatividade e estética.

### Benefício de clientes de terceiros no plano Ultra

Aliás, o Google finalmente liberou para os assinantes Ultra o acesso aos benefícios da assinatura em clientes de terceiros: agora dá para fazer login direto com a conta Google em clientes compatíveis como Hermes, OpenClaw e OpenCode para usar o Gemini.

Antes, usar proxy reverso fazia perder o acesso ao AGY com muita facilidade — na primeira vez ainda dava para pedir desculpas e recuperar, mas na segunda era banimento permanente.

É muito bom ver isso finalmente liberado de forma oficial, e o próprio AGY também vem melhorando constantemente. Que raiva, quando será que isso desce para o Pro, hein? (brincadeira)

[FAQ oficial do Antigravity](https://antigravity.google/docs/faq/)

## Google Colab && Kaggle

Agora chegamos à parte que acho que muita gente assinou e nunca nem encostou.

- [Google Colab](https://colab.research.google.com/)
- [Kaggle](https://www.kaggle.com/)

Ambos são plataformas de computação em nuvem do Google onde você pode rodar código Python direto no navegador e aproveitar o poder de processamento das GPUs e TPUs oferecidas pelo Google.

Em resumo: se a placa de vídeo do seu computador não dá conta, ou se você não quer deixar sua máquina rodando algo pesado sem parar, vale a pena jogar a tarefa para rodar aqui.

### Google Colab

Em setembro de 2026, o Google integrou os benefícios pagos do Colab às assinaturas do Google AI. Atualmente, as cotas de cada plano são as seguintes:

|Assinatura|Unidades de computação mensais|
|---|---|
|Google AI Plus|50 CU|
|Google AI Pro|200 CU|
|Google AI Ultra|2000 CU|

CU significa Compute Unit (unidade de computação). Cada GPU consome uma quantidade diferente de CU por hora, então esses 200 CU não equivalem a 200 horas.

Você pode conferir a taxa exata de consumo por hora depois de conectar ao ambiente de execução.

Por exemplo, se um ambiente consome 2 CU por hora, então 200 CU equivalem a 100 horas de execução.

E para que usar isso? Há um monte de possibilidades:

- Rodar modelos open source que o computador local não aguenta
- Treinar LoRA
- Rodar o Whisper para reconhecimento de voz e geração de legendas
- Usar o Qwen-TTS para síntese de voz
- Treinar modelos de timbre de voz RVC
- Usar o MinerU para extrair e analisar documentos PDF complexos
- Usar o ComfyUI para gerar imagens na nuvem
- Fazer experimentos de machine learning
    

Ultimamente tenho mexido bastante com TTS e RVC, então esse poder de computação tem sido bem útil para mim.

Por exemplo, gerar o timbre que eu quero com o Qwen-TTS, depois treinar um modelo de timbre no RVC e, por fim, usar conversão de voz para conseguir uma entonação e um ritmo muito mais controláveis — esse é um fluxo que venho testando ultimamente.

Além disso, para quem só precisa de GPU de vez em quando, usar o poder de processamento que já vem na assinatura é obviamente muito mais prático do que alugar um servidor ou fazer upgrade na placa de vídeo.

### Deixe a IA controlar o Colab para você

Claro, ter que abrir o navegador, escrever código, configurar o ambiente e baixar os resultados manualmente toda vez acaba sendo bem trabalhoso.

Por isso, há outra ideia que achei bem interessante: instalar o Colab CLI no Linux ou conectá-lo via MCP para deixar seu próprio AI Agent controlar o Colab. Se você usa Windows, também dá para testar instalando no WSL.

- [Google Colab CLI](https://github.com/googlecolab/google-colab-cli)
- [Google Colab MCP](https://github.com/googlecolab/colab-mcp)

O CLI oficial já suporta criar ambientes de execução:

```
colab new
```

Também dá para especificar a GPU:

```
colab new --gpu T4
```

Assim, em teoria, você pode mandar o AGY ou o Codex local requisitar uma máquina na nuvem por conta própria, configurar o ambiente, rodar o modelo, trazer o resultado de volta e liberar a máquina em seguida.

E nem precisa ser algo ligado a IA: processamento comum de dados, ambientes temporários de teste e coisas do tipo também podem ser jogados para lá.

Ainda não consegui fazer esse fluxo automatizado rodar do começo ao fim, mas já parece muito mais divertido do que ficar mexendo na página web toda vez (risos).

É claro que o Colab não é um VPS, então não espere usá-lo para hospedar sites, proxies ou serviços que precisem ficar 24 horas no ar. Os ambientes de execução têm tempo de vida limitado, então lembre-se de salvar seus dados importantes a tempo.

### Kaggle

Esse aqui é ainda mais interessante, porque mesmo sem assinar o Google AI Pro você já pode usar o poder computacional gratuito do Kaggle.

Os recursos gratuitos mais comuns atualmente são:

|Hardware|Especificações|
|---|---|
|NVIDIA Tesla T4 × 2|16GB de VRAM por placa|
|NVIDIA Tesla P100|16GB de VRAM|
|TPU v3-8|Acelerador TPU|

A cota gratuita de GPU costuma ser de 30 horas por semana, e a de TPU tem um limite separado, podendo variar conforme a disponibilidade de recursos.

Ou seja, mesmo sem gastar um centavo, você ainda pode aproveitar cerca de 120 horas de GPU por mês.

Só vale lembrar que os 32GB totais de VRAM de duas T4 não equivalem a uma única placa de 32GB; o programa em si precisa ter suporte para rodar em múltiplas GPUs.

Além disso, o Kaggle tem um benefício integrado bem curioso:

|Assinatura|Horas extras de GPU por semana|
|---|---|
|Colab Pro|15 horas|
|Colab Pro+|30 horas|

Dá para vincular sua assinatura do Colab no Kaggle Notebook indo em File → Link to Colab, e essas horas extras não consomem os CUs do Colab.

Porém, essa promoção foi lançada originalmente para o Colab Pro e o Pro+; ainda não confirmei se os benefícios do Colab incluídos no Google AI Pro também dão direito a esse bônus.

[Anúncio oficial da campanha](https://www.kaggle.com/blog/level-up-your-compute-more-gpu-hours-on-kaggle-wit/)

Para quem não quer gastar dinheiro, dá perfeitamente para começar explorando o Kaggle e só pensar nos recursos pagos do Colab se realmente faltar fôlego.

## Google AI Studio && Google Cloud

- [Google AI Studio](https://aistudio.google.com/)
- [Google Cloud](https://console.cloud.google.com/)

Se o Gemini da versão web às vezes parece meio tapado, o Gemini inteligente de verdade está aqui, no AI Studio. Sendo sincero, conversar por aqui é muito mais gostoso.

Aqui você também pode ajustar vários parâmetros do modelo, definir o System Prompt, testar saídas estruturadas, experimentar entradas multimodais e construir seus próprios aplicativos de IA.

Além disso, dá para gerar uma Gemini API Key para integrar o Gemini aos seus programas — embora a cota da chave no nível gratuito seja bem sofrida, ela melhora bastante depois de ativar o faturamento pago.

O Google AI Pro também oferece limites gratuitos mais altos para alguns modelos e recursos no AI Studio; no mínimo, para conversar sobra muito, e tem gente que até faz proxy reverso para programar, já que aqui é menos provável tomar ban.

### 10 dólares por mês em créditos de API

E, pelos benefícios do Google Developer Program, ainda dá para resgatar 10 dólares em créditos todo mês.

- [Google Developer Program](https://developers.google.com/program)
- [Detalhes dos benefícios para desenvolvedores](https://developers.google.com/profile/help/benefits)

Mas atenção: atualmente, resgatar esses créditos envolve ativar uma conta de faturamento no Google Cloud.

Pelo que apurei, contas diferentes podem se deparar com exigências de pré-pagamento ou verificação de pagamento; na minha conta da região do Japão, apareceram opções de 800 ienes ou 5000 ienes. Se haverá cobrança, reembolso ou qual o valor aplicável, consulte sempre a página de faturamento e os termos do Google.

Então vai depender da sua conta e de você topar ou não desembolsar um valor antes só para pegar esses 10 dólares mensais de crédito.

Principalmente para quem já cadastrou cartão: dê uma boa olhada na forma de cobrança para não acabar saindo no prejuízo tentando aproveitar um benefício (brincadeira).

Os alertas de orçamento do Google Cloud também não funcionam como um teto rígido de gastos, então vale ficar de olho ao chamar a API.

### Dando sobrevida ao AGY

Se você resgatar esses créditos, existe ainda um uso bem interessante para eles.

A [documentação oficial](https://antigravity.google/docs/pay-as-you-go/) confirma que contas pessoais do Google podem usar sua própria chave da API Gemini no Antigravity CLI e no aplicativo para desktop, com cobrança conforme os preços da API Gemini. A aplicação dos créditos de desenvolvedor depende da conta de faturamento e dos termos aplicáveis; confira as configurações antes de usar.

Fora isso, se você precisa desenvolver aplicativos de IA ou criar scripts de automação, também pode usar esses créditos diretamente.

10 dólares por mês não é uma fortuna, mas também não é pouco — especialmente quando você usa modelos mais baratos para tarefas simples.

[Preços da API do Gemini](https://ai.google.dev/gemini-api/docs/pricing)

## Google Flow && Flow Music

- [Google Flow](https://labs.google/fx/tools/flow)

Esse aqui eu na verdade mal usei (brincadeira), então vou só resumir rapidinho como funcionam as cotas.

Atualmente, o Flow oferece 50 pontos gratuitos por dia, e o plano Pro ainda inclui 1000 pontos extras por mês.

Tomando como exemplo um vídeo em 720p no Veo 3.1 Lite, cada geração consome 10 pontos — ou seja, dá para gerar 5 vídeos grátis por dia, e os pontos extras do Pro rendem mais 100 gerações por mês.

Se você usar tudo todos os dias, num mês de 30 dias são 250 gerações; gerando vídeos de 8 segundos em todas elas, em teoria isso dá cerca de 33 minutos de material bruto.

Agora, quanto desse material gerado vai realmente prestar já é outra história (risos).

Também existe o Flow Music, para geração de música. Pelo que li por aí, o Pro daria 10000 pontos mensais de música, separados dos pontos de vídeo; eu ainda não confirmei essa cota, então considere o que aparecer na página da sua conta.

Eu mesmo ainda não testei muito esses dois; mais para frente, quando precisar fazer trailers de jogos ou trilhas musicais, vou lá fuçar para ver como é.

## Gemini Notebook (NotebookLM)

- [Gemini Notebook](https://notebook.google/)
    

Para estudantes, isso aqui talvez dure e seja usado por muito mais tempo do que várias das coisas citadas antes (brincadeira).

Em poucas palavras, dá para jogar todos os seus slides, PDFs, páginas da web e outros materiais lá dentro e fazer perguntas com base neles, gerar mapas mentais, resumos em áudio e por aí vai.

O plano Pro também permite criar mais notebooks e importar mais fontes em cada um deles.

Só que eu mesmo ainda não usei muito; como estou entrando em época de revisão para as provas finais, talvez eu teste com os materiais das minhas matérias e volte depois para contar como foi na prática.

## Google One && 5TB de armazenamento na nuvem

- [Google One](https://one.google.com/)
- [Google Drive](https://drive.google.com/)

Por fim, não se esqueça: o próprio Google AI Pro também é uma assinatura do Google One.

Atualmente, o plano Pro padrão exibido no site oficial inclui 5TB de armazenamento na nuvem, que podem ser usados no Google Drive, Google Photos e Gmail — sempre conferindo a capacidade exata exibida na sua conta.

Na verdade, além de simplesmente guardar fotos e arquivos, esses 5TB abrem algumas possibilidades bem interessantes para quem tem servidor próprio e vários projetos de desenvolvimento.

### Backup de servidor pessoal

Por exemplo, usar o Restic e o Rclone para fazer backup automático dos dados do seu VPS.

- [Restic](https://restic.net/)
- [Rclone](https://rclone.org/)

O Restic faz criptografia, backup incremental e deduplicação de dados, enquanto o Rclone cuida da conexão com o Google Drive.

Assim, dá para programar backups periódicos dos bancos de dados, arquivos de configuração e dados de projetos do seu servidor direto para o Google Drive.

Claro, para dados importantes ainda é recomendável manter uma cópia local ou em outro lugar — afinal, se um dia der algum problema na sua conta Google e todos os seus dados forem embora junto, não vai ter a menor graça.

Além disso, se a assinatura expirar e você não renovar, o espaço excedente não vai ficar guardado de graça para sempre.

### Colab + Google Drive

Esses dois também podem ser combinados.

Por exemplo, se você precisa processar vídeos, áudios ou datasets maiores em lote, pode colocar todo o material no Google Drive, ler e processar pelo Colab e salvar os resultados de volta na nuvem.

Desse jeito, você não precisa ficar fazendo upload dos arquivos do seu computador toda vez que abrir uma nova máquina no Colab.

Arquivos de modelos usados em síntese de voz, dados de treino, modelos de timbre já treinados e coisas do tipo também podem ficar guardados ali.

Dá até para colocar arquivos de projeto lá e tentar importá-los pelo AI Studio para deixar o Gemini em força total ajudar no desenvolvimento — embora isso eu ainda não tenha testado (risos).

### Outros benefícios

Há ainda outros benefícios que eu não tenho por enquanto, como YouTube Premium Lite, Google Home Premium e Google Health Premium oferecidos em alguns pacotes e regiões, além dos recursos do Gemini no Gmail e no Google Docs, e o número virtual do Google Voice para contas Google dos EUA.

Não vou me aprofundar nesses; quem tiver interesse pode dar uma olhada na página de benefícios do Google One, já que o que dá para resgatar varia bastante de região para região.

[Comparativo de benefícios das assinaturas Google AI](https://gemini.google/subscriptions/)

## Grupo familiar

Se você tem bons amigos, outras contas elegíveis para o grupo familiar ou familiares de verdade mesmo (brincadeira), depois de ativar o plano Pro ou superior na sua conta principal vale dar uma olhada no compartilhamento familiar.

É possível compartilhar os benefícios elegíveis da assinatura com até outros 5 membros da família.

Mas estar no grupo familiar não significa que os outros terão exatamente todos os benefícios completos.

Alguns pontos importantes para ficar atento atualmente:

- O espaço de armazenamento na nuvem do Google One é compartilhado
- Para compartilhamento familiar e limites de cota do AGY, consulte os termos oficiais e o que aparece na conta
- A elegibilidade do grupo familiar para os 10 dólares mensais de créditos de desenvolvedor depende das condições reais de resgate exibidas na conta
- Os pontos da assinatura do Flow usam um saldo compartilhado pela família, separado dos pontos gratuitos diários de cada conta
- As cotas e a disponibilidade do Gemini App e do AI Studio seguem o que consta na página de cada conta

[Detalhes do compartilhamento familiar do Google One](https://support.google.com/googleone/answer/9004015?hl=en)

# Considerações finais

Na verdade, enquanto escrevia este texto, eu mesmo percebi que há vários benefícios que comprei e nunca usei até hoje (brincadeira).

Mesmo assim, não faz sentido inventar trabalho só para gastar todas as cotas.

Afinal, o papel dessas ferramentas é reduzir o esforço de estudar, programar e criar — e não nos dar mais uma obrigação diária de zerar cotas.

Saber que recursos você tem em mãos e lembrar de usá-los quando realmente precisar já me parece mais do que suficiente.
