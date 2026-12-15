---
title: "你买的是 Google AI Pro，又不是 Gemini Pro"
published: 2026-12-15
created: 2026-12-15
updated: 2026-12-15
lastEdited: 2026-12-15
updateCount: 0
description: "黑五圆满上车，从氖龙组合、免费 GPU、每月 10 刀 API 赠金，到让 AI 自己申请云端服务器，看看黑五买下来的 Google AI Pro 究竟还有多少没用过的权益"
image: ""
tags:
  - Google
  - Gemini
category: "教程教学"
draft: false
alias: ""
lang: zh-CN
translationKey: posts/google-pro-intro/google-pro-intro
---
# 起因

黑五上车买了一个年付半价的 Google AI Pro，也是终于有了一个长期保障了

不过发现周围买 Google AI Pro 的很多都只是 Gemini Web 和 App 端聊天加上 AGY 写脚本，于是想到了把 Google AI Pro 的真正权益写出来，好让大家不用浪费

毕竟人家可是谷歌欸，从移动互联网时代到现在 AI 时代都没有落后的最大巨头这一块，你买的也是 Google AI Pro 而不是 Gemini Pro（雾

当然了，最后还是看你是否用得到，毕竟最终的目标是权益服务你，而不是你被额度绑架嘛（笑

以下是 2026 年 12 月 15 日的权益快照。不同地区、账号和订阅方案可能不同，额度和价格也会变化，请以账号内显示的信息和官方说明为准。文中标注为个人体验、社区估算或尚未验证的部分，不代表官方承诺。
# 权益介绍

## Gemini Web && Antigravity

这两个想必就是众所周知的了（笑，网页端可以出图（Nano Banana 3）、生视频、做 Deep Research 等等，除此之外还有专门用于视频生成的 Flow 和用于资料整理的 Gemini Notebook（原 NotebookLM）

