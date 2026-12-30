---
title: 你买的是 Google AI Pro，又不是 Gemini Pro
published: 2026-12-15
created: 2026-12-15
updated: 2026-12-30
lastEdited: 2026-12-30
updateCount: 3
description: 黑五上车 Google AI Pro，除了 Gemini 和氖龙组合，还有 Colab 每月 200 CU、开发者赠金和 Flow。听了评论区的建议，拿下一期视频试了试动画和配乐，顺便弄清了那 10 刀到底怎么用。
image: ""
tags:
  - Google
  - Gemini
category: 教程教学
draft: false
alias: ""
lang: zh-CN
translationKey: posts/google-pro-intro/google-pro-intro
---

这篇也有视频版，最新一期在这里：[B 站 · 中文版](https://www.bilibili.com/video/BV14KUpz7Eo8/) / [YouTube · 英文版](https://youtu.be/Rw1gXx7F_Fc)

# 起因

黑五上车买了一个年付半价的 Google AI Pro，也是终于有了一个长期保障了

不过发现周围买 Google AI Pro 的很多都只是 Gemini Web 和 App 端聊天加上 AGY 写脚本，于是想到了把 Google AI Pro 的真正权益写出来，好让大家不用浪费

毕竟人家可是谷歌欸，从移动互联网时代到现在 AI 时代都没有落后的最大巨头这一块，你买的也是 Google AI Pro 而不是 Gemini Pro（雾

当然了，最后还是看你是否用得到，毕竟最终的目标是权益服务你，而不是你被额度绑架嘛（笑

第一版写于 12 月 15 日，[第一期视频](https://www.bilibili.com/video/BV11pmoz6E2A)发出去之后，评论区有位佬说，谷歌全家桶的额度你用不完，甚至找不全

我本来还想说我找得挺全的啊，连 Flow Music 都写了！

然后回来看了一眼，嗯，写了两行

正好下一期视频也要做动画和配乐，就照着大家的推荐折腾了一下。试出来的东西，还有评论区问得比较多的几个问题，都补在这篇里了

12 月 23 日又回来改了一次，前两天把文章搬到了 [LINUX DO](https://linux.do/t/topic/3396942)，结果有些佬直接把文章给了AI，我觉得这也是一种很好的方式呢

想让自己的 AI 也帮忙看看的，可以直接跳到[最后的提示词](#我买的这些东西到底用得上几个)

# 权益介绍

## Gemini Web && Antigravity

这两个想必就是众所周知的了（笑，网页端可以出图（Nano Banana 3）、生视频、做 Deep Research 等等，除此之外还有专门用于视频生成的 Flow 和用于资料整理的 Gemini Notebook（原 NotebookLM）

- [Gemini](https://gemini.google.com/)
- [Antigravity](https://antigravity.google/)

简单讲讲额度吧

[Gemini 网页端和 App](https://support.google.com/gemini/answer/16275805?hl=zh-Hans) 的消耗跟模型、任务复杂度和对话长度都有关系。每 5 小时刷新一次，还有每周总量限制，具体可以在设置里的「使用限额」看

[Antigravity](https://antigravity.google/docs/plans) 也就是大家经常说的 AGY，付费 Pro 也是 5 小时加周额度。除了谷歌自家的模型之外，还可以用 Claude 等其他模型，不过 Claude 的额度少得可怜，基本是添头了，大概5刀的样子，就算是ultra20x也基本只有50刀

之前看到有社区用户把 Pro 一周的量估成大约 3 管完整的 5 小时额度，折合 120 刀左右

我自己在终端里常用的还是氖龙组合，Gemini Neon 操纵 GPT Sol/Astra。直接跟 AGY CLI 说「这个交给 Codex CLI 实现」，它就会自己开起来，自己盯着了，也可以干脆让它改改 AGY 自带的编排模式，Gemini 负责安排，GPT 负责干活

在 6.3 时代之前，这套组合还是很好用的，而且也比较节省额度，6.3大人出来后就不需要这些歪歪绕绕了

至于让 Neon 自己来改，其实它写的前端并不怎么行哦，尝试过写游戏场景，相比于 GPT 的严谨性，也确实更容易出现一些小错误

所以还是更喜欢用来实现一些发散性的东西，作为创意和审美的搭档了

### 还有哪些地方藏了个 Gemini

先说好，下面有些入口没开 Pro 也能用，具体功能还得看地区和账号

比如我现在想做一个游戏的宣传页，搜别人是怎么做的，可以在 [Google 搜索的 AI 模式](https://support.google.com/websearch/answer/16011537?hl=zh-Hans)里问。开了一堆参考网页，又懒得挨个复制给 Gemini，就把想对比的几个标签页选给 [Chrome 里的 Gemini](https://support.google.com/chrome/answer/16283624?hl=zh-Hans) 看

想看看自己的页面大概长什么样，可以去玩玩 Google Labs 的 [Stitch](https://stitch.google.com/)。这个估计比让 Neon 直接上来给我写前端有意思多了

[Gmail、文档、表格、幻灯片](https://support.google.com/drive/answer/13952129?hl=zh-Hans)里也可以直接叫出 Gemini。至于手机上的 [Gemini Live](https://support.google.com/gemini/answer/15274899?hl=zh-Hans)，我觉得最方便的地方在于，有些东西你根本不知道叫什么，打开摄像头指给它看就好了

至于评论里提到的 Gemini Agent，我这边还没灰度到，等哪天能让它干活了再来补

有位佬说这些地方各有一份额度。我去翻了一下，能查到各个产品的用量限制，没找到一张把它们之间怎么扣都写明白的表，谷谷歌歌还是家大业大到处分散啊（雾

倒是有一个可以确定，[老的 Gemini CLI](https://github.com/google-gemini/gemini-cli/discussions/28017) 从 2026 年 6 月 18 日起就不再给个人免费版、Pro 和 Ultra 订阅提供服务了。现在想在终端用个人订阅，走的是 Antigravity CLI。自己填 API Key 又是另一回事

### Ultra 的第三方客户端权益

顺带一提，Ultra 用户可以在 Hermes、OpenClaw、OpenCode 等受支持的客户端里用 Google 登录，调用 Gemini 了。这个入口跟拿 AGY 的登录凭据去做反代是两回事，后者可能会被暂停使用 AGY

可恶，什么时候能把第三方登录下放到 Pro 啊

[Antigravity 官方 FAQ](https://antigravity.google/docs/faq/)

## Google Colab && Kaggle

接下来就是我觉得很多人可能买了会员却完全没有用过的东西了

- [Google Colab](https://colab.research.google.com/)
- [Kaggle](https://www.kaggle.com/)

这两个都是谷歌旗下的云端计算平台，可以在网页端直接运行 Python 代码，并且可以使用谷歌提供的 GPU 和 TPU 算力

简单来说就是，如果你的电脑显卡不太行，或者不想让自己的电脑一直跑某个东西，就可以考虑把任务丢到这里来运行

### Google Colab

Google 在 2026 年 9 月把 Colab 的付费权益陆续整合进了 Google AI 订阅。目前各档位每月送的算力如下

|订阅|每月计算单元|
|---|---|
|[Google AI Plus](https://support.google.com/googleone/answer/16882689?hl=en)|50 CU|
|[Google AI Pro](https://support.google.com/googleone/answer/14534406?hl=en)|200 CU|
|[Google AI Ultra](https://support.google.com/googleone/answer/16286513?hl=en)|按套餐分 1000 或 2000 CU|

[71 楼](https://linux.do/t/topic/3396942/71)有位佬说 Ultra 是 2500 CU，我当时都已经回人家说看来搜得有误差了，回来又点了一下上面表格里的链接，谷歌自己写的还是 1000 或者 2000（雾

所以表格暂时先这么放着，如果有 Ultra 的朋友方便看一眼自己每个月新到账多少，欢迎带上具体套餐来补充一下，毕竟上个月没用完的也可能还在里面

CU 即 Compute Unit，也就是计算单元，不同的 GPU 每小时消耗的 CU 是不同的，所以这里的 200 CU 并不代表 200 小时

具体可以在连接运行时之后查看每小时的消耗速度

比如假设某个运行环境每小时消耗 2 CU，那么 200 CU 就相当于 100 小时的运行时间

评论区有人问，怎么我说每个月送，Gemini 却告诉他是 90 天？

**每个月发一次，90 天说的是有效期。** [Colab 的说明](https://research.google.com/colaboratory/faq.html)里写的是按权益生效的时间每月发放，[付费方案页](https://colab.research.google.com/signup)则把过期时间单独列了出来。上个月没用完的不用赶在月底清掉，也不用等三个月才领下一次

还有人明明开了 Pro，进去却是 0 CU。先看看 Colab 右上角登的是哪个号，再到「设置 → 订阅」看看有没有识别到。Google One 免费试用期不送这份算力，家庭组要看管理员的账号，所在地区也得支持 Colab 付费服务。能用 Gemini，确实不代表能领到 Colab

至于拿来干什么，那就有很多玩法了

- 运行本地电脑带不动的开源模型
- 训练 LoRA
- 运行 Whisper 进行语音识别和字幕生成
- 使用 Qwen-TTS 进行语音合成
- 训练 RVC 音色模型
- 使用 MinerU 解析复杂的 PDF 文档
- 使用 ComfyUI 进行云端生图
- 进行机器学习相关的实验

我最近也在折腾 TTS 和 RVC 相关的东西，所以这些算力对于我来说还是挺有用的

比如 Qwen-TTS 合成出自己想要的音色之后，再利用 RVC 训练音色模型，最后通过语音转换来实现更加可控的语气和节奏，这就是我最近在尝试的一种方案

而且对于偶尔才需要使用 GPU 算力的人来说，相比于专门去租服务器或者升级自己的显卡，直接使用订阅中附带的算力显然更加方便

### 让 AI 帮你操纵 Colab

当然了，如果只是每次都要自己打开网页，写代码，配置环境，再去下载结果，其实还是挺麻烦的

所以我想的是，既然已经有了 [Colab CLI](https://github.com/googlecolab/google-colab-cli)，那干嘛不让本地的 Agent 自己去开机器呢？官方 CLI 目前支持 Linux 和 macOS，我在 Windows 上用的是 WSL

装好之后可以先跑一句 `colab usage`，看看还剩多少 CU、现在每小时在扣多少。真有东西要跑，再申请机器

```bash
colab new -s demo --gpu T4
colab status -s demo
```

这里的 T4 是申请的型号，能不能分到还得看当时有没有卡。跑完记得先把结果下载回来，再用 `colab stop -s demo` 释放机器

评论区有位佬推荐了个[社区版 Colab MCP](https://github.com/amgallego8/Colab-MCP)。想在 Notebook 里跟着 AI 一格一格改代码，可以试试[官方版](https://github.com/googlecolab/colab-mcp)。我想要的是在本地写完脚本，丢上去跑，跑完把文件拿回来。社区版直接调上面那个 CLI，正好合适

这次做动画，本来打算把画面里握笔的手单独抠出来，好让画上去的线能被手挡住。MCP 都接好了，余额也查到了，结果换了一条镜头就用不上这套方案了

于是这次我让 AI 连上 Colab 做的事情就是，看了一眼我还有多少算力，然后一张卡都没开

然后我看到[评论区有位佬](https://linux.do/t/topic/3396942/73)已经抢到 A100，跑上千问了

当然，Colab 终究不是 VPS，不要指望拿它来长期托管网站、代理或者各种需要 24 小时在线的服务，运行环境本身也是有生命周期的，重要的数据记得及时保存

### Kaggle

这个就更有意思了，因为即使你没有购买 Google AI Pro，也可以使用 Kaggle 提供的免费算力

以前在 Kaggle 上常见的有这些，实际能选到哪几种，看自己 Notebook 里的 Accelerator 列表

|硬件|规格|
|---|---|
|NVIDIA Tesla T4 × 2|单卡 16GB 显存|
|NVIDIA Tesla P100|16GB 显存|
|TPU v3-8|TPU 加速器|

GPU 的免费额度通常为每周 30 小时，TPU 也有单独的免费额度，具体会根据资源情况调整

也就是说，即使你一分钱都不花，一个月也有机会使用大约 120 小时的 GPU 算力

不过双 T4 的 32GB 总显存并不等同于单张 32GB 显存的显卡，需要程序本身支持多卡运行

除此之外，Kaggle 还有一个比较有意思的联动权益

|订阅|每周额外 GPU 时长|
|---|---|
|Colab Pro|15 小时|
|Colab Pro+|30 小时|

可以在 Kaggle Notebook 中通过 File → Link to Colab 来绑定自己的 Colab 订阅，额外赠送的时长也不会消耗 Colab 的 CU

评论区有人提到，登上 Kaggle 识别到 Google AI Pro 以后，一周的 GPU 额度好像就从 30 小时变成了 45 小时

多出来的 15 小时倒是刚好对得上。不过 [Kaggle 的活动说明](https://www.kaggle.com/blog/level-up-your-compute-more-gpu-hours-on-kaggle-wit)点名的是单独订阅的 Colab Pro 和 Pro+。我自己只买了 Google AI Pro，特意拿家庭组管理员的号登录了一下，反正我这边没多出来这 15 小时，下面是我自己的额度

![[Pasted image 20261219165753.png]]

对于不想花钱的朋友来说，其实完全可以先去折腾 Kaggle，实在不够用了再考虑 Colab 的付费算力

## Google AI Studio && Google Cloud

- [Google AI Studio](https://aistudio.google.com/)
- [Google Cloud](https://console.cloud.google.com/)

如果说 Gemini 网页端里的 Gemini 其实是智障，真正的聪明 Gemini 其实在这里，AI Studio，说实话在这里聊天才是真的舒服

你也可以在这里调整模型的各种参数、设置 System Prompt、测试结构化输出、尝试多模态输入，以及构建自己的 AI 应用

除此之外，还可以获取 Gemini API Key，将 Gemini 接入自己的程序中，不过免费层级的 Key 额度少得可怜，开通付费计费之后可用的额度会好一些

这里也要区分一下，[Pro 在 AI Studio 的 Playground 里有更高的模型日限额](https://discuss.ai.google.dev/t/daily-usage-limits-for-models-in-ai-studio/185935)主要是免费的额度，如果你的聊天绑定了你的API KEY，或者你自己写了个程序，把 API Key 填进去，走的就是那个 Key 所属项目的额度和计费了

### 港区到底能不能用

我之前在这里贴了个[AI Studio 和 Gemini API 的地区列表](https://ai.google.dev/gemini-api/docs/available-regions)，说里面没找到香港

然后[59 楼的佬友](https://linux.do/t/topic/3396942/59)说他之前用的就是港区，AI Studio 和 API 都能用，还预付了 100 港币，不过他的账号开得比较早

然后仔细想想，我自己之前不就有个港区小号领过 GCP 的赠金吗（雾

所以港区能领 GCP 赠金，这个我自己可以现身说法了

不过之前我的港区赠金不能跑gemini4的模型，只能跑3.8flash，这似乎就是地区限制了...

不过我是在谷歌放开香港agy之前这样跑的，也许现在已经放开了吧

### 每个月送的 10 刀到底能不能跑模型

能，我自己在评论区都回过一句「赠金不能跑模型」，结果下面马上有人提醒我，得看你领的是哪一笔

- 2026 年 3 月 2 日之后新开的结算账号，Google Cloud 送的 [300 刀试用赠金](https://ai.google.dev/gemini-api/docs/billing#cloud-credits)不能拿来抵扣 Gemini API 和 AI Studio 的费用
- Google AI Pro 通过 **Google Developer Program 每月领的 10 刀**，可以抵扣符合条件的 Gemini API 用量，其他符合条件的 Google Cloud 服务也能用

领的时候去[开发者权益页](https://me.developers.google.com/benefits)，选一个 Cloud Billing 结算账号。比如你 15 号第一次激活权益，下个月就看 15 号，不用 1 号一大早爬起来看谷歌怎么还没发钱

按[开发者权益说明](https://developers.google.com/profile/help/benefits)，每笔钱从发放起一年内有效。勾选 `Always use this billing account` 之后，以后每个月的赠金会自动进这个结算账号。没勾的话就得自己去领，已经领到的不能再换账号

### 既然是送我的，怎么还要我先掏钱

我当时用的日区账号，两个选项一个要我付 800 日元，一个要 5000 日元。评论区有人只要 5 美元，也有人碰到了 50 美元

**Prepay，预付费**

你自己充进去的是 [Gemini API 的预付余额](https://ai.google.dev/gemini-api/docs/billing#cloud-credits-prepay)，余额大于 0 时，符合条件的用量会先扣赠金。要是预付余额为 0，就算还躺着那 10 刀也用不了

这笔钱一般不能退，直接关掉预付费账号，剩下的钱也就没了。例外是满足条件之后从 Prepay 升到 Postpay，这时候剩下的预付款会原路退回

**Postpay，后付费**

有些账号激活的时候也要先付一笔验证款，具体多少和地区、币种、付款方式以及风控都有关系。这笔钱后面可以用来抵扣账单，没用掉的部分可以申请退款，关掉结算账号时没用完的也会退，之前还是 10 刀的时候我就退过一次

不过也别刚激活就把钱退了，[谷歌自己写了](https://docs.cloud.google.com/billing/docs/how-to/payment-methods)，如果你后面实际付的钱还没达到验证要求，这时候把验证款退掉，账号可能又不满足激活条件了，甚至会被限制或者关闭

### 国内的卡能不能绑

可以，至少我黑五上车和后来交预付款用的都是 2233 万事达，[上面那位佬](https://linux.do/t/topic/3396942/45)用的则是国内招行的万事达，中间也折腾了好几次才成功

我之前在评论区回了句只要是 Visa、Mastercard 就行，这句话说满了，能刷过我这张又不代表能刷过你那张，还是先看看自己手上的卡能不能用吧，没必要为了领这 10 刀专门跑一趟香港（笑

当然，如果你本来就准备去的话，可以参考我的这篇文章[[first-hong-kong|香港开卡记录]]

### 那还能不能给 AGY 续命

可以，不过先看看你的 Key 属于哪个项目，项目绑的是不是刚才领到赠金的那个结算账号

[AGY 支持用自己的 Gemini API Key](https://antigravity.google/docs/plans) 跑本地对话。这时按 [Gemini API 价格](https://ai.google.dev/gemini-api/docs/pricing)计费，赠金用完了就可能花到自己的钱。别把这 10 刀当成 AGY 每个月多送的一管血

第一次用我建议就发一句话，等用量和抵扣都在账单里看明白了，再让 Agent 自己干活。光设个[预算提醒](https://docs.cloud.google.com/billing/docs/how-to/budgets)，花到 10 刀的时候谷歌只会提醒你，不会自动帮你停下来

另外，评论区提到 Google Cloud 本身也能用 [gcloud](https://cloud.google.com/sdk/docs/overview) 或 API 开机器。这个走的是云项目的账单，跟上面 Colab 那 200 CU 分开算，有 [GPU 配额](https://docs.cloud.google.com/compute/resource-usage)也得看机房当时有没有卡

### 听说还送一台 VPS？

[56 楼](https://linux.do/t/topic/3396942/56)问到这个，我连怎么用谷歌的网盘备份自己的服务器都写了，结果谷歌自己那台小鸡倒是忘记写了（雾

这个和 Kaggle 一样，没买 Pro 的朋友也可以看看，走的是 [Google Cloud 自己的免费层](https://cloud.google.com/free/docs/free-cloud-features)，需要有可用的结算账号

在 Compute Engine 里选普通的 `e2-micro`，区域选俄勒冈 `us-west1`、爱荷华 `us-central1` 或者南卡罗来纳 `us-east1`，这三个地方的免费时长加起来够一台开满一个月

注意是加起来，别看有三个地方就一边开一台啊（笑

另外有每月 30 GB·月的标准永久性磁盘额度，差不多就是一块 30 GB 的标准盘用一个月，磁盘类型也记得看一下。北美往外发的流量这项每月只有 1 GB 免费，还不包括发往中国和澳大利亚的流量

然后假设你就老老实实地开了一台，什么都没跑，放在那里一个月，为什么还能收到三刀多的账单？

因为你可能顺手给它配了个[公网 IPv4](https://cloud.google.com/vpc/network-pricing)，普通虚拟机用着的这个地址一小时 0.005 刀，每个账号每月免一小时，按 30 天算一下，光这个 IP 就差不多 3.60 刀了（雾

所以想找个地方挂自己的小项目可以看看这个，想跑模型的还是往上翻翻 Colab 吧，这台可没送显卡

## Google Flow && Flow Music

- [Google Flow](https://labs.google/fx/tools/flow)
- [Google Flow Music](https://www.flowmusic.app/)

### 先把图画对了，再花钱让它动

我的用法，让 AGY 帮你把画面里该有什么、人物在干什么写清楚，拿着这份提示词去 Gemini 网页端或者 Flow 出图

楼里有两条回复，一条说 Flow 里生图是免费的，另一条说自己用下来明明有每日限制

我去看了下，还真都对

[Flow 目前生图和放大图片都扣 0 点](https://support.google.com/flow/answer/16729550?hl=en)，但按模型限量。比如 Pro 用 Nano Banana 3，原生 1K 每天最多 150 张，原生 2K 最多 75 张。从第一次使用对应模型或共享额度组开始算 24 小时，不用等零点

视频用的是另一套[Flow 积分](https://support.google.com/flow/answer/16526234?hl=en)。每天有 50 点，Pro 每月额外 1000 点。我这次用 Veo 3.1 Lite 生成一条 720p、8 秒的动画花了 10 点

按这个价格，每天都用完，一个月算 30 天，理论上可以生成 250 条，加起来有 33 分 20 秒！

然后我这次做下一期博客动画视频，让 6.3 Astra 帮我写提示词

做整片的这一轮，余额从 1040 变成了 850。有一条没下载回来，剩下的 18 条里面还有好几条最后也没用上

所以 33 分 20 秒这个数字大家看看就好，真剪起来我还得从这几秒里面再挑几秒（悲

### 能不能让 AI 自己批量生成视频

推荐 Colab MCP 的那位佬还顺手推荐了 [gflow-cli](https://github.com/ffroliva/gflow-cli)，有命令行也有 MCP，可以把同一个工程里的镜头排好，一个个提交，再把素材下载回来

这是社区项目，跟前面谷歌自己出的 Colab CLI 不一样。我这边查额度没问题，提交视频的时候遇到了异常活动提示，就停了。后面的角色动画是回到 Flow 网页里生成的

倒是音乐那边，装了支持 Flow Music 的版本之后，[用命令行生成配乐](https://ffroliva.github.io/gflow-cli/docs/USAGE/#gflow-audio-generate)跑通了。这个方式生成的音乐拿到链接就能听

### Flow Music

Google AI Pro 包含 [Flow Music 的 Plus 套餐](https://www.flowmusic.app/pricing)，每月 10000 点音乐积分，跟刚才生成视频用的不是一笔

我第一次给试片配乐，深夜坐在电脑前写东西一首，切到游戏里解谜一首，忽然想明白了再来一首。每种生成两版，六条一共花了 30 点

单独听感觉都还行，放回去一看，短短几十秒，光顾着听我换歌了

而且提示词里明明白白写了 `no vocals, no lyrics`，还是有一首给我唱起来了。可恶，连我自己的旁白都还没录呢

## Gemini Notebook（NotebookLM）

- [Gemini Notebook](https://notebook.google/)

这个东西对于学生来说可能比前面的很多东西能用更久（雾

简单来说就是可以把自己的课件、PDF、网页等资料全部丢进去，然后围绕这些资料进行问答、生成思维导图、音频概览之类的

Pro 支持的笔记本数量和每个笔记本能够导入的资料数量也更多

前面那位为了领 10 刀折腾了半天的佬，后来[又回来了一趟](https://linux.do/t/topic/3396942/50)，说哈吉米看他最近在学英语，就给他推荐了这个，拿学习资料生成了一段英文音频，体验还不错

不过我自己目前也没有怎么用过，正好最近要期末复习了，或许可以拿自己的课程资料去试试，之后再来补充实际体验

## Google One && 5TB 云存储

- [Google One](https://one.google.com/)
- [Google Drive](https://drive.google.com/)

最后别忘了，Google AI Pro 本身也是 Google One 的订阅

拿 5TB 这档来说，空间可以用在 Google Drive、Google Photos 和 Gmail 上。[Google AI Pro 权益页](https://support.google.com/googleone/answer/14534406?hl=en)现在列了 5TB 和 10TB 两种，具体看你买的是哪个套餐

其实相比于单纯用来存照片和文件，这 5TB 空间对于有自己的服务器和各种开发项目的人来说，还有一些比较有意思的玩法

### 个人服务器的备份

比如利用 Restic 和 Rclone 来实现自己 VPS 上的数据自动备份

- [Restic](https://restic.net/)
- [Rclone](https://rclone.org/)

Restic 可以进行加密、增量备份以及数据去重，Rclone 则可以用来连接 Google Drive

这样就可以尝试定期把自己服务器上的数据库、配置文件、项目数据之类的备份到 Google Drive 里面了

当然，重要的数据还是建议在本地或者其他地方也保留一份，毕竟哪天谷歌账号出了什么问题，自己的数据也跟着一起没了就不好玩了

而且如果会员到期之后不续费，超出的存储空间也不会一直免费给你保留

### Colab + Google Drive

这两个其实也可以组合起来用

比如需要批量处理一些视频、音频或者比较大的数据集，可以直接把素材放到 Google Drive 里面，再通过 Colab 读取和处理，最后将处理结果重新保存到云盘

这样就不用每次开一台新的 Colab 机器之后，又从自己的电脑重新上传一遍素材了

像是语音合成需要用到的模型文件、训练数据、训练出来的音色模型之类的，也可以考虑放在里面

甚至可以把项目文件放进去，再尝试通过 AI Studio 导入相关资料，让满血 Gemini 辅助自己开发，虽然这个我还没尝试过（笑

### 其他权益

Google Home Premium、Google Health Premium 这些就看你所在的地区和手上有没有对应的设备了。至于之前提到的美区 [Google Voice 免费号码](https://support.google.com/voice/answer/9249103?hl=en)，这个单独就有免费版，不用为了它开 Pro

[Google AI 订阅权益对比](https://gemini.google/subscriptions/)

## 家庭组

同一国家或地区符合条件的家庭成员，最多可以再加 5 个人。这里我觉得最容易误会的地方就是，六个人能用和每个人都发一份，差得可有点远

- Google One 的存储空间一起用，文件不会因此自动给家里人看
- [家庭共享说明](https://support.google.com/googleone/answer/9004015?hl=en)专门点了 Flow 和 Antigravity 的名，有些用量限制是全家一起算的，别直接拿上面那 1000 点乘以六
- [Colab 的订阅算力](https://support.google.com/googleone/answer/14534406?hl=en)给家庭组管理员。Google Developer Program 的付费权益也不共享，另外五个人不能各领 10 刀

# 我买的这些东西到底用得上几个

写到这里终于可以讲讲[41 楼那位佬](https://linux.do/t/topic/3396942/41)的玩法了

他直接把我这篇文章丢给了反重力，让哈吉米结合他自己的工作区和以前聊过的东西，给他看看这些权益对他手上的项目分别有什么用

然后他就跑去开了前面那个 10 刀的赠金，顺带还发现自己学英语可以用上 Notebook 的音频概览

我觉得最有意思的是，如果你现在问我，站长站长，我买了 Google AI Pro，拿来干什么比较好啊

我可能还在这里给你推荐怎么拿显卡训练音色，哈吉米都已经知道你最近在学英语了（雾

所以照着他的思路写了一份提示词，平时在哪里和 AI 聊得最多就丢给谁吧，倒也不一定非得让哈吉米来推荐谷歌的产品（笑

<details>
<summary><strong>点我展开，看看你的 Google AI Pro 买回来能干嘛</strong></summary>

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


# 最后

其实写这篇文章的过程中，我自己也发现有不少权益是买了之后一直没有用过的（雾

不过也没有必要为了把所有的额度用完而特意给自己找事情做

毕竟这些工具存在的意义是降低我们学习、开发和创作的成本，而不是让我们每天多一个清空额度的任务

知道自己手上有什么资源，在真正需要的时候能够想起来并且用上，我觉得就已经足够了
