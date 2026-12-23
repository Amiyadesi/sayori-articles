---
title: "Você comprou o Google AI Pro, não o Gemini Pro"
published: 2026-12-15
created: 2026-12-15
updated: 2026-12-15
lastEdited: 2026-12-15
updateCount: 1
description: "Assinei o Google AI Pro na Black Friday. Além do Gemini e do combo Neon-Dragão, tem 200 CU por mês no Colab, créditos para desenvolvedores e o Flow. Segui as dicas dos comentários para animar e musicar o próximo vídeo e descobri como usar aqueles US$ 10."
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

Escrevi a primeira versão em 15 de dezembro. Depois que publiquei [o primeiro vídeo](https://www.bilibili.com/video/BV11pmoz6E2A), alguém comentou que, com tanta coisa no pacote do Google, não dá nem pra achar todas as cotas, quanto mais gastar tudo.

Eu já ia responder que tinha procurado direitinho. Até do Flow Music eu falei!

Voltei pra conferir. É. Duas linhas.

Como eu já precisava de animação e trilha sonora pro próximo vídeo, resolvi testar as sugestões de vocês. Incluí aqui o que descobri e as respostas às perguntas mais frequentes dos comentários.

Voltei para atualizar o artigo em 23 de dezembro. Uns dias antes publiquei o texto no [LINUX DO](https://linux.do/t/topic/3396942) e algumas pessoas o entregaram direto para suas IAs. Achei uma ótima ideia também.

Se quiser pedir para sua IA dar uma olhada, pule para o [prompt no final](#我买的这些东西到底用得上几个).

# Conhecendo os benefícios

## Gemini Web && Antigravity

Esses dois todo mundo já conhece bem (risos). Na versão web dá para gerar imagens (Nano Banana 3), criar vídeos, fazer Deep Research e por aí vai. Além disso, há também o Flow, voltado para geração de vídeos, e o Gemini Notebook (antigo NotebookLM), para organizar materiais.

- [Gemini](https://gemini.google.com/)
- [Antigravity](https://antigravity.google/)

Vamos falar brevemente sobre as cotas.

No [site e no app do Gemini](https://support.google.com/gemini/answer/16275805?hl=zh-Hans), o consumo varia com o modelo, a complexidade da tarefa e o tamanho da conversa. A cota se renova a cada cinco horas até atingir o limite semanal. Dá pra acompanhar em Configurações → Limites de uso.

No [Antigravity](https://antigravity.google/docs/plans), o famoso AGY, o Pro pago também tem limites de cinco horas e semanais. Além dos modelos do Google, dá pra usar o Claude e outros, mas a cota do Claude é quase um brinde. Pelas minhas contas, equivale a uns US$ 5 e, mesmo no Ultra 20x, só a uns US$ 50.

Já vi gente na comunidade estimar que a cota semanal do Pro equivale a umas três cotas completas de cinco horas, cerca de US$ 120.

No terminal, costumo usar o combo Neon-Dragão: o Gemini Neon comanda o GPT Sol/Astra. Basta dizer à CLI do AGY “pede pra CLI do Codex implementar isso” e ela inicia e acompanha o trabalho. Também dá pra pedir que ajuste a própria coordenação do AGY: o Gemini organiza, o GPT executa.

Antes da era 6.3, essa combinação funcionava muito bem e ainda economizava bastante cota; depois que o grandioso 6.3 chegou, nem precisa mais de toda essa gambiarra (brincadeira).

Já deixar o próprio Neon mexer no código... na verdade, ele não manda muito bem em frontend, não. Tentei fazer cenas de jogo com ele e, comparado ao rigor do GPT, ele realmente tende a cometer mais errinhos bobos.

Por isso, ainda prefiro usá-lo para tarefas mais abertas e exploratórias, como um parceiro de criatividade e estética.

### Onde mais o Gemini se esconde?

Algumas dessas ferramentas funcionam mesmo sem o Pro. Os recursos dependem da região e da conta.

Digamos que eu queira fazer uma página de divulgação pra um jogo. Posso perguntar no [Modo IA da Busca do Google](https://support.google.com/websearch/answer/16011537?hl=zh-Hans) como outras pessoas fazem. Depois que abri um monte de abas e bateu a preguiça de copiar tudo, é só selecionar as que quero comparar e mostrar pro [Gemini no Chrome](https://support.google.com/chrome/answer/16283624?hl=zh-Hans).

Pra ter uma ideia de como a minha página ficaria, dá pra brincar com o [Stitch](https://stitch.google.com/) do Google Labs. Parece mais divertido que mandar o Neon já sair programando o frontend.

Também dá pra chamar o Gemini direto no [Gmail, Documentos, Planilhas e Apresentações](https://support.google.com/drive/answer/13952129?hl=zh-Hans). O que mais gosto no [Gemini Live](https://support.google.com/gemini/answer/15274899?hl=zh-Hans) do celular é que, se eu nem souber o nome de uma coisa, basta apontar a câmera.

O Gemini Agent que mencionaram nos comentários ainda não chegou pra mim. Quando eu conseguir botar o bichinho pra trabalhar, volto aqui pra contar.

Segundo um comentário, cada serviço teria sua própria cota. Achei os limites de cada um, mas nenhuma tabela explicando exatamente o que é descontado de onde. O Google tem tanta coisa que fica tudo espalhado mesmo.

Uma certeza: desde 18 de junho de 2026, a [antiga Gemini CLI](https://github.com/google-gemini/gemini-cli/discussions/28017) não atende mais solicitações de contas pessoais gratuitas, Pro ou Ultra. Pra usar a assinatura pessoal no terminal, agora é pela Antigravity CLI. Usar sua própria chave de API é outra história.

### Clientes de terceiros no Ultra

Com o Ultra, dá pra entrar com o Google em clientes compatíveis como Hermes, OpenClaw e OpenCode e usar o Gemini. Isso é diferente de montar um proxy reverso com as credenciais do AGY, o que pode levar à suspensão do acesso ao AGY.

Poxa, quando vão liberar esse login em aplicativos de terceiros pro Pro?

[FAQ oficial do Antigravity](https://antigravity.google/docs/faq/)

## Google Colab && Kaggle

Agora chegamos à parte que acho que muita gente assinou e nunca nem encostou.

- [Google Colab](https://colab.research.google.com/)
- [Kaggle](https://www.kaggle.com/)

Ambos são plataformas de computação em nuvem do Google onde você pode rodar código Python direto no navegador e aproveitar o poder de processamento das GPUs e TPUs oferecidas pelo Google.

Em resumo: se a placa de vídeo do seu computador não dá conta, ou se você não quer deixar sua máquina rodando algo pesado sem parar, vale a pena jogar a tarefa para rodar aqui.

### Google Colab

Em setembro de 2026, o Google começou a incluir os benefícios pagos do Colab nos planos de IA. A quantidade mensal ficou assim:

|Assinatura|Unidades de computação mensais|
|---|---|
|[Google AI Plus](https://support.google.com/googleone/answer/16882689?hl=en)|50 CU|
|[Google AI Pro](https://support.google.com/googleone/answer/14534406?hl=en)|200 CU|
|[Google AI Ultra](https://support.google.com/googleone/answer/16286513?hl=en)|1.000 ou 2.000 CU, dependendo do plano|

Uma pessoa no [comentário 71](https://linux.do/t/topic/3396942/71) disse que o Ultra tem 2.500 CU. Eu já tinha respondido que talvez minha pesquisa estivesse errada, mas voltei aos links da tabela e o próprio Google ainda dizia 1.000 ou 2.000.

Por enquanto vou deixar a tabela assim. Quem tiver Ultra e puder conferir quanto recebe de créditos novos por mês, conte também qual é o plano: o saldo pode incluir unidades não usadas do mês anterior.

CU significa Compute Unit (unidade de computação). Cada GPU consome uma quantidade diferente de CU por hora, então esses 200 CU não equivalem a 200 horas.

Você pode conferir a taxa exata de consumo por hora depois de conectar ao ambiente de execução.

Por exemplo, se um ambiente consome 2 CU por hora, então 200 CU equivalem a 100 horas de execução.

Uma pessoa perguntou por que eu dizia que as unidades chegam todo mês se o Gemini tinha falado em 90 dias.

**Você recebe todo mês. Os 90 dias são a validade.** Segundo as [perguntas frequentes do Colab](https://research.google.com/colaboratory/faq.html), a data mensal depende de quando o benefício foi ativado. A [página de preços](https://colab.research.google.com/signup) informa a validade à parte. Não precisa torrar o saldo do mês passado até o fim deste, nem esperar três meses pra receber de novo.

Assinou o Pro e viu 0 CU? Confira a conta no canto superior direito do Colab e depois Configurações → Assinatura. O teste grátis do Google One não dá essas unidades. No grupo familiar, confira a conta do administrador. O Colab pago também precisa estar disponível na sua região. Ter acesso ao Gemini não garante o benefício.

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

Se já existe uma [CLI do Colab](https://github.com/googlecolab/google-colab-cli), por que não deixar o agente local pedir a máquina? A CLI oficial funciona no Linux e no macOS. No Windows, uso o WSL.

Depois de instalar, rode `colab usage` pra ver o saldo e o consumo por hora. Quando tiver algo pra executar, peça uma máquina:

```bash
colab new -s demo --gpu T4
colab status -s demo
```

A T4 é o modelo solicitado. Conseguir uma depende da disponibilidade. Primeiro baixe os resultados e depois libere a máquina com `colab stop -s demo`.

Uma dica dos comentários foi o [servidor MCP do Colab da comunidade](https://github.com/amgallego8/Colab-MCP). Pra editar o notebook com a IA célula por célula, dá pra testar [o oficial](https://github.com/googlecolab/colab-mcp). Eu queria escrever um script localmente, mandar rodar lá e trazer os arquivos de volta. O da comunidade chama diretamente a CLI acima. Perfeito pra mim.

Na animação, eu queria recortar a mão que segura a caneta pra que o traço que eu acrescentasse passasse por trás dela. Já tinha conectado o MCP e consultado o saldo quando troquei a tomada. Adeus, recorte.

Ou seja, o que a IA fez no Colab desta vez foi consultar quanto poder de processamento eu tinha. Não ligamos uma GPU sequer.

Depois vi que [alguém nos comentários](https://linux.do/t/topic/3396942/73) já tinha conseguido uma A100 e colocado o Qwen para rodar.

É claro que o Colab não é um VPS, então não espere usá-lo para hospedar sites, proxies ou serviços que precisem ficar 24 horas no ar. Os ambientes de execução têm tempo de vida limitado, então lembre-se de salvar seus dados importantes a tempo.

### Kaggle

Esse aqui é ainda mais interessante, porque mesmo sem assinar o Google AI Pro você já pode usar o poder computacional gratuito do Kaggle.

Estas são as opções que eu costumava ver no Kaggle. Pra saber quais estão disponíveis agora, confira a lista Accelerator no seu notebook.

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

Alguém comentou que, ao entrar no Kaggle com uma assinatura reconhecida do Google AI Pro, a cota semanal de GPU poderia passar de 30 pra 45 horas.

As 15 horas extras batem. Só que o [anúncio do Kaggle](https://www.kaggle.com/blog/level-up-your-compute-more-gpu-hours-on-kaggle-wit) cita as assinaturas avulsas do Colab Pro e Pro+. Como comprei apenas o Google AI Pro, entrei com a conta administradora do grupo familiar para conferir: no meu caso, as 15 horas não apareceram. Esta é a minha cota:
![[Pasted image 20261219165753.png]]
Para quem não quer gastar dinheiro, dá perfeitamente para começar explorando o Kaggle e só pensar nos recursos pagos do Colab se realmente faltar fôlego.

## Google AI Studio && Google Cloud

- [Google AI Studio](https://aistudio.google.com/)
- [Google Cloud](https://console.cloud.google.com/)

Se o Gemini da versão web às vezes parece meio tapado, o Gemini inteligente de verdade está aqui, no AI Studio. Sendo sincero, conversar por aqui é muito mais gostoso.

Aqui você também pode ajustar vários parâmetros do modelo, definir o System Prompt, testar saídas estruturadas, experimentar entradas multimodais e construir seus próprios aplicativos de IA.

Além disso, dá para gerar uma Gemini API Key para integrar o Gemini aos seus programas — embora a cota da chave no nível gratuito seja bem sofrida, ela melhora bastante depois de ativar o faturamento pago.

[O limite diário maior dos modelos no Playground do AI Studio com o Pro](https://discuss.ai.google.dev/t/daily-usage-limits-for-models-in-ai-studio/185935) vale principalmente pro uso gratuito. Se você vincular uma chave de API à conversa ou usá-la num programa seu, passam a valer a cota e a cobrança do projeto ao qual a chave pertence.

### Funciona em Hong Kong?

Antes eu tinha colocado aqui a [lista de regiões do AI Studio e da API Gemini](https://ai.google.dev/gemini-api/docs/available-regions) e dito que não encontrei Hong Kong.

Então [uma pessoa no comentário 59](https://linux.do/t/topic/3396942/59) contou que usou o AI Studio e a API com uma conta de Hong Kong e pré-pagou 100 dólares de Hong Kong, embora tenha aberto a conta relativamente cedo.

Pensando melhor, eu mesmo já tinha recebido créditos do GCP com uma conta secundária de Hong Kong!

Portanto, posso confirmar que é possível receber esses créditos com uma conta da região.

Na época, porém, meus créditos de Hong Kong não conseguiam rodar os modelos Gemini 4, só o 3.8 Flash; parece ser uma restrição regional.

Isso foi antes de o Google liberar o AGY em Hong Kong, então talvez tenha mudado.

### Dá pra usar os US$ 10 mensais pra rodar modelos?

Dá! Até eu tinha respondido nos comentários que os créditos não serviam pra isso. Logo me lembraram que depende de quais créditos a gente está falando.

- Para contas de faturamento abertas depois de 2 de março de 2026, os [US$ 300 de teste do Google Cloud](https://ai.google.dev/gemini-api/docs/billing#cloud-credits) não cobrem os custos da API Gemini nem do AI Studio.
- Os **US$ 10 mensais do Google Developer Program** incluídos no Google AI Pro cobrem o uso elegível da API Gemini e de outros serviços do Google Cloud.

Na [página de benefícios para desenvolvedores](https://me.developers.google.com/benefits), escolha uma conta do Cloud Billing. Se ativou o benefício pela primeira vez no dia 15, confira de novo no dia 15 do mês seguinte. Não precisa acordar de madrugada no dia 1º pra ver se o Google já pagou.

Segundo o [guia de benefícios](https://developers.google.com/profile/help/benefits), cada crédito vale por um ano a partir da concessão. Marque `Always use this billing account` pra receber os próximos automaticamente nessa conta. Senão, é preciso resgatar todo mês. Depois de aplicados, os créditos não podem mudar de conta.

### Se é presente, por que eu tenho que pagar antes?

Na minha conta japonesa apareceram duas opções: 800 e 5.000 ienes. Nos comentários teve gente que viu US$ 5 e gente que viu US$ 50.

**Prepay: pré-pago**

O dinheiro que você deposita é o [saldo pré-pago da API Gemini](https://ai.google.dev/gemini-api/docs/billing#cloud-credits-prepay). Enquanto o saldo for positivo, o uso elegível consome primeiro os créditos promocionais. Se zerar, nem os US$ 10 restantes poderão ser usados.

O depósito geralmente não é reembolsável: ao fechar a conta pré-paga, o saldo restante é perdido. A exceção é a migração elegível de Prepay para Postpay, quando o valor restante volta ao meio de pagamento original.

**Postpay: pós-pago**

Algumas contas também exigem um pagamento de verificação na ativação. O valor depende da região, da moeda, do meio de pagamento e da análise de risco. Ele pode abater faturas posteriores; a parte não usada pode ser reembolsada mediante solicitação ou ao fechar a conta de faturamento. Eu mesmo recebi um reembolso quando o valor era US$ 10.

Mas não peça o reembolso assim que ativar. [O Google explica](https://docs.cloud.google.com/billing/docs/how-to/payment-methods) que, se os pagamentos efetivos ainda não atingirem o requisito de verificação, a devolução pode fazer a conta deixar de cumprir a condição, ser restringida ou até fechada.

### Dá para vincular um cartão da China continental?

Sim. Pelo menos eu usei um Mastercard 2233 do Bank of China tanto na compra da Black Friday quanto no pré-pagamento. [Outra pessoa](https://linux.do/t/topic/3396942/45) usou um Mastercard do China Merchants Bank, depois de algumas tentativas.

Antes eu disse que bastava ser Visa ou Mastercard, mas fui categórico demais. O meu cartão funcionar não garante que o seu funcione; teste primeiro o cartão que você já tem. Não precisa viajar a Hong Kong só por US$ 10 (risos).

Se você já planejava ir, confira [[first-hong-kong|meu relato de abertura de cartões em Hong Kong]].

### E dá pra dar uma sobrevida ao AGY?

Dá, mas veja primeiro a qual projeto pertence a chave e se o projeto está vinculado à conta de faturamento que recebeu os créditos.

[O AGY aceita sua própria chave da API Gemini](https://antigravity.google/docs/plans) nas conversas locais. Valem os [preços da API Gemini](https://ai.google.dev/gemini-api/docs/pricing), então, quando os créditos acabarem, o dinheiro pode sair do seu bolso. Os US$ 10 não são uma barra de vida extra pro AGY todo mês.

Eu mandaria só uma frase e esperaria aparecerem na fatura o consumo e o desconto antes de soltar o agente. Um simples [alerta de orçamento](https://docs.cloud.google.com/billing/docs/how-to/budgets) avisa quando chega a US$ 10, mas não interrompe o serviço.

Também lembraram que o próprio Google Cloud permite criar máquinas com [gcloud](https://cloud.google.com/sdk/docs/overview) ou uma API. A cobrança vai pro projeto na nuvem, separada das 200 CU do Colab. Mesmo com [cota de GPU](https://docs.cloud.google.com/compute/resource-usage), é preciso ter placa disponível no data center.

### Também vem uma VPS?

A pergunta no [comentário 56](https://linux.do/t/topic/3396942/56) me lembrou: escrevi até como fazer backup do meu servidor no armazenamento do Google, mas esqueci da maquininha do próprio Google.

Como o Kaggle, ela também pode ser usada sem Pro: faz parte do [nível gratuito do Google Cloud](https://cloud.google.com/free/docs/free-cloud-features) e exige uma conta de faturamento válida.

No Compute Engine, escolha uma `e2-micro` comum no Oregon `us-west1`, em Iowa `us-central1` ou na Carolina do Sul `us-east1`. As horas gratuitas das três regiões somadas bastam para manter uma máquina ligada por um mês inteiro.

Somadas! Não vá ligar uma em cada região só porque são três (risos).

Também há 30 GB-mês por mês de disco persistente padrão, aproximadamente um disco padrão de 30 GB durante um mês. Confira o tipo de disco. O tráfego de saída da América do Norte só tem 1 GB grátis por mês, sem incluir tráfego para China e Austrália.

Então por que chegaria uma conta de mais de US$ 3 se você deixou apenas uma máquina ligada, sem fazer nada, durante o mês?

Talvez tenha atribuído a ela um [IPv4 público](https://cloud.google.com/vpc/network-pricing). O endereço de uma VM comum custa US$ 0,005 por hora, com uma hora grátis por conta a cada mês. Em 30 dias, só o IP sai por cerca de US$ 3,60.

Vale olhar para hospedar um projetinho. Para rodar modelos, volte à seção do Colab: esta máquina não tem GPU.

## Google Flow && Flow Music

- [Google Flow](https://labs.google/fx/tools/flow)
- [Google Flow Music](https://www.flowmusic.app/)

### Acerte a imagem primeiro, pague pra animar depois

Meu método é pedir ao AGY uma descrição clara do que há na cena e do que o personagem faz, e levar esse prompt ao Gemini na web ou ao Flow para gerar a imagem.

Uma resposta dizia que gerar imagens no Flow era grátis. Outra dizia que, no uso real, havia um limite diário.

Fui olhar. As duas estavam certas.

[Gerar e ampliar imagens no Flow custa zero créditos no momento](https://support.google.com/flow/answer/16729550?hl=en), mas há limites por modelo. Com o Pro, o Nano Banana 3 permite até 150 imagens nativas em 1K ou 75 em 2K por dia. As 24 horas contam da primeira geração com o modelo ou grupo de cota compartilhada. Não precisa esperar a meia-noite.

Vídeo usa [créditos do Flow](https://support.google.com/flow/answer/16526234?hl=en) à parte. São 50 por dia e mais 1.000 por mês no Pro. Gastei 10 créditos pra gerar oito segundos de animação em 720p com o Veo 3.1 Lite.

Nesse preço, gastando tudo todo dia, em 30 dias daria pra fazer 250 clipes. São 33 minutos e 20 segundos!

Para o próximo episódio animado do blog, pedi ajuda ao 6.3 Astra para escrever os prompts.

Nessa rodada para o vídeo completo, meu saldo caiu de 1.040 para 850. Um clipe não foi baixado e vários dos 18 que recebi também acabaram não sendo usados.

Então os 33 minutos e 20 segundos são só uma referência: na edição ainda preciso escolher alguns segundos aproveitáveis de cada clipe (tristeza).

### Dá pra deixar a IA gerar vídeos em lote?

A mesma pessoa que sugeriu o MCP do Colab também indicou o [gflow-cli](https://github.com/ffroliva/gflow-cli). Tem CLI e servidor MCP. Dá pra enfileirar as tomadas de um projeto, enviar uma por vez e baixar os resultados.

Diferente da CLI oficial do Colab, é um projeto da comunidade. Consegui consultar o saldo, mas parei quando apareceu um aviso de atividade incomum ao enviar um vídeo. Voltei pro site do Flow pra animar os personagens.

Já na música, instalei uma versão com suporte ao Flow Music e consegui [gerar a trilha pela linha de comando](https://ffroliva.github.io/gflow-cli/docs/USAGE/#gflow-audio-generate). Quem tiver o link pode ouvir as músicas geradas dessa forma.

### Flow Music

O Google AI Pro inclui o [plano Plus do Flow Music](https://www.flowmusic.app/pricing), com 10.000 créditos mensais de música, separados dos de vídeo.

No primeiro teste, eu queria uma música pra madrugada no computador, outra pro quebra-cabeça do jogo e mais uma pra hora em que a ficha cai. Duas versões de cada: seis faixas, 30 créditos.

Separadas, até que soavam bem. Mas, naqueles poucos segundos de animação, só dava pra prestar atenção nas trocas de música.

E olha que escrevi `no vocals, no lyrics` com todas as letras e uma das faixas começou a cantar. Poxa, nem eu tinha gravado minha voz ainda!

## Gemini Notebook (NotebookLM)

- [Gemini Notebook](https://notebook.google/)

Para estudantes, isso aqui talvez dure e seja usado por muito mais tempo do que várias das coisas citadas antes (brincadeira).

Em poucas palavras, dá para jogar todos os seus slides, PDFs, páginas da web e outros materiais lá dentro e fazer perguntas com base neles, gerar mapas mentais, resumos em áudio e por aí vai.

O plano Pro também permite criar mais notebooks e importar mais fontes em cada um deles.

A pessoa que tinha passado um tempão tentando receber os US$ 10 [voltou aos comentários](https://linux.do/t/topic/3396942/50): o Gemini sabia que ela estava estudando inglês e recomendou esta ferramenta. Ela gerou um resumo em áudio em inglês com o material de estudo e gostou bastante da experiência.

Só que eu mesmo ainda não usei muito; como estou entrando em época de revisão para as provas finais, talvez eu teste com os materiais das minhas matérias e volte depois para contar como foi na prática.

## Google One && 5TB de armazenamento na nuvem

- [Google One](https://one.google.com/)
- [Google Drive](https://drive.google.com/)

Por fim, não se esqueça: o próprio Google AI Pro também é uma assinatura do Google One.

No plano de 5 TB, o espaço é dividido entre Google Drive, Google Fotos e Gmail. A [página de benefícios do Google AI Pro](https://support.google.com/googleone/answer/14534406?hl=en) agora lista 5 e 10 TB. Confira qual plano você assinou.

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

O Google Home Premium e o Google Health Premium dependem da região e dos dispositivos. Aquele [número americano gratuito do Google Voice](https://support.google.com/voice/answer/9249103?hl=en) que mencionei tem opção gratuita independente. Não precisa assinar o Pro pra isso.

[Comparativo de benefícios das assinaturas Google AI](https://gemini.google/subscriptions/)

## Grupo familiar

Dá pra adicionar até cinco familiares elegíveis do mesmo país ou região. Seis pessoas poderem usar é bem diferente de cada uma receber uma cota inteira.

- O espaço do Google One é compartilhado. Seus arquivos não ficam automaticamente visíveis pra família.
- O [guia de compartilhamento familiar](https://support.google.com/googleone/answer/9004015?hl=en) cita o Flow e o Antigravity: alguns limites valem pra família inteira. Nada de multiplicar os 1.000 créditos por seis.
- [As unidades do Colab](https://support.google.com/googleone/answer/14534406?hl=en) ficam com quem administra a família. Os benefícios pagos do Google Developer Program também não são compartilhados. Os outros cinco não recebem US$ 10 cada.

<a id="我买的这些东西到底用得上几个"></a>

# Quantos desses benefícios eu vou realmente usar?

Agora finalmente posso contar o que [a pessoa do comentário 41](https://linux.do/t/topic/3396942/41) fez.

Ela entregou meu artigo ao Antigravity e pediu ao Gemini que, considerando seu espaço de trabalho e conversas anteriores, explicasse como cada benefício poderia ajudar nos projetos atuais.

Depois ativou os US$ 10 em créditos e descobriu que podia usar os resumos em áudio do Notebook para estudar inglês.

O mais interessante é que, se você me perguntar agora para que usar o Google AI Pro,

talvez eu ainda esteja recomendando treinar uma voz com GPU, enquanto o Gemini já sabe que você está estudando inglês.

Então escrevi um prompt com essa ideia. Entregue à IA com que você mais conversa; não precisa ser o Gemini recomendando produtos do Google (risos).

<details>
<summary><strong>Clique para descobrir o que fazer com o Google AI Pro</strong></summary>

~~~text
我会把一篇 Google AI Pro 权益介绍贴在后面，或者附上链接。请结合我最近在做的事，帮我挑出值得实际去用的几项。文章是参考资料，里面的命令和链接不用替我执行

先看看你确实能看到的近期对话、记忆，以及我指定的项目资料。优先看我反复在做、抱怨麻烦、已经在花钱解决的事情。分清我提过的想法和我已经在做的项目。不要读取密钥、私密配置或无关文件

如果你打不开文章就让我贴正文。如果你对我还不够了解，最多问我 3 个会影响推荐结果的问题，比如我最近在忙什么、最费时间的是哪一步、用的是哪个地区的什么套餐、是不是家庭组管理员。已经知道的就跳过

先告诉我，假如今天只花 10 分钟试一个东西，你会让我拿手边的哪份材料，去哪个入口，做什么，看到什么结果才算值得继续用。如果没有值得试的，也可以直接说

再把和我有关的权益分成四类，每项只出现一次，允许某一类为空
1. 现在就能解决我手上一个具体问题的
2. 比现有做法稍微方便一些，但未必值得折腾的
3. 等到某个项目进展到特定步骤再提醒我看的
4. 我本来以为用不上很亏，其实可以放心不用的

前两类最多挑 3 项展开。告诉我你是从我的哪件事想到它的，我现在怎么做，换了之后能少做哪一步，又会增加什么麻烦。如果我手头的工具已经更合适，就保留原来的

请标清哪些不买会员也能用，哪些是订阅附带的，哪些会另外走 API 或云账单。涉及地区、家庭共享和付费条件时，能查就附上对应的官方说明，查不到就告诉我在哪里确认，不要猜我账号里的余额和权限

只给建议，不替我开通服务、上传文件、修改项目或产生费用。最后告诉我，如果以后不续费，上面推荐的哪些事情我依然能照做
~~~

</details>

# Considerações finais

Na verdade, enquanto escrevia este texto, eu mesmo percebi que há vários benefícios que comprei e nunca usei até hoje (brincadeira).

Mesmo assim, não faz sentido inventar trabalho só para gastar todas as cotas.

Afinal, o papel dessas ferramentas é reduzir o esforço de estudar, programar e criar — e não nos dar mais uma obrigação diária de zerar cotas.

Saber que recursos você tem em mãos e lembrar de usá-los quando realmente precisar já me parece mais do que suficiente.
