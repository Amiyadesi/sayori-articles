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

As 15 horas extras batem. Só que o [anúncio do Kaggle](https://www.kaggle.com/blog/level-up-your-compute-more-gpu-hours-on-kaggle-wit) fala especificamente das assinaturas avulsas do Colab Pro e Pro+. Testei só com o Google AI Pro e não aumentou. Olha a cota que apareceu quando entrei com a conta administradora do plano:
![[Pasted image 20261219165753.png]]
Para quem não quer gastar dinheiro, dá perfeitamente para começar explorando o Kaggle e só pensar nos recursos pagos do Colab se realmente faltar fôlego.

## Google AI Studio && Google Cloud

- [Google AI Studio](https://aistudio.google.com/)
- [Google Cloud](https://console.cloud.google.com/)

Se o Gemini da versão web às vezes parece meio tapado, o Gemini inteligente de verdade está aqui, no AI Studio. Sendo sincero, conversar por aqui é muito mais gostoso.

Aqui você também pode ajustar vários parâmetros do modelo, definir o System Prompt, testar saídas estruturadas, experimentar entradas multimodais e construir seus próprios aplicativos de IA.

Além disso, dá para gerar uma Gemini API Key para integrar o Gemini aos seus programas — embora a cota da chave no nível gratuito seja bem sofrida, ela melhora bastante depois de ativar o faturamento pago.

[O limite diário maior dos modelos no Playground do AI Studio com o Pro](https://discuss.ai.google.dev/t/daily-usage-limits-for-models-in-ai-studio/185935) vale principalmente pro uso gratuito. Se você vincular uma chave de API à conversa ou usá-la num programa seu, passam a valer a cota e a cobrança do projeto ao qual a chave pertence.

Também perguntaram sobre Hong Kong. O AGY já foi liberado por lá, mas Hong Kong ainda não aparece na [lista de regiões do AI Studio e da API Gemini](https://ai.google.dev/gemini-api/docs/available-regions). Se o interesse é a API, confira a lista antes de assinar.

### Dá pra usar os US$ 10 mensais pra rodar modelos?

Dá! Até eu tinha respondido nos comentários que os créditos não serviam pra isso. Logo me lembraram que depende de quais créditos a gente está falando.

- Os [US$ 300 de teste](https://ai.google.dev/gemini-api/docs/billing#cloud-credits) pra novos usuários do Google Cloud não cobrem mais a API Gemini nem o AI Studio.
- Os **US$ 10 mensais do Google Developer Program** incluídos no Google AI Pro cobrem o uso elegível da API Gemini e de outros serviços do Google Cloud.

Na [página de benefícios para desenvolvedores](https://me.developers.google.com/benefits), escolha uma conta do Cloud Billing. Se ativou o benefício pela primeira vez no dia 15, confira de novo no dia 15 do mês seguinte. Não precisa acordar de madrugada no dia 1º pra ver se o Google já pagou.

Segundo o [guia de benefícios](https://developers.google.com/profile/help/benefits), cada crédito vale por um ano a partir da concessão. Marque `Always use this billing account` pra receber os próximos automaticamente nessa conta. Senão, é preciso resgatar todo mês. Depois de aplicados, os créditos não podem mudar de conta.

### Se é presente, por que eu tenho que pagar antes?

Na minha conta japonesa apareceram duas opções: 800 e 5.000 ienes. Nos comentários teve gente que viu US$ 5 e gente que viu US$ 50. Antes de depositar o mesmo valor que outra pessoa, leia o que aparece na sua tela.

**Prepay, pré-pago.** Pra usar a API Gemini paga é preciso fazer uma recarga. Com saldo pré-pago positivo, os créditos promocionais aplicáveis são consumidos primeiro. Se o saldo zerar, nem os US$ 10 que sobraram podem ser usados. Em geral, recargas não são reembolsáveis, mas quem atende aos requisitos e muda pro pós-pago recebe de volta o saldo restante. [Cobrança da API Gemini](https://ai.google.dev/gemini-api/docs/billing#cloud-credits-prepay)

**Postpay, pós-pago.** Algumas contas exigem um pagamento de verificação na ativação. O valor varia conforme o país e a moeda. Segundo o [Cloud Billing](https://docs.cloud.google.com/billing/docs/how-to/payment-methods), a parte não utilizada desse pagamento é reembolsável no encerramento da conta de faturamento. Um valor bloqueado no cartão não volta necessariamente sozinho em poucos dias. Na época dos US$ 10, consegui um reembolso uma vez.

Na China continental, hoje é relativamente fácil pedir um Visa ou Mastercard no China Merchants Bank. O Bank of China também ofereceu há pouco a solicitação gratuita do cartão 2233. Um cartão de criptomoedas pode sair mais rápido, mas costuma ser instável e exigir identidade e passaporte na verificação. Se puder ir a Hong Kong, veja [[first-hong-kong|meu relato sobre abrir contas por lá]].

### E dá pra dar uma sobrevida ao AGY?

Dá, mas veja primeiro a qual projeto pertence a chave e se o projeto está vinculado à conta de faturamento que recebeu os créditos.

[O AGY aceita sua própria chave da API Gemini](https://antigravity.google/docs/plans) nas conversas locais. Valem os [preços da API Gemini](https://ai.google.dev/gemini-api/docs/pricing), então, quando os créditos acabarem, o dinheiro pode sair do seu bolso. Os US$ 10 não são uma barra de vida extra pro AGY todo mês.

Eu mandaria só uma frase e esperaria aparecerem na fatura o consumo e o desconto antes de soltar o agente. Um simples [alerta de orçamento](https://docs.cloud.google.com/billing/docs/how-to/budgets) avisa quando chega a US$ 10, mas não interrompe o serviço.

Também lembraram que o próprio Google Cloud permite criar máquinas com [gcloud](https://cloud.google.com/sdk/docs/overview) ou uma API. A cobrança vai pro projeto na nuvem, separada das 200 CU do Colab. Mesmo com [cota de GPU](https://docs.cloud.google.com/compute/resource-usage), é preciso ter placa disponível no data center.

## Google Flow && Flow Music

- [Google Flow](https://labs.google/fx/tools/flow)
- [Google Flow Music](https://www.flowmusic.app/)

### Acerte a imagem primeiro, pague pra animar depois

Gostei de uma dica dos comentários: peça ao AGY uma descrição detalhada da cena e do que o personagem faz. Depois leve o prompt pro Gemini na web ou pro Flow e gere a imagem.

Uma resposta dizia que gerar imagens no Flow era grátis. Outra dizia que, no uso real, havia um limite diário.

Fui olhar. As duas estavam certas.

[Gerar e ampliar imagens no Flow custa zero créditos no momento](https://support.google.com/flow/answer/16729550?hl=en), mas há limites por modelo. Com o Pro, o Nano Banana 3 permite até 150 imagens nativas em 1K ou 75 em 2K por dia. As 24 horas contam da primeira geração com o modelo ou grupo de cota compartilhada. Não precisa esperar a meia-noite.

Vídeo usa [créditos do Flow](https://support.google.com/flow/answer/16526234?hl=en) à parte. São 50 por dia e mais 1.000 por mês no Pro. Gastei 10 créditos pra gerar oito segundos de animação em 720p com o Veo 3.1 Lite.

Nesse preço, gastando tudo todo dia, em 30 dias daria pra fazer 250 clipes. São 33 minutos e 20 segundos!

Estou fazendo o próximo episódio animado do blog com o 6.3 Astra me ajudando a escrever os prompts.

Nesta rodada pro vídeo completo, o saldo caiu de 1.040 pra 850. Não consegui baixar um clipe e descartei vários dos 18 que baixei. Até com IA dá trabalho fazer um vídeo bom.

### Dá pra deixar a IA gerar vídeos em lote?

A mesma pessoa que sugeriu o MCP do Colab também indicou o [gflow-cli](https://github.com/ffroliva/gflow-cli). Tem CLI e servidor MCP. Dá pra enfileirar as tomadas de um projeto, enviar uma por vez e baixar os resultados.

Diferente da CLI oficial do Colab, é um projeto da comunidade. Consegui consultar o saldo, mas parei quando apareceu um aviso de atividade incomum ao enviar um vídeo. Voltei pro site do Flow pra animar os personagens.

Já na música, instalei uma versão com suporte ao Flow Music e consegui [gerar a trilha pela linha de comando](https://ffroliva.github.io/gflow-cli/docs/USAGE/#gflow-audio-generate). Quem tiver o link pode ouvir o resultado. Não envie nada que queira manter em segredo.

### Finalmente, mais de duas linhas sobre o Flow Music

O Google AI Pro inclui o [plano Plus do Flow Music](https://www.flowmusic.app/pricing), com 10.000 créditos mensais de música, separados dos de vídeo.

O [Lyria 4](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/lyria-4/), citado nos comentários, está sendo liberado aos poucos. Receber créditos Plus e poder escolher o Lyria 4 são coisas diferentes. Confira os modelos na sua conta.

No primeiro teste, eu queria uma música pra madrugada no computador, outra pro quebra-cabeça do jogo e mais uma pra hora em que a ficha cai. Duas versões de cada: seis faixas, 30 créditos.

Separadas, até que soavam bem. Mas, naqueles poucos segundos de animação, só dava pra prestar atenção nas trocas de música.

E olha que escrevi `no vocals, no lyrics` com todas as letras e uma das faixas começou a cantar. Poxa, nem eu tinha gravado minha voz ainda!

Nas faixas mais longas, mantive as três notas do prompt original: ré, mi, lá. Piano pra madrugada de trabalho, caixinha de música pro jogo e um pouco mais de espaço pras falas.

O corte atual tem pouco mais de oito minutos e três músicas ao todo. A trilha para um pouquinho antes de a ficha cair. Quando voltamos à escrivaninha no final, a música do começo volta junto.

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

Também elogiaram o YouTube Premium Lite nos comentários. Fui conferir e [algumas assinaturas pagas do Pro](https://support.google.com/googleone/answer/14534406?hl=en) incluem automaticamente o Lite individual. A maioria dos vídeos comuns tem menos anúncios, mas eles ainda podem aparecer em músicas, Shorts, buscas e na navegação. Não inclui o YouTube Music Premium.

O Google Home Premium e o Google Health Premium dependem da região e dos dispositivos. Aquele [número americano gratuito do Google Voice](https://support.google.com/voice/answer/9249103?hl=en) que mencionei tem opção gratuita independente. Não precisa assinar o Pro pra isso.

[Comparativo de benefícios das assinaturas Google AI](https://gemini.google/subscriptions/)

## Grupo familiar

Dá pra adicionar até cinco familiares elegíveis do mesmo país ou região. Seis pessoas poderem usar é bem diferente de cada uma receber uma cota inteira.

- O espaço do Google One é compartilhado. Seus arquivos não ficam automaticamente visíveis pra família.
- O [guia de compartilhamento familiar](https://support.google.com/googleone/answer/9004015?hl=en) cita o Flow e o Antigravity: alguns limites valem pra família inteira. Nada de multiplicar os 1.000 créditos por seis.
- [As unidades do Colab](https://support.google.com/googleone/answer/14534406?hl=en) ficam com quem administra a família. Os benefícios pagos do Google Developer Program também não são compartilhados. Os outros cinco não recebem US$ 10 cada.

# Considerações finais

Na verdade, enquanto escrevia este texto, eu mesmo percebi que há vários benefícios que comprei e nunca usei até hoje (brincadeira).

Mesmo assim, não faz sentido inventar trabalho só para gastar todas as cotas.

Afinal, o papel dessas ferramentas é reduzir o esforço de estudar, programar e criar — e não nos dar mais uma obrigação diária de zerar cotas.

Saber que recursos você tem em mãos e lembrar de usá-los quando realmente precisar já me parece mais do que suficiente.