- [Gemini](https://gemini.google.com/)
- [Antigravity](https://antigravity.google/)

简单讲讲额度吧

目前 Gemini 采用的是基于实际计算消耗的额度机制，有每 5 小时刷新的额度，同时也有每周的总额度限制，这个额度还是挺多的，所以也有人尝试通过 MCP 和本地工具连接网页端，实现备用开发（雾

至于 Antigravity，也就是大家经常说的 AGY，同样有 5 小时额度和周额度，除了谷歌自家的模型之外，还可以使用 Claude 等其他模型，不过额度少得可怜，基本是添头了，Claude Opus 的周额度按照 API 消耗粗略换算，大约也就 5 刀的样子

根据部分社区用户的实测，Pro 的周额度大概相当于 3 次完整的 5 小时额度；这只是非官方估算，具体限制请以账号页面为准。

我自己实际用下来，cli上基本上是氖龙组合（雾，Gemini Neon 操纵 GPT Sol/Astra，只要和agy cli说调用codex cli实现它就会自己开启自己盯着了，或者也可以让它自己修改自己的编排器模式，实现编排者gemini执行者gpt之类的

官方允许通过支持的接口调用未经修改的 Antigravity CLI，但不允许修改或绕过其运行时、把它当作第三方模型代理，也不允许共享个人权益。尝试编排时请先查看[官方 FAQ](https://antigravity.google/docs/faq/)，避免违反使用条款。

在 6.3 时代之前，这套组合还是很好用的，而且也比较节省额度，6.3大人出来后就不需要这些歪歪绕绕了（雾

至于让 Neon 自己来改，其实它写的前端并不怎么行哦，尝试过写游戏场景，相比于 GPT 的严谨性，也确实更容易出现一些小错误

所以还是更喜欢用来实现一些发散性的东西，作为创意和审美的搭档了

### Ultra 的第三方客户端权益

顺带一提，目前谷歌也终于给 Ultra 用户开放了第三方客户端调用订阅权益的途径，可以在 Hermes、OpenClaw、OpenCode 之类的受支持客户端里面直接登录 Google 使用 Gemini 了

相比于以前的反代很容易被封agy使用权限，当然第一次可以通过认错来恢复，第二次再犯就是永封了

这次官方终于开放了还是很不错的，而且agy本身也在一直优化，可恶，什么时候能下放到 Pro 啊（雾

[Antigravity 官方 FAQ](https://antigravity.google/docs/faq/)

## Google Colab && Kaggle

接下来就是我觉得很多人可能买了会员却完全没有用过的东西了

- [Google Colab](https://colab.research.google.com/)
- [Kaggle](https://www.kaggle.com/)

这两个都是谷歌旗下的云端计算平台，可以在网页端直接运行 Python 代码，并且可以使用谷歌提供的 GPU 和 TPU 算力

简单来说就是，如果你的电脑显卡不太行，或者不想让自己的电脑一直跑某个东西，就可以考虑把任务丢到这里来运行

### Google Colab

Google 在 2026 年 9 月将 Colab 的付费权益整合到了 Google AI 订阅中，目前各档位的额度如下

|订阅|每月计算单元|
|---|---|
|Google AI Plus|50 CU|
|Google AI Pro|200 CU|
|Google AI Ultra|2000 CU|

CU 即 Compute Unit，也就是计算单元，不同的 GPU 每小时消耗的 CU 是不同的，所以这里的 200 CU 并不代表 200 小时

具体可以在连接运行时之后查看每小时的消耗速度

比如假设某个运行环境每小时消耗 2 CU，那么 200 CU 就相当于 100 小时的运行时间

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

所以这里还有一个我觉得挺有意思的玩法，就是在 Linux 上部署 Colab CLI 或者连接 MCP，让自己的 AI Agent 去操纵 Colab，如果是windows的话，也可以尝试在自己的wsl里面下载

- [Google Colab CLI](https://github.com/googlecolab/google-colab-cli)
- [Google Colab MCP](https://github.com/googlecolab/colab-mcp)

目前官方 CLI 已经支持创建运行环境了

```
colab new
```

也可以指定 GPU

```
colab new --gpu T4
```

这样理论上你就可以让本地的 AGY 或者 Codex 自己申请云端机器、配置环境、运行模型、取回结果，然后释放机器了

甚至不一定非得是 AI 相关的任务，普通的数据处理、临时测试环境之类的也可以考虑丢过去

这个完整的自动化流程我还没有全部跑通，不过感觉比自己每次去网页上折腾有意思多了（笑

当然，Colab 终究不是 VPS，不要指望拿它来长期托管网站、代理或者各种需要 24 小时在线的服务，运行环境本身也是有生命周期的，重要的数据记得及时保存

### Kaggle

这个就更有意思了，因为即使你没有购买 Google AI Pro，也可以使用 Kaggle 提供的免费算力

目前常见的免费资源如下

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

不过这是之前针对 Colab Pro 和 Pro+ 推出的活动，现在 Google AI Pro 附带的 Colab 权益是否也能够享受这个福利，我还没有确认

[官方活动介绍](https://www.kaggle.com/blog/level-up-your-compute-more-gpu-hours-on-kaggle-wit/)

对于不想花钱的朋友来说，其实完全可以先去折腾 Kaggle，实在不够用了再考虑 Colab 的付费算力

## Google AI Studio && Google Cloud

- [Google AI Studio](https://aistudio.google.com/)
- [Google Cloud](https://console.cloud.google.com/)

如果说 Gemini 网页端里的 Gemini 其实是智障，真正的聪明 Gemini 其实在这里，AI Studio，说实话在这里聊天才是真的舒服

你也可以在这里调整模型的各种参数、设置 System Prompt、测试结构化输出、尝试多模态输入，以及构建自己的 AI 应用

除此之外，还可以获取 Gemini API Key，将 Gemini 接入自己的程序中，不过免费层级的 Key 额度少得可怜，开通付费计费之后可用的额度会好一些

而 Google AI Pro 也提供了 AI Studio 中部分模型和功能的更高免费使用额度，最起码用于聊天绰绰有余，也会有些人反代用来开发，而且这个不容易被封

### 每个月 10 刀的 API 赠金

并且通过 Google Developer Program 的权益，还可以领取每个月 10 刀的赠金

- [Google Developer Program](https://developers.google.com/program)
- [开发者权益说明](https://developers.google.com/profile/help/benefits)

不过注意，目前领取赠金还涉及开通 Google Cloud 的计费账户

我了解到的情况是，不同账号可能遇到预付款或付款验证要求；我的日区账号显示了 800 日元或 5000 日元的选项。是否收费、退款及适用金额应以 Google 的结算页面和条款为准。

所以具体就看自己的账号以及愿不愿意为了这每个月 10 刀的赠金先掏钱了

尤其是已经绑定了银行卡的朋友，记得看看自己的计费方式，不要最后为了薅羊毛反而被羊薅了（雾

Google Cloud 的预算提醒也不等于硬性的消费上限，调用 API 的时候还是需要注意的

### 给 AGY 续命

如果你领取了这份赠金，其实还有一个挺有意思的用途

[官方文档](https://antigravity.google/docs/pay-as-you-go/)确认，个人 Google 账号可以在 Antigravity CLI 和桌面版应用中使用自己的 Gemini API Key，按 Gemini API 价格计费。开发者赠金能否抵扣对应调用，仍要以实际计费账号和适用条款为准，使用前记得检查账单设置。

除此之外，如果自己有开发 AI 应用、做一些自动化脚本之类的需求，也可以考虑直接用这份赠金

每个月 10 刀说多不多，说少其实也不少了，尤其是使用比较便宜的模型来做一些简单任务的时候

[Gemini API 定价](https://ai.google.dev/gemini-api/docs/pricing)

## Google Flow && Flow Music

- [Google Flow](https://labs.google/fx/tools/flow)

这个我其实没怎么用过（雾，所以就简单介绍一下额度好了

目前 Flow 每天有 50 点免费额度，Pro 还有每个月 1000 点的额外额度

以 Veo 3.1 Lite 的 720p 视频为例，一次生成消耗 10 点，也就是每天可以免费生成 5 次，Pro 每个月额外的积分还能生成 100 次

如果每天都用完，按照一个月 30 天来算，就是 250 次，全部生成 8 秒的视频的话，理论上能有 33 分钟左右的原始素材

至于生成出来的东西究竟有多少能用，那就是另一个故事了（笑

另外还有用于音乐生成的 Flow Music，文中看到的说法是 Pro 每月有 10000 点音乐积分，且与视频积分分开；我还没有核实这一额度，请以账号页面为准

我自己目前还没有怎么尝试这两个东西，之后有制作游戏宣传视频或者音乐素材的需求再去折腾看看吧

## Gemini Notebook（NotebookLM）

- [Gemini Notebook](https://notebook.google/)
    

这个东西对于学生来说可能比前面的很多东西能用更久（雾

简单来说就是可以把自己的课件、PDF、网页等资料全部丢进去，然后围绕这些资料进行问答、生成思维导图、音频概览之类的

Pro 支持的笔记本数量和每个笔记本能够导入的资料数量也更多

不过我自己目前也没有怎么用过，正好最近要期末复习了，或许可以拿自己的课程资料去试试，之后再来补充实际体验

## Google One && 5TB 云存储

- [Google One](https://one.google.com/)
- [Google Drive](https://drive.google.com/)

最后别忘了，Google AI Pro 本身也是 Google One 的订阅

目前官网展示的标准 Pro 方案包含 5TB 的云存储空间，这些空间可以用于 Google Drive、Google Photos 和 Gmail，具体还是以自己账号显示的容量为准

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

此外还有一些我暂时没有的权益，比如部分套餐和地区提供的 YouTube Premium Lite、Google Home Premium、Google Health Premium，以及 Gmail 和 Google Docs 里面的 Gemini 功能，美区google账户的google voice虚拟号

这些就不展开讲了，有需求的朋友可以自己去 Google One 的权益页面看看，毕竟不同地区能领取的东西也不太一样

[Google AI 订阅权益对比](https://gemini.google/subscriptions/)

## 家庭组

如果你有好朋友、符合家庭组条件的其他账号，或者真正的家人（雾，你的大号开启了 Pro 及以上的会员后，可以看看家庭共享功能

最多可以和另外 5 名家庭组成员共享符合条件的订阅权益

不过家庭组并不代表其他人享受的也是完整权益

目前需要注意的几个地方：

- Google One 的云存储空间是共享的
- AGY 的家庭共享与额度限制请以官方条款及账号显示为准
- 每月 10 刀开发者赠金的家庭组适用范围请以账号中的实际领取条件为准
- Flow 的订阅积分存在家庭共享池，账号自己的每日免费积分需要另外区分
- Gemini App 和 AI Studio 的使用额度及适用范围请以各账号页面为准

[Google One 家庭共享说明](https://support.google.com/googleone/answer/9004015?hl=en)

# 最后

其实写这篇文章的过程中，我自己也发现有不少权益是买了之后一直没有用过的（雾

不过也没有必要为了把所有的额度用完而特意给自己找事情做

毕竟这些工具存在的意义是降低我们学习、开发和创作的成本，而不是让我们每天多一个清空额度的任务

知道自己手上有什么资源，在真正需要的时候能够想起来并且用上，我觉得就已经足够了