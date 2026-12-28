---
title: "Configurando um domínio grátis para o seu blog recém-criado e aparecendo nas comunidades de webmasters"
published: 2026-06-22
created: 2026-06-22
updated: 2026-12-28
lastEdited: 2026-12-28
updateCount: 11
description: "De subdomínios gratuitos (situação atual do DNSHE, DigitalPlat DPDNS, is-a.dev, ClouDNS, dynv6), DNS do Cloudflare a sistemas de comentários, Travellings (开往), Moe-bei (萌备) e o Compromisso de Dez Anos (十年之约). Adicione domínios, interação e uma chance de ser visto ao seu blog novinho em folha."
image: ""
tags:
  - Tutorial Prático
  - Criação de Sites e Cloudflare
  - Blog Independente
  - Benefícios Oficiais para Estudantes
category: Tutoriais e guias
draft: false
alias: ""
lang: pt-BR
translationKey: posts/free-domain-and-web-community/free-domain-and-web-community
---

No post anterior, [[astro-mizuki-blog-from-zero|Como criar um blog simples com o Sayori Lite]], eu falei sobre o fluxo de escrita usando GitHub, Cloudflare Pages e o opcional Obsidian.

Depois de terminar de criar, o endereço padrão fica mais ou menos assim:

```text
https://你的项目名.pages.dev
```

Funciona, mas parece que ainda falta alguma coisa.

Agora que o blog está de pé, o próximo passo natural é arrumar um domínio decente para ele e dar as caras em algumas comunidades de webmasters (donos de sites). Não para conseguir tráfego imediato, mas para fazer com que esse site deixe de ser apenas "um projeto no meu computador" e se torne "um cantinho com nome próprio na internet".

## Domínio gratuito já dá para o gasto (Status atualizado em dezembro de 2026)

Se você não quiser comprar um domínio agora, pode começar treinando com um subdomínio gratuito.

Antigamente, eu usava bastante o DNSHE:

