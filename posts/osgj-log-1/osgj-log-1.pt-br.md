---
title: "Diário de Desenvolvimento de Watchkeeper 01: Guardando o Presente, Olhando para o Futuro"
published: 2026-11-27
created: 2026-11-27
updated: 2026-11-27
lastEdited: 2026-11-27
updateCount: 0
description: Primeiro diário de desenvolvimento, registrando ideias do processo.
image: ""
tags:
  - Desenvolvimento de jogos
  - Design de jogos
category: Registro pessoal
draft: false
lang: pt-BR
translationKey: posts/osgj-log-1/osgj-log-1
alias: ""
---
Recentemente, voltei a participar de Game Jams!

Desta vez, estou participando da Competição de Desenvolvimento de Jogos Open Source de 2026.

O tema desta competição open source é "Guardar · Olhar" (守·望), e o jogo que estou desenvolvendo no momento se chama, de forma bem direta, *Watchkeeper* (《守望》).

Mas, embora o nome tenha saído rápido, sobre como o jogo realmente deveria ser, eu passei bons dias quebrando a cabeça...

# O Motivo

Ao ver o tema "Guardar · Olhar", a primeira coisa que me veio à mente foi o tempo. Não tem jeito, este admin aqui já fez várias coisas relacionadas a tempo e realmente gosta disso, haha.

"Guardar" pode ser manter algo do presente, enquanto "Olhar" pode ser olhar para um futuro que ainda não aconteceu.

