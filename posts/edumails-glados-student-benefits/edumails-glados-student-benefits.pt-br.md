---
title: "Guia de Benefícios Oficiais para E-mails Estudantis de Universidades Chinesas: GitHub Student Developer Pack, JetBrains, Azure e Alibaba Cloud"
published: 2026-06-27
created: 2026-06-27
updated: 2026-12-28
lastEdited: 2026-12-28
majorUpdated: 2026-12-28
updateCount: 14
description: "Um compilado dos benefícios oficiais ainda ativos para e-mails edu.cn de universidades chinesas e para o GitHub Student Developer Pack (revisado em dezembro de 2026). Saiba diferenciar o que pode ser resgatado diretamente com o e-mail do que exige o GitHub Student Pack, além de dicas sobre verificação de domínio swot, mudanças no Zed/Cursor/Copilot, descontos educacionais da Apple e a diferença entre o Unity original e a versão chinesa Tuanjie Engine."
image: ""
tags:
  - Tutorial prático
  - Benefícios oficiais de estudante
  - E-mail educacional
  - GitHub
  - Serviços em nuvem
category: Tutoriais e guias
draft: false
alias: ""
lang: pt-BR
translationKey: posts/edumails-glados-student-benefits/edumails-glados-student-benefits
---

Tem gente que só descobre na formatura que a universidade já tinha criado um e-mail gratuito para cada aluno.

Como na China tudo funciona à base de SMS e código de verificação no celular, quem não mexe muito com computador às vezes nem sabe se tem um e-mail comum (na verdade, se você usa o QQ, já tem um `QQ号@qq.com` pronto para usar, e você também pode dar uma olhada no meu artigo explicativo [[email-guide|Introdução a E-mails]]), muito menos vai se dar ao trabalho de vasculhar o portal do aluno da faculdade.

Mas a grande maioria das universidades oferece um e-mail `@xxx.edu.cn` no site oficial ou no portal do aluno. Ele serve para receber avisos do dia a dia e, de quebra, serve para validar um monte de ferramentas de desenvolvimento e acadêmicas do exterior.

O fluxo que achei mais prático é: primeiro recuperar o e-mail da faculdade, dar uma checada se o domínio não está "sujo", depois pegar os dois mais usados (o GitHub Student Pack e a licença da JetBrains). Mais tarde, se precisar de servidor, armazenamento em nuvem ou for comprar algum dispositivo da Apple, é só voltar aqui e conferir o item correspondente.