[https://my.dnshe.com/](https://my.dnshe.com/)

![[Pasted image 20260623151351.png]]

No entanto, dei uma revisada em dezembro de 2026 e as coisas mudaram um pouco no DNSHE: o plano gratuito básico ainda existe, mas o limite para novos usuários foi reduzido para cerca de 3 domínios. Além disso, há uma regra de reciclagem que exige renovação manual a cada 180 dias, e agora o painel oferece uma opção paga de "upgrade para vitalício" e algumas extensões pagas. Ainda serve perfeitamente para treinar, só não dá mais para tratar como aquela mamata 100% vitalícia e sem manutenção de antigamente.

Se você achar que o DNSHE ficou cheio de regras ou se estiver procurando outras alternativas gratuitas, aqui estão algumas das opções mais estáveis no meio atualmente:

- **DigitalPlat (como `dpdns.org` e outros)**: Um projeto de subdomínios gratuitos que ficou bem popular nos últimos dois anos. As extensões já entraram na Public Suffix List (PSL), o que permite alterar os servidores de nome (NS) e hospedá-los diretamente no Cloudflare para apontar para o seu blog. O antigo queridinho da galera, o `.us.kg`, acabou limitando o serviço por causa de abusos; agora, usar o `dpdns.org` deles é muito mais prático. O cadastro é feito por autenticação do GitHub.
- **is-a.dev (`你的名字.is-a.dev`)**: Um domínio gratuito de código aberto voltado para desenvolvedores. Você faz a solicitação e as alterações de DNS enviando um Pull Request (PR) diretamente no GitHub. É perfeito para blogs de tecnologia e páginas pessoais, com aquela pegada bem geek.
- **ClouDNS (extensões gratuitas como `cloudns.net`)**: Uma provedora de DNS bem tradicional. O plano gratuito vem com subdomínios grátis e suporte a registros de DNS completos. A grande vantagem é a estabilidade — não é do tipo que some do dia para a noite. As extensões são um pouco longas, mas funcionam super bem para DNS de backup ou serviços auto-hospedados (self-hosted).
- **dynv6 (`*.dynv6.net`)**: Um DDNS gratuito clássico. Se você roda um roteador personalizado, NAS em casa ou quer expor pequenos serviços com IP dinâmico, essa é uma ótima primeira opção.

Pessoalmente, eu ainda dou preferência a extensões que permitam alterar os NS diretamente para usar com o Cloudflare (como `dpdns.org` ou `cc.cd`).

![[Pasted image 20260622231201.png]]

Domínios gratuitos são ótimos para as seguintes tarefas:

- Associar um domínio personalizado ao seu blog no Cloudflare Pages
- Aprender sobre resolução de DNS
- Aprender a gerenciar coisas no Cloudflare
- Preparar subdomínios para futuros serviços auto-hospedados

E eles não servem para:

- Projetos comerciais de longo prazo
- Domínio principal para e-mails importantes
- Pontos de entrada de marca que você não pode correr o risco de perder
- Projetos nos quais você não quer assumir nenhum risco de mudança nas regras do serviço

## Códigos de indicação do DNSHE

O DNSHE possui um sistema de indicações (ajuda mútua) para conseguir subdomínios com prazos mais longos.

Vou deixar alguns códigos de indicação aqui. Se eu conseguir novos mais para frente, eu atualizo:

```text
VJC8UQYTPK
GHGMEUGWXA
VVN9QFPEUL
UUJ22RXYDC
G4HPCNW7R4
```

Se você está apenas testando um blog temporariamente, não precisa encanar com a ideia de ter algo vitalício agora. O mais importante é conseguir um domínio que funcione e fazer todo o fluxo rodar redondo.

## Domínios gratuitos oficiais no GitHub Student Developer Pack

Se você tem um e-mail acadêmico e passou pela verificação do [GitHub Student Developer Pack](https://education.github.com/pack), pode aproveitar para resgatar dois benefícios oficiais de domínios de topo (TLD) gratuitos no primeiro ano:

- **Namecheap**: Oferece um domínio de topo `.me` grátis por um ano, além de um certificado SSL também por um ano.
- **Name.com**: Oferece um domínio gratuito no primeiro ano entre algumas extensões selecionadas. As opções disponíveis e os preços de renovação aparecem na tela de checkout.

Vale lembrar que esses domínios de topo do pacote de estudante só são gratuitos no primeiro ano; a partir do segundo, a renovação volta ao preço normal. Se você não quer cadastrar cartão ou não quer se preocupar com renovações futuras, continuar usando o DNSHE mencionado acima é uma ótima pedida.

## Conectando ao Cloudflare

O uso de DNS, Pages e Tunnel está detalhado no [[cloudflare-free-tier-developer-guide|guia do plano gratuito da Cloudflare]]. Aqui, vamos focar em apenas conectar o domínio.

Depois de conseguir o domínio, o próximo passo é integrá-lo ao Cloudflare.

O fluxo mais comum é:

1. Adicionar o site no painel do Cloudflare.
2. Seguir as instruções para alterar os servidores de nome (NS) do seu domínio para os do Cloudflare.
3. Aguardar a propagação do DNS.
4. Ir até as configurações do seu projeto no Cloudflare Pages e adicionar o domínio personalizado.
5. Adicionar o registro CNAME indicado pelo Pages ou deixar que o Cloudflare configure tudo automaticamente.

Se estiver usando um subdomínio gratuito, verifique primeiro se ele aceita alteração de NS. Caso não aceite, você terá que adicionar os registros de DNS diretamente na plataforma original ou trocar para uma extensão que seja compatível com o Cloudflare.

Não precisa ter pressa nessa parte; a propagação do DNS às vezes demora um pouco. Certifique-se bem de onde o domínio raiz e o `www` / subdomínios devem apontar, para não se perder no meio do caminho alterando coisas aleatoriamente.

## Separando subdomínios para serviços auto-hospedados

Mais para frente, se você tiver um servidor para estudantes de 2 vCPUs e 2 GB de RAM (2C2G), pode planejar seus subdomínios com antecedência:

```text
vault.example.cc.cd  -> Vaultwarden
notes.example.cc.cd  -> Fast Note Sync
ntfy.example.cc.cd   -> ntfy
status.example.cc.cd -> Gatus
```

Evite amontoar todos os seus serviços debaixo do domínio raiz.

Os domínios funcionam como números de casa. Se os endereços estiverem bem organizados, fica muito mais fácil mudar de servidor, migrar dados, configurar proxies reversos ou desativar serviços no futuro.

Para ideias do que rodar no servidor, consulte este guia geral:

[[2c2g-server-service-index|O que dá para rodar num servidor estudantil com 2 núcleos e 2 GB sem sobrecarregá-lo?]]

## Como escolher entre domínios gratuitos e pagos

Eu dividiria da seguinte forma:

Domínios gratuitos são ideais para:

- Blogs recém-criados
- Aprender DNS
- Escrever tutoriais
- Testar o Cloudflare Pages
- Testar serviços auto-hospedados

Domínios pagos/oficiais são ideais para:

- Blogs que você pretende manter por muito tempo
- E-mails profissionais ou oficiais
- Divulgar o endereço no seu avatar, cartão de visitas ou na descrição de vídeos

Não quer dizer que domínios gratuitos sejam inferiores. O grande problema com projetos de longo prazo é o clássico "vai dar uma dor de cabeça enorme migrar isso depois".

Se você já tem certeza de que vai continuar escrevendo nesse blog por um bom tempo, vale muito a pena comprar um domínio de que goste. Projetos pessoais servem justamente para nos dar esses pequenos luxos; quando gostamos do nome do site, dá ainda mais vontade de mantê-lo atualizado.

# Dando as caras nas comunidades de webmasters

Com o domínio configurado, vale a pena dar uma olhada em algumas comunidades de webmasters.

A ideia não é sair fazendo spam ou publicidade barata, mas sim se inserir em um ambiente onde as pessoas ainda mantêm o hábito de escrever em blogs. O maior perigo de um blog independente é acabar virando um diário que você joga contra a parede de um quarto vazio. Ver como os outros escrevem, personalizam seus sites e trocam links ajuda muito a manter a motivação lá em cima.

## Travellings (开往)

O Travellings (开往) é um projeto de linkagem cooperativa (webring):

[https://www.travellings.cn/](https://www.travellings.cn/)

A proposta é super simpática. Você adiciona um botão ou link do "Travellings" no seu site e, quando um visitante clica nele, ele é redirecionado aleatoriamente para outro blog independente que faz parte do projeto.

Como participar:

[https://www.travellings.cn/docs/join.html](https://www.travellings.cn/docs/join.html)

Recomendado para blogs que já contam com algum conteúdo.

Evite se inscrever se a sua página inicial ainda estiver totalmente vazia. Escreva alguns artigos primeiro para garantir que quem cair no seu site pelo botão tenha algo interessante para ler.

## Moe-bei (萌备)

O Moe-bei (萌备) é o "registro ICP do Reino Moe":

[https://icp.gov.moe/](https://icp.gov.moe/)

Página de inscrição:

[https://icp.gov.moe/join.php](https://icp.gov.moe/join.php)

Não confunda com o registro oficial do governo chinês (ICP). É mais uma brincadeira saudável da comunidade de entusiastas de cultura pop/anime e sites pessoais para servir como um selo divertido no rodapé e portal de entrada para a comunidade.

A página oficial exige alguns requisitos para o conteúdo do site, como ser estritamente não comercial, não conter conteúdos ilegais ou de "área cinzenta", ter o site ativo com conteúdo real, rodar em HTTPS e possuir estabilidade para acesso de longo prazo.

Se o estilo do seu site combinar com a proposta, vale a pena pedir o seu selo "Moe-bei" e colocá-lo no rodapé. Não serve para nada prático, mas dá uma cara super charmosa de "site pessoal clássico".

## Compromisso de Dez Anos (十年之约)

Compromisso de Dez Anos:

[https://www.foreverblog.cn/](https://www.foreverblog.cn/)

A ideia central é um juramento de amizade com a própria escrita: manter o blog no ar de forma ativa e atualizada por pelo menos dez anos a partir da data de adesão.

Pode soar um pouco "chūnibyō" (romântico/exagerado), mas eu acho o conceito incrível.

No entanto, o projeto exige que o seu site já esteja no ar há pelo menos um ano para poder se inscrever, então o jeito é esperar um pouco. Mas, claro, se o seu site já tiver esse tempo de vida, com certeza vale a pena tentar a inscrição, rs.

## Jiu-Chan (揪蝉)

Jiu-Chan (揪蝉):

[https://hi.jiuchan.org/docs](https://hi.jiuchan.org/docs)

É uma plataforma de indexação e descoberta de sites pessoais. Funciona de um jeito parecido com um feed de "descobertas aleatórias" para blogs independentes.

Se o seu blog já tiver alguns posts publicados, vale a pena dar uma olhada na documentação de envio deles. Para sites novos, a relevância dessas plataformas não é explodir em acessos da noite para o dia, mas sim dar a chance para as pessoas irem pulando de site em site até te encontrarem.

# BlogFinder

[BlogFinder - Descubra excelentes blogs pessoais](https://bf.zzxworld.com/)

## Lista de Blogs Independentes em Chinês

GitHub: [https://github.com/timqian/chinese-independent-blogs](https://github.com/timqian/chinese-independent-blogs)

Este repositório reúne blogs independentes de língua chinesa. Ele funciona como um índice mantido a longo prazo, contendo o link do blog, RSS, breve descrição e tags.

Para quem é indicado:

- Quem tem um blog estável
- Possui feed RSS
- Publica conteúdo predominantemente autoral
- Deseja ser indexado publicamente

Hoje em dia, muita gente deixou de assinar blogs ativamente, já que a informação costuma ser filtrada e entregue por algoritmos de redes sociais. Esse diretório preserva uma forma clássica mas maravilhosa de consumir conteúdo: "se eu gosto de você, eu assino seu feed".

Se quiser enviar o seu site, lembre-se de configurar estas coisas primeiro:

```text
站名
站点 URL
RSS URL
一句话介绍
主题标签
```


# Outras alternativas de domínios gratuitos

O DNSHE não é o único caminho. Deixo aqui mais algumas alternativas que já vi por aí:

[Coleção de domínios gratuitos atualmente disponíveis para registro e compatíveis com o Cloudflare](https://www.nodeloc.com/t/topic/70964?u=amiya_desi)

[https://domain.stackryze.com/](https://domain.stackryze.com/) Dica amigável: é possível registrar até quatro domínios, mas atualmente apenas as extensões .in e .cc podem ser apontadas para o Cloudflare.

Este é um post excelente no fórum Nodeloc com uma compilação bem completa de recursos.

### Domínio nativo do GitHub Pages

Se você não quiser quebrar a cabeça com serviços de domínio agora, o próprio GitHub Pages já te fornece um:

```text
你的用户名.github.io
```

O Cloudflare Pages também oferece um:

```text
你的项目名.pages.dev
```

A rigor, esses não são "seus domínios", mas são mais do que suficientes para escrever posts e exibir seus projetos. Quando você se decidir, pode comprar um domínio próprio sem pressa.

## Adicionando um sistema de comentários ao blog

Como prometido no post anterior, aqui está a parte sobre os sistemas de comentários.

Dá para manter um blog ativo perfeitamente sem uma seção de comentários. Porém, se você escreve tutoriais, compartilha experiências ou documenta soluções para bugs, receber um simples "isso me salvou!" ou "tive um problema um pouco diferente no passo 3" ajuda muito no aprendizado e na troca de ideias. Além disso, ter uma seção de comentários facilita bastante o recebimento de feedbacks em comparação com canais mais formais como e-mail.

Estes são os sistemas de comentários que considero mais adequados para blogs estáticos pessoais hoje em dia:

### Twikoo

[https://twikoo.js.org/](https://twikoo.js.org/)

GitHub: [https://github.com/twikoojs/twikoo](https://github.com/twikoojs/twikoo)

O Twikoo é muito popular na comunidade de blogs pessoais chineses. Ele traz suporte a comentários anônimos, notificações por e-mail, emojis e um painel de administração integrado.

Existem várias opções de implantação: Vercel, Netlify, Cloud Functions ou Docker self-hosted. Para estudantes, a hospedagem gratuita na Vercel costuma ser o caminho mais simples e prático.

Vantagens:

- Comunidade ativa e documentação detalhada (embora muito voltada ao ecossistema chinês)
- Custo de hospedagem totalmente zero
- Painel administrativo completo para moderar, apagar e responder mensagens
- Suporte a notificações por e-mail e WeChat

Desvantagens:

- Exige a configuração de um banco de dados (como o plano gratuito do MongoDB Atlas, Vercel KV ou banco próprio)
- Ao usar bancos de dados de terceiros, os dados não ficam inteiramente sob seu controle direto

### Giscus

[https://giscus.app/](https://giscus.app/)

GitHub: [https://github.com/giscus/giscus](https://github.com/giscus/giscus)

O Giscus utiliza o GitHub Discussions como infraestrutura para os comentários. Os leitores precisam fazer login com uma conta do GitHub para comentar.

Vantagens:

- Os dados ficam armazenados diretamente no repositório do seu GitHub
- Não exige nenhuma infraestrutura ou implantação adicional
- Excelente para blogs de tecnologia, onde o público-alvo geralmente já tem conta no GitHub
- Suporte nativo a formatação Markdown e destaque de sintaxe em códigos

Desvantagens:

- Exige login obrigatório com o GitHub
- Leitores fora da área técnica podem achar chato ter que criar uma conta no GitHub apenas para comentar
- Os comentários ficam vinculados ao repositório; se você mudar de repositório, terá que migrá-los

### Artalk

[https://artalk.js.org/](https://artalk.js.org/)

GitHub: [https://github.com/ArtalkJS/Artalk](https://github.com/ArtalkJS/Artalk)

O Artalk é um sistema auto-hospedado (self-hosted) que exige a execução de um serviço de backend. Se você já tem um servidor 2C2G, pode colocá-lo para rodar facilmente via Docker.

Vantagens:

- Controle absoluto e total sobre os seus dados
- Suporte para gerenciar múltiplos sites em um único painel
- Recursos super completos: notificações por e-mail, Telegram, captcha anti-spam e painel administrativo

Desvantagens:

- Exige a contratação de um servidor
- É mais um serviço que você precisa monitorar, atualizar e fazer backups
- Rodar mais um serviço em uma máquina de 2C2G exige que você fique de olho no consumo de memória

### Qual seria a minha escolha?

Se você acabou de criar o seu blog e não tem um servidor próprio, recomendo começar com o Giscus ou o Twikoo (hospedado na Vercel).

Caso você já tenha um servidor dedicado e o seu público não seja composto exclusivamente por desenvolvedores, vale a pena dar uma olhada no Artalk.

Se você não quiser mexer com sistemas de comentários agora, tudo bem também. Foque em escrever seus posts primeiro; quando começar a receber visitas recorrentes, você adiciona essa parte. O sistema de comentários não é o coração do blog, o conteúdo sim.

## Onde mais posso divulgar o meu link?

- Página de blogrolls (links de amigos): faça parcerias com blogs que escrevem sobre assuntos parecidos
- Perfil do GitHub: coloque o link do blog na sua página pessoal do perfil
- Bio do Bilibili, YouTube ou Instagram/Red: coloque os links dos artigos correspondentes nos seus vídeos de tutorial
- Assinatura de fóruns como Linux DO ou V2EX: respeite sempre as regras das comunidades para não fazer spam
- README de projetos open-source: se o repositório tiver relação com o seu post, coloque um link para a documentação ou tutorial

Criar múltiplos caminhos de entrada para o seu site naturalmente trará mais visitantes para ele.

## Dados de tráfego: Sabendo se alguém andou passando por aqui

Depois de adicionar o domínio e aparecer nas comunidades, a curiosidade inevitavelmente vai bater: será que alguém realmente está lendo o meu blog?

Aqui estão algumas alternativas leves para monitorar isso:

- **Umami**: [https://umami.is/](https://umami.is/). Você pode auto-hospedar ou usar a versão gratuita oficial deles. Interface muito limpa e dados sob seu controle.
- **Cloudflare Web Analytics**: Se você já usa o Cloudflare, o recurso nativo de análise web deles é gratuito e não exige adicionar nenhum código extra no site. Dá para monitorar tudo direto pelo painel de controle.
- **Plausible**: [https://plausible.io/](https://plausible.io/). É focado em planos pagos, mas permite que você faça a auto-hospedagem por conta própria.
- **Não instalar nenhuma análise**: Também é uma opção perfeitamente válida. Um blog pessoal não é um e-commerce ou site comercial; dá para viver muito bem sem se preocupar com métricas.

A minha sugestão para começar é usar o Cloudflare Web Analytics (até porque você provavelmente já estará usando o Cloudflare). Se um dia sentir que precisa de mais detalhes, aí sim você parte para algo como o Umami.

E não fique bitolado olhando os números todo dia. Escrever conteúdos novos é infinitamente mais produtivo do que ficar atualizando a tela de estatísticas.

## Palavras finais

Não queira que o seu blog recém-nascido seja 100% perfeito logo no primeiro dia.

Se um domínio gratuito funciona, use-o; se o Cloudflare está resolvendo os registros, coloque para rodar. Vá se inscrevendo nas comunidades aos poucos e deixe para quebrar a cabeça com comentários depois.

O que realmente importa é continuar escrevendo.

O domínio, o selo de registro, o webring, os botões e a caixa de comentários são apenas enfeites para deixar o blog com cara de "site de verdade". Os seus artigos é que são a verdadeira base que sustenta tudo isso.