Como meus jogos anteriores 《[DelayTrace](https://amiya-desi.itch.io/delaytrace)》 e 《[Last Minute Echo](https://amiya-desi.itch.io/last-minute-echo)》, e o ainda mais antigo 《[TimeRewindLinker](https://amiya-desi.itch.io/time-rewind-linker)》.

Antes, quando estava desenvolvendo *Delay Trace*, cheguei a projetar três estados: passado, presente e futuro.

Talvez eu realmente goste dessa vibe de "trindade".

O Um gera o Dois, o Dois gera o Três, e o Três gera todas as coisas!

Mas, desta vez, eu quis tentar algo um pouco diferente.

E se o futuro não for fixo?

O jogador poderia viajar para o futuro para ver no que o mundo atual se transformaria se continuasse se desenvolvendo, ou voltar ao presente para mudar algumas coisas, e então ir para o futuro de novo para ver que tipo de mudança suas ações recentes realmente causaram.

Porém, além do presente afetar o futuro, o futuro na verdade também pode afetar o presente.

O exemplo mais simples é o jogador obter certas informações no futuro, e essas informações o ajudarem a realizar coisas no presente que antes seriam impossíveis.

Mesmo que o jogador mude o presente, fazendo com que o futuro que ele tinha visto antes já não possa mais acontecer, ele ainda se lembraria daquele futuro.

Para o mundo, seria algo que ainda não aconteceu, ou que talvez nunca aconteça; mas para o jogador, já seria um passado vivido na pele.

Eu gosto bastante dessa sensação de deslocamento no tempo.

Foi assim que nasceram os três conceitos centrais iniciais:

**Guardar, Olhar, Lembrar**

Claro, na época eu não fazia ideia de quantas vezes eu ainda refaria essa ideia que parecia tão legal...

# Do 3D para o 2D

O *Watchkeeper* inicial na verdade era um jogo 3D, e ainda por cima um jogo em pixel art 3D com visão isométrica.

Na época, imaginei um mundo formado por ilhas flutuantes, cheio de engrenagens giratórias, ilhas à deriva e vários caminhos que exigiam que você ficasse indo e vindo entre duas eras para conseguir passar.

O jogador poderia até mesmo alternar o tempo no meio do pulo, para cair numa plataforma que só existia na outra época.

Parece legal, né?

Aí eu mesmo fui testar e jogar.

Não era divertido (tristeza.

Na real, todas as mecânicas técnicas já estavam implementadas, mas simplesmente não tinha muita graça de jogar, e também não refletia muito bem o "Guardar" e o "Olhar".

Basicamente, o que o jogador fazia era fixar um objeto, viajar para o outro mundo e depois passar por ele.

E por que fixar? Por que viajar? Parece que não importava muito.

Depois tentei cenários internos, diferentes ângulos de câmera, diferentes estilos de arte e até bolei uma versão da história onde a filha salvava o pai.

No fim, acabei descartando tudo, um por um.

Até que, mais tarde, de repente pensei: por que diabos tem que ser um jogo 3D?

Foi assim que chegamos à versão atual, um jogo 2D side-scroller em pixel art.

Além disso, eu pessoalmente adoro o level design de metroidvanias, especialmente ficar correndo pra todo lado no jogo pra ver se não deixei passar nada.

Se o jogo me der dois caminhos e um deles parecer obviamente a rota principal, é muito provável que eu vá primeiro pelo outro (risos.

Por isso, espero que *Watchkeeper* possa trazer esse tipo de experiência de exploração aos jogadores.

# Afinal, o que é "Guardar"?

Esse foi um problema que eu e Qixian discutimos repetidas vezes nos últimos dias de desenvolvimento.

O design inicial de "Guardar" era, na verdade, bem simples: consistia em fixar o estado atual de um objeto para que ele continuasse assim no futuro.

Mas, mais tarde, durante uma discussão, Qixian propôs uma ideia que eu gostei bastante:

**Por que guardar um instante precisa obrigatoriamente parar o movimento das coisas no presente?**

Por exemplo, imagine uma plataforma subindo e descendo continuamente agora.

O jogador usa "Guardar" quando a plataforma sobe até uma certa altura, registrando a posição dela naquele exato momento.

Contudo, no presente, a plataforma continuará subindo e descendo.

Quando o jogador viaja para o futuro, a plataforma que originalmente estaria parada no fundo por estar quebrada, aparecerá na altura que o jogador havia registrado antes.

O jogador guardou um instante e entregou esse instante ao futuro.

E o mundo do presente continuaria girando.

Na hora, achei que era um design muito bom!

Além disso, se o jogador só puder guardar um objeto por vez, cada vez que ele escolhe guardar algo novo, isso também significa abandonar o que ele havia guardado antes.

Isso já é capaz de criar umas combinações bem interessantes.

# Afinal, o que o tempo vai mudar?

Para evitar que o jogo vire um amontoado de mecanismos sem nenhuma conexão, na versão atual tentei resumir a influência do tempo sobre diferentes coisas em algumas regras mais uniformes:

- **Madeira**: Pontes, escadas e caixas de madeira apodrecerão aos poucos com o tempo.
    
- **Pedra**: Paredes já rachadas desabarão no futuro, o que também pode acabar criando novos caminhos.
    
- **Água**: O fluxo de água aberto agora vai se acumular no futuro, podendo erguer objetos ou inundar certos lugares.
    
- **Plantas**: Plantas com acesso a água e luz crescerão continuamente, podendo formar novas rotas de escalada ou bloquear o caminho original.
    
- **Mecanismos**: Máquinas em funcionamento contínuo vão parar no futuro, e o jogador pode escolher preservar seu estado em um momento específico para o futuro.


Por exemplo, uma caixa de madeira comum.

O jogador pode empurrá-la no presente, e essa mudança de posição também afetará o futuro.

Se o jogador guardar a caixa de madeira, ela não vai apodrecer no futuro e pode até boiar com o nível da água do futuro, tornando-se uma plataforma para o jogador subir.

Mas, depois que o nível da água subir, outros caminhos em outros lugares que antes podiam ser atravessados também podem ser inundados.

O crescimento das plantas também é bem interessante. Embora as videiras que crescem possam ajudar o jogador a chegar em lugares altos, plantas exuberantes demais podem bloquear uma porta.

Portanto, às vezes o jogador precisará guardar o estado da planta antes dela crescer, e outras vezes, vai precisar deixá-la crescer à vontade.

Eu espero que o jogador possa se familiarizar aos poucos com essas regras e depois tente combiná-las para usar.

E até de repente pensar: "Opa, será que dá pra usar isso assim também?"

Essa é provavelmente uma das minhas experiências favoritas quando jogo jogos de puzzle.

Claro, o que eu falei acima é principalmente sobre as minhas ideias de design para o jogo *Watchkeeper*. Quanto a como essas ideias realmente ficarão depois de se tornarem um jogo, e em que tipo de monstrinho eu acabei transformando o jogo nesses últimos dias...

Vou deixar para falar sobre isso no próximo diário de desenvolvimento, hehe.

Então, este diário de desenvolvimento fica por aqui!

Até a próxima ❤
