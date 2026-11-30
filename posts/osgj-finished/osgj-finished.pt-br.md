---
title: Fiz um jogo de puzzle chamado "Watchkeeper" onde você pode ver o futuro antes de mudar o resultado, e já está disponível para jogar
published: 2026-11-30
created: 2026-11-30
updated: 2026-11-30
lastEdited: 2026-11-30
updateCount: 0
description: Retrospectiva e resumo do Watchkeeper, o jogo já está concluído e pode ser jogado no godothub ou itch.io.
image: ""
tags:
  - Desenvolvimento de jogos
  - gamejam
category: Registro pessoal
draft: false
alias: ""
lang: pt-BR
translationKey: "posts/osgj-finished/osgj-finished"
---
Finalmente! Este admin terminou mais um jogo!

Faz só alguns dias desde que escrevi o 《[Diário de Desenvolvimento do Watchkeeper 01: Guardando o Presente, Olhando para o Futuro](https://blog.sayori.org/posts/osgj-log-1/)》, mas com certeza quebrei bastante a cabeça com várias coisas nesses últimos dias haha

Atualmente, o 《Watchkeeper》 já foi lançado no GodotHub e no itch.io!

Se você tiver interesse, pode ir lá dar uma jogada. O jogo é gratuito e também pode ser jogado direto no navegador.

- [GodotHub](https://godothub.com/zh/1535975/watchkeeper)
- [itch.io](https://amiya-desi.itch.io/watchkeeper)

Então, desta vez vou apresentar como ficou o 《Watchkeeper》 final, e aproveitar para fazer uma retrospectiva e um resumo desta Game Jam!

# O 《Watchkeeper》 final

O 《Watchkeeper》 final é um jogo de puzzle temporal 2D em estilo pixel art com progressão lateral.

O jogador controla uma garota segurando uma lamparina, explorando um antigo observatório e viajando de um lado para o outro entre o pôr do sol do presente e a noite enluarada do futuro.

O jogador possui duas habilidades, que são "Guardar" (守) e "Olhar" (望).

Através do "Olhar", o jogador consegue ver o futuro que se desenrolaria de acordo com a situação atual do presente. Já através do "Guardar", o jogador pode preservar o estado atual de algum objeto para o futuro.

Claro, algumas ações comuns que o jogador faz no presente também terão impacto no futuro.

O jogo inteiro é centralizado no Relógio Estelar no saguão, que se conecta a três áreas principais: o Veio d'Água, o Veio de Luz e o Veio Mecânico.

O jogador precisa entender gradualmente a influência do tempo sobre diferentes coisas e usar essas regras para resolver os puzzles, fazendo com que o Relógio Estelar parado volte a funcionar no fim.

Quanto ao motivo pelo qual o Relógio Estelar precisa voltar a funcionar e algumas histórias do jogo...

Vou deixar para o próprio jogador descobrir, hehe.

# Algumas ideias descartadas

Na verdade, se você leu o diário de desenvolvimento anterior, já deve saber que o 《Watchkeeper》 passou por muitas mudanças durante o desenvolvimento.

No entanto, além do jogo ter mudado de 3D para 2D, houve também algumas mecânicas concebidas inicialmente que não entraram no jogo final.

Por exemplo, logo no começo, eu até tinha discutido com a Qixian (栖弦) sobre um item chamado "Âncora Temporal".

Normalmente, se o jogador move um objeto no futuro, isso não altera a posição desse objeto no presente.

Mas a Âncora Temporal funcionaria como um item especial, transmitindo os efeitos físicos do futuro de volta para o presente.

E mesmo quando o jogador mudasse o presente, tornando aquele futuro original impossível de acontecer, a influência deixada pela Âncora Temporal ainda permaneceria.

Um futuro que já não existe, mas que ainda assim consegue afetar o presente.

Durante a discussão na época, eu até que gostei bastante dessa ideia.

Mas no fim das contas também não coloquei isso no jogo (risos

Afinal, com o tempo limitado de desenvolvimento, só conseguir implementar bem as duas mecânicas básicas de "Guardar" e "Olhar" já tomou muita energia.

Além disso, parece haver uma distância considerável entre uma mecânica interessante e um jogo interessante.

Talvez no futuro eu tenha a chance de resgatar essas ideias não implementadas para criar algumas coisas novas.

# Mais uma vez fazendo um jogo com IA

Para mim, pessoalmente, esta Game Jam também foi um teste e um desafio.

Que foi: com o nível atual de tecnologia de IA, se eu idealizar, projetar e implementar um jogo junto com a IA, até onde conseguimos chegar no final?

Desta vez, usei principalmente o ChatGPT (Qixian), Devin e Codex para ajudar no desenvolvimento.

Desde as ideias iniciais do jogo, passando depois pelo design de mecânicas, concepção dos níveis, assets de arte, programação e testes, a IA participou de tudo.

E em comparação com as vezes anteriores, o processo de desenvolvimento dessa vez se aproximou muito mais de uma colaboração com divisão de tarefas.

Contudo, mesmo que a IA atual já seja capaz de fazer um monte de coisas, ainda houve muitos problemas durante o desenvolvimento que precisei resolver sozinho.

Por exemplo, alguns detalhes nos cenários que a IA podia ficar alterando várias vezes e ainda assim não bater com as minhas expectativas. Às vezes, era bem mais fácil eu mesmo abrir o Godot e dar uma ajustada.

E eu também precisava esclarecer constantemente qual era exatamente o efeito que eu queria.

Muitas vezes, antes de ver o efeito na prática, nem eu mesmo sabia direito o que estava pedindo. Só depois de realmente fazer e testar é que eu percebia onde estava o problema.

Aí era continuar alterando, continuar jogando e continuar alterando de novo (risos

Os assets do personagem e de alguns cenários do jogo dessa vez também usaram geração de imagem por IA, e passaram por scripts de pixelização, paleta de cores, alinhamento e montagem de frames de animação. Outros mecanismos e materiais foram desenhados proceduralmente.

O uso relacionado da IA e as fontes dos assets também foram documentados no projeto.

No geral, estou bem satisfeito com o resultado de desenvolver o jogo com a IA desta vez.

Pelo menos no final, eu realmente consegui entregar um jogo completo e jogável, em vez de deixar mais um projeto pela metade.

# Avaliação da obra final

Se me pedissem para avaliar o 《Watchkeeper》...

Eu acho que é um joguinho bem legal.

O conjunto da obra ficou bem caprichado e, embora a gameplay não tenha uma profundidade tão grande, dá pra jogar tranquilamente do começo ao fim.

Como um projeto de Game Jam, eu diria que já está ótimo.

É claro, se houvesse mais tempo de desenvolvimento, talvez fosse possível projetar mais combinações de mecanismos interessantes, além de conteúdos de puzzle e exploração ainda mais elaborados.

Aquelas coisas que idealizei antes também teriam a chance de se tornarem reais.

Mas se for pra falar que tenho um grande arrependimento, ele pode não ter tanto a ver com o próprio 《Watchkeeper》 em si.

# Um estilo para chamar de meu

Percebi que, até agora, parece que ainda não desenvolvi um estilo de criação de jogos que seja verdadeiramente meu.

Normalmente, quando rolo os fóruns ou olho as obras de outros desenvolvedores independentes, acabo encontrando alguns novatos promissores e figurões cujos trabalhos muitas vezes têm um estilo pessoal muito marcante.

Alguns jogos são daquele jeito que basta bater o olho na tela e você já adivinha mais ou menos quem fez.

E os jogos que produzi até o momento não parecem ter chegado nesse nível.

Talvez isso tenha algo a ver com o fato de as minhas habilidades artísticas não serem das melhores.

Eu consigo pensar em algumas mecânicas de jogo que acho interessantes, e também consigo usar a IA para trazer à vida algumas imagens que imagino.

Mas depois que essas coisas são combinadas, não parece se formar um estilo que faça os outros reconhecerem na hora que foi o admin aqui quem criou.

Pensando bem, muitos dos jogos que já fiz têm relação com o tempo, e eu também sempre gostei daqueles puzzles que conseguem quebrar as expectativas do jogador, além de todo tipo de exploração e conteúdos escondidos.

Talvez eu já tenha algumas preferências criativas bem definidas, só que até agora não encontrei a forma certa de expressá-las.

Quanto a como um estilo pessoal deve se formar exatamente, eu também não tenho uma resposta clara no momento.

É criando constantemente e deixando formar naturalmente? Ou eu deveria conscientemente estudar e cultivar algumas coisas?

Essa questão provavelmente não é um arrependimento só dessa Game Jam.

É também uma pergunta sobre a qual vou ter que pensar bastante enquanto continuo criando meus jogos no futuro.

# Palavras finais

De qualquer forma, essa Game Jam chegou ao fim para mim!

Desde aquela primeira ideia no início, passando por refazer o design anterior repetidas vezes, até o momento em que realmente terminei um jogo e o lancei nas plataformas para que outros possam jogar, é algo que dá uma boa sensação de dever cumprido.

Se vocês tiverem interesse, sintam-se à vontade para ir jogar o 《Watchkeeper》, e me avisem caso tenham alguma ideia ou sugestão!

E agora, bola pra frente para fazer outras coisas, afinal, este admin também tem o próprio jogo da Steam para desenvolver, né (brincadeira

Então, o registro de desenvolvimento do 《Watchkeeper》 desta vez fica por aqui!

Até a próxima ❤