Se quiser ver uma lista ainda mais completa, vale a pena dar uma olhada neste [Visão Geral de Benefícios de E-mail Acadêmico](https://nav.edumails.cn) organizado por outra pessoa. Este post aqui mistura duas coisas: um pouco do meu histórico de resgates antigos e o status atualizado que verifiquei recentemente nos canais oficiais.

A primeira versão foi escrita em 27 de junho de 2026, e a revisão mais recente foi feita em **25 de dezembro de 2026**. As políticas estudantis mudam muito rápido; este post garante apenas a situação do dia em que fiz a verificação. Na hora de resgatar, o que vale é o site oficial e a página de finalização da compra no dia.

O GLaDOS listado abaixo é apenas um registro de resgate antigo, não garanto que o plano antigo continue ativo. Quanto aos serviços que foram descontinuados ou reduzidos recentemente, como Zed, Cursor e Copilot Student Pro, já detalhei tudo logo abaixo.

Este artigo serve como um portal geral. O passo a passo detalhado de cada ferramenta eu separei em posts individuais:

- **Cotas de IA e Gerenciamento de Configuração**: [[anyrouter-sharedchat-cc-switch-student-guide|Como estudantes usam cotas oficiais de IA, AnyRouter, SharedChat e cc-switch para gerenciar ambientes de desenvolvimento]]
- **Servidor Azure no Japão**: [[azure-students-100-credit-guide|Resgate US$ 100 e crie um VPS no Japão usando o portal ou PowerShell]]
- **Cupom de 300 RMB da Alibaba Cloud**: [[aliyun-student-300-voucher-guide|O que comprar com o cupom estudantil de 300 RMB da Alibaba Cloud: um guia para não desperdiçá-lo]]
- **Suíte Gratuita da Cloudflare**: [[cloudflare-free-tier-developer-guide|O que a camada gratuita da Cloudflare oferece aos desenvolvedores: o pacote de bondade cibernética sem gastar nada]]
- **Domínios Gratuitos e Domínios do Student Pack**: [[free-domain-and-web-community|Configure um domínio gratuito para o seu blog recém-criado e marque presença na comunidade]]

## Antes de começar: recupere o e-mail e verifique se o domínio da faculdade não está banido

Não há segredo para conseguir o e-mail: basta entrar no portal do aluno ou no sistema integrado da faculdade, procurar por "e-mail estudantil" (ou similar) e ativá-lo usando sua matrícula. Aproveite e baixe os relatórios de matrícula em chinês e inglês do CHSI (Xuexin) no seu computador. Hoje em dia, os sites estrangeiros estão muito espertos: muitas vezes eles rejeitam solicitações feitas apenas por validação de e-mail e pedem o envio de comprovantes adicionais.

Mas antes de sair se cadastrando em tudo, dê uma passada no repositório [JetBrains/swot](https://github.com/JetBrains/swot) no GitHub. Procure se o sufixo da sua universidade está listado no [Diretório de Universidades Chinesas edu.cn (lib/domains/cn/edu)](https://github.com/JetBrains/swot/tree/master/lib/domains/cn/edu), e dê uma olhada na [Lista Negra de Abusos (abused.txt)](https://github.com/JetBrains/swot/blob/master/lib/domains/abused.txt) e na [Lista de Desativados (stoplist.txt)](https://github.com/JetBrains/swot/blob/master/lib/domains/stoplist.txt). Uma infinidade de descontos estudantis no exterior usa esse repositório diretamente como whitelist de instituições de ensino.

Se o e-mail da sua faculdade tiver sido muito explorado por veteranos ou vendedores de contas no passado e acabou caindo na lista negra, a quantidade de coisas que você conseguirá resgatar por validação automática de e-mail será muito reduzida. Passar por isso é de cair o queixo (triste).

Mesmo se estiver na lista negra, ainda há formas de contornar. Tanto o JetBrains quanto o GitHub Education permitem o envio de uma verificação manual: basta enviar o relatório do CHSI e uma foto nítida da sua carteirinha de estudante e aguardar alguns dias para conseguir a autorização do mesmo jeito. Se achar que sua faculdade foi banida por engano, você também pode abrir um PR no repositório `swot` ou enviar um e-mail para o suporte deles para perguntar.

## No final de 2026 estes benefícios mudaram, não perca tempo com tutoriais antigos

Outro lembrete importante: muitos daqueles tutoriais de um ou dois anos atrás já não funcionam mais. Eu mesmo revisei tudo no final de 2026 e vários benefícios antigos fecharam as portas ou sofreram cortes severos. Por exemplo, eu cheguei a aproveitar de graça o plano de estudante do Zed por um ano, que dava US$ 10 mensais em créditos de Agent e autocompletar ilimitado, mas depois de ser abusado por contas falsas, eles simplesmente suspenderam novas inscrições (detalhes em [zed.dev/education](https://zed.dev/education)). Felizmente, o editor em si continua gratuito, então dá para continuar programando configurando sua própria chave de API ou usando um Agent local.

O Cursor teve um destino parecido: a promoção que dava um ano grátis do Pro pelo SheerID foi encerrada no final de junho de 2026, restando apenas esperar por algum código promocional em eventos de campus. O Copilot Student Pro, na verdade, já deixou de existir; foi rebatizado como GitHub Copilot Student. O autocompletar de código continua de bom tamanho, mas os modelos de chat não podem ser alternados livremente para as versões topo de linha como antes, funcionando agora com alocação automática e cota limitada. O Canva Pro também não está mais no pacote de estudantes, e os créditos da DigitalOcean mudaram. Na hora de pegar, o melhor é sempre se basear nas páginas oficiais atualizadas (risos).

## Garanta primeiro o GitHub Student Pack e o JetBrains

O [GitHub Student Developer Pack](https://education.github.com/pack) continua no topo da lista.

Ele por si só já garante o GitHub Pro, mas o mais importante é que um monte de benefícios parceiros super úteis dependem dele. Sem passar por essa etapa, você simplesmente não consegue resgatá-los. Ultimamente, a aprovação do `.edu.cn` para a China está bem mais rigorosa, por isso recomendo deixar o certificado de matrícula em inglês do CHSI, seu nome real e os dados de geolocalização bem consistentes antes de enviar, para tentar aprovar de primeira.

A [licença de estudante da JetBrains](https://www.jetbrains.com/community/education/#students) para a suíte completa (IDEA, PyCharm, WebStorm, CLion, Rider, GoLand, etc.) é gratuita durante todo o período de estudos. Se o seu e-mail não tiver sido banido pelo `swot`, o processo leva apenas alguns minutos. Se o domínio estiver bloqueado, basta clicar na autenticação integrada com a conta do GitHub na página, ou escolher a opção de Documento Oficial para enviar o comprovante do CHSI, pulando a restrição de domínio.

## Diferencie o que dá para pedir direto com `.edu.cn` do que exige o GitHub Student Pack

O Azure for Students e a suíte completa da JetBrains são os mais amigáveis: funcionam tanto solicitando direto com o e-mail da faculdade quanto pelo Student Pack.

Notion Plus, Autodesk, Figma e Shapr3D também podem ser solicitados diretamente nos sites oficiais usando o e-mail acadêmico acompanhado de um comprovante de matrícula. Além disso, a Microsoft Store chinesa costuma dar 10% de desconto direto na compra de aparelhos Surface.

Mas o Termius Pro é bem restrito: não aceita e-mail direto, sendo obrigatório passar primeiro pelo GitHub Student Pack e fazer login associado à conta aprovada para liberar a gratuidade.

Heroku, MongoDB, Codespaces, Camber, o primeiro ano de domínio `.me` da Namecheap, o 1Password e vários cursos online parceiros funcionam da mesma forma: todos dependem do Student Pack. Portanto, passar primeiro pela validação do GitHub é o caminho mais prático.

Organize aqui uma tabela rápida de consulta de acordo com as formas de resgate. Basta dar uma olhada antes de tentar para saber qual caminho seguir:

| Projeto | Solicitação direta por `.edu.cn` | GitHub Student Pack | CHSI / Identidade Estudantil | Status real atual |
| ------------------------------------------------------ | ----------------- | ------------ | ---------------- | --------------------------- |
| Azure for Students (US$ 100/ano) | Sim | Sim | — | A partir dos 18 anos, não é preciso cartão; ambos os canais funcionam |
| Suíte completa JetBrains | Desde que o domínio não esteja na lista negra do `swot` | Integração disponível | Permite análise manual | O mais garantido; em último caso, envie o comprovante do CHSI |
| Notion Education (Plano Plus) | Sim | Sim | — | Use o e-mail acadêmico para migrar para o Personal Plus, sem limite de upload |
| Comunidade de Educação Autodesk (Maya/CAD/Fusion) | Sim | — | Apoiado por relatório do CHSI | Renovação anual; de graça durante o período de estudos |
| Figma Education / Shapr3D Education | Sim | — | Apoiado por carteirinha ou comprovante | A verificação do Figma para a China anda bem rigorosa; tire fotos nítidas dos documentos |
| Microsoft Store China / Microsoft 365 | Depende do convênio da faculdade | — | — | 10% de desconto constante em produtos como Surface na Microsoft Store chinesa usando o e-mail acadêmico |
| Termius Pro & Team | Não | **Requer o Pack** | — | Excelente cliente SSH multiplataforma, mas não aceita e-mail direto |
| Heroku / MongoDB / Codespaces / Camber | Não | **Requer o Pack** | — | Todos integrados na página do Pack |
| Domínio `.me` Namecheap / Name.com / 1Password / Sentry / Cursos parceiros | Não | **Requer o Pack** | — | Todos são benefícios de parceiros do Student Pack |
| Cupom de 300 RMB da Alibaba Cloud | Suportado em alguns canais | — | Validação CHSI via Alipay | A aplicação do desconto depende da página de pagamento |
| OSCA Cloud Alliance (CAS) 1TB | Sim | — | Suporta login CARSI | Compatível com S3, pode ser montado como unidade de disco no Windows |
| Descontos da Apple & Apple Music | — | — | UNiDAYS / CHSI via Alipay | Preços especiais constantes da Apple; brindes adicionais na campanha de volta às aulas |

## Entenda os créditos de nuvem primeiro: o que é saldo em dinheiro e o que é cota mensal

Estes itens abaixo foram verificados por mim diretamente nos sites oficiais em outubro de 2026. O Azure e o Alibaba Cloud você valida por conta própria; Heroku, MongoDB, Codespaces e Camber vêm todos no GitHub Student Pack.

| Item | Como resgatar | O que oferece | Validade e renovação | Leia antes de resgatar |
| ----------------------------------------------------------------------------------------------------------------------------- | ------------- | ------------------------------------------ | ---------------------- | ------------------------ |
| Azure for Students | Solicitação direta com e-mail acadêmico ou via Student Pack | US$ 100 em créditos de serviços Azure | 12 meses, renovável enquanto for estudante | Ter pelo menos 18 anos, estudante de ensino superior em tempo integral; não precisa de cartão de crédito |
| [Alibaba Cloud - Programa Yinggong Kaiwu](https://university.aliyun.com/course/promotion25-activity?clubTaskBiz=subTask..12655012..10273..&userCode=gv5jbukv) | CHSI (Xuexin) / E-mail acadêmico | Cupom de estudante de 300 RMB | Um por ano enquanto mantiver o status de estudante, válido por 1 ano | Só abate em alguns produtos específicos; confira no carrinho antes de fechar |
| Heroku | Apenas via GitHub Student Pack | US$ 13 mensais de crédito na plataforma | 24 meses consecutivos, expira no fim do mês se não for usado | Exige cartão de crédito ou débito válido; se passar do limite, cobra direto |
| MongoDB Atlas | Apenas via GitHub Student Pack | US$ 50 em créditos Atlas, mais benefícios de certificação | Válido por 90 dias após gerar o código de resgate | Exige cartão de crédito ou PayPal; não são US$ 200 em dinheiro |
| GitHub Codespaces | Apenas via GitHub Student Pack | Plano Pro: 180 horas-núcleo por mês + 20 GB/mês de armazenamento | Reseta mensalmente | Uma máquina de 2 núcleos roda por aprox. 90 horas; armazenamento é cobrado à parte |
| Camber Student | Apenas via GitHub Student Pack | 40 horas de CPU, 5 horas de GPU, 50 GB de armazenamento e 50 mensagens de agente por mês | Disponível enquanto for estudante; confira no painel de controle | Não garante acesso a qualquer modelo de GPU |

Todos esses são créditos para dedução de serviços, ou seja, não dá para sacar em dinheiro. Quando expirar, você precisará passar pelo processo de validação de novo para renovar; nada se renova sozinho no piloto automático.

### Azure: US$ 100 por ano, o mais tranquilo porque não pede cartão

O [Azure for Students](https://azure.microsoft.com/en-us/free/students/) é, na minha opinião, o primeiro que você deveria resgatar. Sem precisar cadastrar cartão de crédito, você ganha US$ 100 para abater na maioria dos serviços do Azure ao longo de 12 meses.

O papo de "US$ 100 todo ano" que o pessoal vive repetindo por aí significa, para ser exato, que você pode se re-autenticar anualmente enquanto estiver estudando; não é que eles vão depositar mais dinheiro na sua conta magicamente de forma automática.

De acordo com os [termos oficiais](https://azure.microsoft.com/en-us/pricing/offers/ms-azr-0170p/), você precisa ter pelo menos 18 anos, ser estudante universitário em tempo integral e passar na verificação do e-mail acadêmico ou do Student Pack. Cuidado para não clicar sem querer no "Azure for Students Starter" — esse é outro plano e não vem com os US$ 100.

Dá de sobra para rodar uma API simples, entregar trabalhos da faculdade ou treinar deploy na nuvem. Só que existem limitações de regiões e cotas, então não ache que dá para sair criando qualquer GPU ou modelos pagos do Marketplace livremente. Assim que os créditos acabarem, a assinatura é suspensa automaticamente, a menos que você faça a bobagem de atualizar manualmente para o plano de pagamento por uso ("pay-as-you-go").

Escrevi um passo a passo detalhado sobre como resgatar, quais especificações gratuitas evitar para não ter surpresas e como criar uma maquininha na região do Japão no [[azure-students-100-credit-guide|Tutorial de Servidor de Estudante do Azure]], abordando tanto o caminho pelo painel web quanto via PowerShell.

## Coisas que vale a pena resgatar no GitHub Student Pack

Todos os itens abaixo fazem parte do [GitHub Student Developer Pack](https://education.github.com/pack). Depois de ter sua conta de estudante aprovada, basta entrar na página de parceiros e ir ativando um por um.

### 1. Termius Pro e outras ferramentas úteis

- **Termius Pro & Team**: Meu cliente SSH favorito para me conectar às minhas instâncias da Alibaba Cloud e do Azure. Ele tem uma interface super limpa e sincroniza suas chaves e configurações de hosts de forma criptografada entre vários dispositivos. Só um aviso importante: **você não consegue resgatar isso direto no site deles usando o `.edu.cn`; precisa fazer login vinculando sua conta aprovada do GitHub Student Pack**.
- **GitHub Copilot Student**: Como mencionei antes, a antiga versão Pro completa já era; o que restou agora é o autocompletar de código ilimitado com um limite básico de chat usando modelos automáticos, o que ainda é bem prático para fazer trabalhos e criar scaffolds.
- **Domínio no Namecheap / Name.com no primeiro ano**: Dá para descolar um domínio `.me` ou com outras extensões selecionadas de graça no primeiro ano, incluindo SSL. No segundo ano a renovação volta ao preço normal, então, se não quiser esquentar a cabeça com renovações pagas, você também pode usar um subdomínio gratuito (explico isso mais adiante).
- **Sentry e 1Password**: Se você está desenvolvendo web ou apps e quer monitorar erros em produção, aproveite para pegar o Sentry. O 1Password também oferece um ou dois anos de plano individual, que inclui gerenciamento de chaves SSH — só fique de olho nas configurações de renovação para não ser cobrado depois.
- **Cursos interativos de parceiros**: FrontendMasters (6 meses de cursos frontend), Educative (6 meses com mais de 70 cursos práticos), DataCamp (3 meses de ciência de dados e Python) e Boot.dev (3 meses de backend e DevOps). Ative apenas quando você realmente tiver tempo livre para estudar, para não sair clicando em tudo no início das aulas e deixar expirar à toa.

### 2. Heroku: US$ 13 por mês, e não US$ 312 de uma vez só

Para acessar o [Heroku Student e FAQ](https://www.heroku.com/github-students), você precisa primeiro ter o Student Pack aprovado e ter pelo menos 18 anos.

O crédito é de US$ 13 por mês durante 24 meses, totalizando até US$ 312. Se não gastar tudo no mês, o saldo restante expira no último dia e não acumula para o mês seguinte, nem dá para solicitar de novo. Como a cota começa a contar a partir do dia 1º do mês de aprovação, compensa mais enviar a solicitação logo no início do mês.

Dá para cobrir os dynos Eco / Basic do próprio Heroku, Postgres e Key-Value Store, mas add-ons pagos de terceiros ficam de fora. É necessário vincular um cartão válido, e se você estourar o limite, eles vão te cobrar de verdade. Ou seja, serve para rodar um backend leve, mas não é o tipo de serviço que você ativa e simplesmente esquece.

### 3. MongoDB: US$ 50 em créditos de banco de dados, não confunda com US$ 200 de saldo

O acesso ao [MongoDB para estudantes](https://www.mongodb.com/students) também é feito pelo GitHub Student Pack. Os US$ 50 são em créditos para o banco de dados Atlas, não para servidores na nuvem.

O site diz que o pacote "vale US$ 200", mas na verdade são US$ 50 de crédito no Atlas mais US$ 150 referentes à taxa do exame de certificação. Além disso, você precisa concluir a trilha de aprendizado antes de poder fazer a prova — não é como se eles te dessem o certificado de bandeja assim que você resgata o cupom. Para resgatar, é necessário cadastrar um cartão ou PayPal, e o código gerado deve ser vinculado à sua organização em até 90 dias. Para trabalhos escolares do dia a dia, veja se o cluster gratuito M0 já não resolve; se sim, não tenha pressa de mudar para um cluster pago.

### 4. Codespaces e Camber: Ambientes de nuvem cobrados por uso

O plano Pro detalhado na [página de faturamento do Codespaces](https://docs.github.com/en/billing/concepts/product-billing/github-codespaces) oferece 180 horas-núcleo por mês e 20 GB/mês de armazenamento, desbloqueados direto pelo Student Pack.

Atenção: horas-núcleo não são o mesmo que horas de relógio. Executar um ambiente de 2 núcleos por 1 hora consome 2 horas-núcleo (dando um total de cerca de 90 horas); se for 4 núcleos, vira 45 horas; e com 8 núcleos, apenas 22,5 horas. Desligar a máquina interrompe o consumo de processamento, mas os ambientes salvos continuam ocupando armazenamento. Lembre-se de dar `git push` e excluir os ambientes que não estiver usando depois de programar. Se não tiver um cartão cadastrado, o serviço simplesmente para quando ultrapassar o limite, sem te cobrar surpresas.

Os [benefícios de estudante do Camber](https://education.github.com/pack#cambercloud) são mais voltados para análise de dados e experimentos de IA, oferecendo 40 horas de CPU, 5 horas de GPU, 50 GB de armazenamento e 50 mensagens de agente por mês. As especificações da GPU e as taxas de conversão de consumo seguem a [documentação do Camber](https://docs.cambercloud.com/) e as informações em tempo real no painel de controle.

## Desconto educacional da Apple, e mais alguns para mencionar de passagem

No quesito hardware, é bem raro ver grandes empresas na China oferecendo preços baixos fixos para estudantes o ano todo. A Apple Education Store é uma das poucas exceções, sendo a única com esse tipo de desconto de longo prazo.

No site oficial, basta passar pela verificação do UNiDAYS ou pelo mini-app da Alipay com a certificação CHSI (Xuexin). Levar a carteirinha de estudante física para uma Apple Store oficial também serve. Dá para economizar de algumas centenas a mais de mil yuans em Macs e iPads o ano inteiro, e o AppleCare+ também tem desconto. Se você der a sorte de comprar na temporada de Volta às Aulas (geralmente de julho a setembro), costumam dar de brinde um par de AirPods ou um Apple Pencil. De quebra, o Apple Music para estudantes custa só uns 6 yuans por mês, com a mesma biblioteca da versão individual. Para quem ouve muita música, vale super a pena.

Quanto ao CARSI, plataformas de software legítimo da própria universidade e as passagens de trem com desconto no app 12306, quase todo mundo já sabe disso, então só vou comentar por cima. Se estiver em casa de férias e precisar baixar artigos científicos, procure pelo CARSI para não precisar ligar a VPN da faculdade; antes de tentar piratear o Office ou o MATLAB, veja se a sua faculdade não oferece licenças oficiais; e no 12306, lembre-se de atualizar sua verificação do CHSI todo ano.

## Não gaste todos esses créditos de uma vez só, escolha um projeto pequeno para começar

Não se empolgue ao ler "valor total de centenas de dólares" e saia resgatando todos os cupons com prazo de validade no mesmo dia. O melhor é definir uma meta pequena e ir pegando só o que for precisar:

- **Criar um blog pessoal ou portfólio**: Siga o [[astro-mizuki-blog-from-zero|tutorial de blog minimalista]] para hospedá-lo no Cloudflare Pages e adicione um [[free-domain-and-web-community|domínio gratuito]] (aliás, o DNSHE, que era bem usado antigamente, reduziu os limites de contas gratuitas novas e adicionou um upgrade pago vitalício opcional. Se quiser brincar 100% de graça, dê uma olhada no `dpdns.org` da DigitalPlat, is-a.dev ou ClouDNS. Atualizei todos esses detalhes no post sobre domínios gratuitos).
- **PC muito fraco ou precisa codar em um dispositivo temporário**: Inicie uma máquina de 2 núcleos no GitHub Codespaces e desligue-a assim que terminar.
- **Trabalhos de faculdade que precisam de um backend e banco de dados leves**: Use o plano gratuito M0 do MongoDB Atlas ou os 50 dólares de crédito de estudante. Para o backend, use o Azure (que não exige cartão de crédito) ou o Heroku na faixa de até 13 dólares/mês.
- **Quer rodar algum servicinho auto-hospedado 24 horas por dia**: Use o [[aliyun-student-300-voucher-guide|cupom de 300 yuans de estudante da Alibaba Cloud]] ou os [[azure-students-100-credit-guide|créditos de estudante do Azure]] para subir uma VPS baratinha. Se não souber o que rodar, dê uma olhada na [[2c2g-server-service-index|lista de serviços para servidores pequenos]].

## Rede e Servidores

[Portal educacional](https://glados.one/console/education) do [GLaDOS](https://glados.space/register)

O GLaDOS Education oferece:
1. Se você for estudante ou professor do ensino médio ao superior (na China), poderá obter gratuitamente o Plano Educacional de 360 dias do GLaDOS.
2. Se você for estudante ou professor de uma faculdade de medicina (na China), poderá obter gratuitamente o Plano Pro de 360 dias do GLaDOS.
3. Se você for estudante fora da China continental, poderá obter gratuitamente o Plano Educacional de 14 dias do GLaDOS (edu.kg também é aceito).
4. Esta é uma oferta única.
5. Suporta até 3 dispositivos ativos, franquia de até 100 GB por mês, utilizando servidores econômicos (não otimizados para streaming) — não suporta desbloqueio de Netflix nem recursos premium.

Você pode usar este código de convite para se cadastrar: `JZELF-GSULR-G5LFS-BD1S4`

Se você for realmente pagar por algum plano, use meu cupom de desconto `AMIYADESI` no checkout. Pagando com Alipay você ganha 10% de desconto.

O cupom de 300 yuans no [Portal de Estudante da Alibaba Cloud](https://university.aliyun.com/course/promotion25-activity?clubTaskBiz=subTask..12655012..10273..&userCode=gv5jbukv) não é dinheiro vivo, e não pode ser aplicado a qualquer produto.

Se quiser comprar ECS, Light Server (Servidores Leves), APIs do Bailian ou Wuying Cloud Desktop, adicione-os ao carrinho primeiro e verifique a página de checkout para ver se o desconto é aplicado.

Meus perrengues reais e algumas sugestões de caminhos estão detalhados em [[aliyun-student-300-voucher-guide|O que comprar com o cupom de estudante de 300 yuans da Alibaba Cloud]].

Se for apenas para hospedar um projeto de faculdade, documentação ou portfólio web, use primeiro o [GitHub Pages](https://pages.github.com/) ou o [Cloudflare Pages](https://pages.cloudflare.com/). Só mexa com servidores se eles não forem suficientes.

## Nuvem OSCA: Armazenamento em nuvem para universidades e institutos de pesquisa

Além do pacote de estudante, vale a pena dar uma olhada na [Nuvem OSCA](https://user-ocloud.ihep.ac.cn/) (Open Science Computing Alliance). Trata-se de um projeto de armazenamento em nuvem de utilidade pública mantido pelo Centro de Computação do Instituto de Física de Altas Energias da Academia Chinesa de Ciências (IHEP, CAS). Ele oferece armazenamento e acesso a dados entre sites para universidades e instituições de pesquisa científica. É compatível com S3, permitindo gerenciar arquivos pela interface web ou conectando ferramentas S3 — excelente para guardar projetos acadêmicos e dados de pesquisa.

Cadastre-se e envie para aprovação no [Portal do Usuário](https://user-ocloud.ihep.ac.cn/). Se a sua instituição tiver suporte à autenticação unificada do CARSI, também dá para fazer login por ela. Uma vez aprovado, você poderá visualizar e usar os recursos alocados para a sua conta. Para ver uma demonstração de cadastro, login e uso prático, acesse o [Guia de Início Rápido Oficial](https://ocloud.ihep.ac.cn/docs?slug=%2Fdocs%2Fosca-oss%2Fquick-start%2Fquick-start.html). O espaço disponível e as condições de uso específicas seguem as informações publicadas no painel da sua conta.

### Como usar 1 TB: Dividindo em dois buckets de 512 GB

No meu caso, recebi uma **cota total de 1 TB**, onde cada bucket pode ter até 512 GB. Ao criar dois buckets, dá para dividir o espaço perfeitamente. No momento da criação, acesse a "Lista de Buckets" no console web, clique em "Criar Bucket", defina o nome e ajuste a cota para 512 GB. Depois, repita o processo para o segundo bucket.

Lembre-se de que os nomes dos buckets não podem ser alterados após a criação, devendo conter apenas letras minúsculas, números e hifens — além disso, o sistema adicionará um prefixo com o seu ID de usuário. Na hora de montar os discos mais tarde, lembre-se de copiar o **nome completo do bucket** que aparece no console.

Montei meus dois buckets no Windows como as unidades `X:` e `Y:`. No "Este Computador", eles aparecem como dois discos separados:

![Dois buckets de 512 GB da OSCA montados no Windows como unidades X e Y](osca-windows-drives.png)

Vale lembrar que esses discos correspondem aos buckets na nuvem, ou seja, não estão expandindo o armazenamento físico do seu computador de verdade. Você pode conferir a cota total e a capacidade distribuível da sua conta no próprio console.

### Montando no Windows para acessar como disco local

Eu utilizo o cliente de linha de comando JCli da OSCA junto com o WinFsp para fazer a montagem. Abaixo, uso como exemplo duas letras de unidade disponíveis, `X:` e `Y:`:

1. Primeiro instale o [WinFsp](https://winfsp.dev/rel/), depois baixe a versão para Windows compatível com seu computador na [página de downloads oficial do JCli](https://ocloud.ihep.ac.cn/docs?slug=%2Fdocs%2Fosca-oss%2Fclient%2Fjcli%2Finstall.html) e extraia o arquivo `jcli.exe` em um local de fácil acesso.
2. Faça login no console da OSCA, vá em "Gerenciamento de Chaves" para verificar suas chaves de acesso AK (Access Key) e SK (Secret Key), e em "Lista de Gateways" para ver o endereço do gateway S3. Como essas chaves são as credenciais da sua conta, guarde-as bem e não as compartilhe com ninguém.
3. Abra o PowerShell no diretório onde o `jcli.exe` está localizado, execute o comando abaixo e insira o AK, SK, endereço do gateway e nome do bucket conforme solicitado para concluir a autenticação:

```powershell
.\jcli.exe auth
```

4. Usando os dois nomes completos dos buckets mostrados no console, execute os comandos a seguir para montá-los em duas letras de unidade **que ainda não estejam em uso**. Substitua `第一个桶的完整名称` e `第二个桶的完整名称` pelos nomes dos seus respectivos buckets:

```powershell
.\jcli.exe mount -bucket "第一个桶的完整名称" -f X:
.\jcli.exe mount -bucket "第二个桶的完整名称" -f Y:
```

Feito isso, ao abrir o "Este Computador", você poderá navegar e gerenciar os arquivos dentro dos dois buckets como se fossem discos locais. Para ver mais parâmetros e instruções para outros sistemas operacionais, consulte a [Documentação Oficial de Montagem do JCli](https://ocloud.ihep.ac.cn/docs?slug=%2Fdocs%2Fosca-oss%2Fclient%2Fjcli%2Fmount.html).

A leitura e a escrita nos discos montados dependem da internet, embora o JCli use cache local e faça o envio em segundo plano. Após copiar arquivos importantes, é bom dar uma checada no console web para confirmar se o upload foi concluído, além de manter um backup independente. Há uma diferença óbvia em relação a um disco rígido físico de verdade: ele fica enviando dados constantemente. A menos que você esteja usando Wi-Fi, é melhor conectar e desconectar sob demanda. Eu mesmo fiz um script na Área de Trabalho para conectar e desconectar com um clique.
