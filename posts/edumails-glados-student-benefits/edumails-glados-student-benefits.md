---
title: 国内高校教育邮箱官方权益指南：GitHub 学生包、JetBrains、Azure 与阿里云
published: 2026-06-27
created: 2026-06-27
updated: 2026-12-28
lastEdited: 2026-12-28
majorUpdated: 2026-12-28
updateCount: 14
description: 整理国内高校 edu.cn 教育邮箱和 GitHub 学生包目前还能领的官方权益（2026 年 12 月复查）：分清直接用邮箱能申的和非得过 GitHub 学生包才能领的，顺手补上 swot 域名检查、Zed/Cursor/Copilot 变动、苹果教育优惠和 Unity/团结引擎的区别
image: ""
tags:
  - 实操教程
  - 官方学生权益
  - 教育邮箱
  - GitHub
  - 云服务
category: 教程教学
draft: false
alias: ""
lang: zh-CN
translationKey: posts/edumails-glados-student-benefits/edumails-glados-student-benefits
---

其实挺现实的一件事是，很多同学读到毕业，压根不知道自己手里本来就有一个免费的教育邮箱

平时国内啥都靠手机号验证码，不怎么折腾电脑的话，连自己有没有普通邮箱都不一定清楚（其实只要挂着 QQ，就天然有一个 `QQ号@qq.com` 可以用，然后也可以看看我写的科普文章[[email-guide|邮箱科普]]）更别说去翻学校的信息门户了

但绝大多数高校在官网或者智慧校园里，都给学生配了 `@xxx.edu.cn` 邮箱，平时收收通知，顺带能拿去认证一堆海外开发和学术工具

我自己摸下来的顺序比较省事：先把学校邮箱找回来、查一遍域名干不干净，然后把 GitHub 学生包和 JetBrains 这两个最常用的拿了，后面缺服务器、云盘或者买苹果设备时，再回来按需翻对应的条目

想看更全的清单也可以逛逛别人整理的[教育邮箱权益总览](https://nav.edumails.cn)。这篇里混着两类东西：一部分是我早先自己领过用过的记录，另一部分是最近按官方页面重新核了一遍的现状

初版写于 2026 年 6 月 27 日，这次重新过了一遍是 **2026 年 12 月 25 日**。学生政策变得很快，这篇只保我核对那天的情况，真要领的时候还是以当天官网和结算页为准

下面留着的 GLaDOS 只是早先的领取记录，不保证现在还是老套餐；至于这段时间已经停了或者缩水的 Zed、Cursor、Copilot Student Pro，也都直接写在下面了

这篇算是个总入口，单个东西的具体折腾步骤我都拆成单篇放旁边了：

- **AI 额度与配置管理**：[[anyrouter-sharedchat-cc-switch-student-guide|大学生怎么用官方 AI 额度、AnyRouter、SharedChat 和 cc-switch 管理开发环境]]
- **Azure 日本服务器**：[[azure-students-100-credit-guide|领取 100 美元，用网页或 PowerShell 开一台日本 VPS]]
- **阿里云 300 元学生券**：[[aliyun-student-300-voucher-guide|阿里云学生 300 元代金券能买什么：一份先别浪费的使用指南]]
- **Cloudflare 免费全家桶**：[[cloudflare-free-tier-developer-guide|Cloudflare 免费层能帮开发者做什么：不花钱的赛博大善人全家桶]]
- **免费域名与学生包域名**：[[free-domain-and-web-community|给刚搭好的博客配一个免费域名，再去站长社区露个脸]]

## 动手之前：找回邮箱，顺手查一下学校域名有没有被污染

怎么拿邮箱倒是没什么门槛，进学校的信息门户或者智慧校园搜学生邮箱，用学号激活就能登录。顺带把学信网的中英文学籍报告下好存电脑里，现在海外那些网站精得很，光靠收封验证码邮件很多时候直接拒，经常让你补传证明

不过拿到邮箱之后别急着一顿乱注册，先去 GitHub 翻一下 [JetBrains/swot](https://github.com/JetBrains/swot) 这个仓库，搜一搜你们学校的后缀在不在 [国内高校 edu.cn 目录（lib/domains/cn/edu）](https://github.com/JetBrains/swot/tree/master/lib/domains/cn/edu) 下面，再看一眼 [滥用拉黑名单（abused.txt）](https://github.com/JetBrains/swot/blob/master/lib/domains/abused.txt) 和 [停用名单（stoplist.txt）](https://github.com/JetBrains/swot/blob/master/lib/domains/stoplist.txt)。海外一大堆学生优惠都直接拿这仓库当学校白名单

要是赶上你们学校邮箱以前被前辈或者卖号党薅太狠进了黑名单，那走纯邮箱自动验证能换的东西就会少一大截，碰上这种确实挺难绷的（悲

真进了黑名单也还有办法绕。JetBrains 和 GitHub Education 都能走人工通道，传学信网报告加一张清楚点的学生证照片，等几天过了照样拿授权。要是怀疑学校被误杀，也能去 `swot` 仓库提个 PR 或者发邮件问问客服

## 2026 年底这几个福利已经变了，别照老攻略白折腾

另外提醒一句，网上一两年前那些攻略现在好多早就用不了了，我 2026 年底自己重过了一遍，好几个以前的福利都已经关门或者砍过一刀。像 Zed 的学生计划我早些时候还白嫖过一年，每个月 10 刀 Agent 额度加无限补全，结果被假学生薅秃之后官方直接暂停了新申请（具体看 [zed.dev/education](https://zed.dev/education)），好在编辑器本身免费，自己挂 API Key 或本地 Agent 还能接着写

Cursor 也是同款结局，以前拿 SheerID 免费白嫖一年 Pro 的活动 2026 年 6 月底就关门了，现在顶多蹲蹲校园活动码。还有 Copilot Student Pro 其实早没了，改名成了 GitHub Copilot Student，代码补全倒还管够，但聊天模型不让你像以前那样随便切顶配，改成自动分配加有限额度了。Canva Pro 也不在学生包清单里了，DigitalOcean 的额度也改过，真要领的时候还是看当天页面为准（雾

## 先把 GitHub 学生包和 JetBrains 拿到手

[GitHub Student Developer Pack](https://education.github.com/pack) 还是排在最前面

它本身给 GitHub Pro，更重要的是后面一大堆好用的合作权益都挂在它名下，不先过这一关根本领不了，不过最近国内 `.edu.cn` 审得比以前严，建议把学信网英文学籍证明、真实姓名和定位资料都对整齐再提交，尽量一次过

[JetBrains 学生授权](https://www.jetbrains.com/community/education/#students) 全家桶（IDEA、PyCharm、WebStorm、CLion、Rider、GoLand 这些）只要在读就一直免费。邮箱没被 `swot` 拉黑的话几分钟就能过；要是域名挂了，直接点页面里的 GitHub 账号互通授权，或者走 Official Document 传学信网证明，绕开域名就行

## 分清哪些拿 `.edu.cn` 就能直接申，哪些非得过 GitHub 学生包

Azure 学生版和 JetBrains 全家桶这俩就比较好，拿学校邮箱直申能过，走学生包也能过

Notion Plus、Autodesk、Figma、Shapr3D 这些也基本都能直接用学校邮箱配学籍证明去官网申，微软中国商城买 Surface 还能直接打九折

但 Termius Pro 就完全不行，必须先通过 GitHub 学生包，再从学生包绑定登录才给免费

Heroku、MongoDB、Codespaces、Camber、Namecheap 的首年 `.me` 域名、1Password 还有那几家合作网课也都一样，全绑在学生包里，先过 GitHub 这关最省事

这里按通道顺手整理了一张速查表，领之前扫一眼走哪条路就行：

| 项目                                                     | 国内 `.edu.cn` 直申   | GitHub 学生包   | 学信网 / 校园身份       | 现在的实际情况                     |
| ------------------------------------------------------ | ----------------- | ------------ | ---------------- | --------------------------- |
| Azure for Students（100 美元/年）                           | 可以                | 可以           | —                | 满 18 岁不用绑卡，双通道都能走           |
| JetBrains 全家桶                                          | 域名没进 `swot` 黑名单就行 | 可以互通         | 可以人工审核           | 最稳，实在不行传学信网报告               |
| Notion Education（Plus 档）                               | 可以                | 可以           | —                | 拿教育邮箱升个人 Plus，不限文件上传        |
| Autodesk 教育社区（Maya/CAD/Fusion）                         | 可以                | —            | 配合学信网报告          | 一年一续，在读期间都能免费用              |
| Figma 教育版 / Shapr3D 教育版                                | 可以                | —            | 辅以学生证或学籍证明       | Figma 最近国内审得挺严，材料拍清楚点       |
| 微软中国商城 / Microsoft 365                                 | 视学校签约情况           | —            | —                | 微软中国商城拿教育邮箱买 Surface 之类常年九折 |
| Termius Pro & Team                                     | 不行                | **必须走 Pack** | —                | 跨平台 SSH 客户端很好用，但纯邮箱不认       |
| Heroku / MongoDB / Codespaces / Camber                 | 不行                | **必须走 Pack** | —                | 全都绑在 Pack 页面里               |
| Namecheap `.me` / Name.com / 1Password / Sentry / 合作网课 | 不行                | **必须走 Pack** | —                | 都是学生包合作权益                   |
| 阿里云 300 元学生券                                           | 部分入口支持            | —            | 支付宝学信网认证         | 能不能抵扣只看结算页                  |
| 中科院 OSCA 联盟云 1TB                                       | 可以                | —            | 支持 CARSI 登录      | 兼容 S3，能挂载成 Windows 盘符       |
| Apple 教育优惠 & Apple Music                               | —                 | —            | UNiDAYS / 支付宝学信网 | 苹果自家常年教育价，暑期返校季再送礼          |

## 云服务额度先看清：哪些是现金额度，哪些是按月配额

下面这几项是我 2026 年 10 月核对过官方页面的。Azure 和阿里云自己去认就行；Heroku、MongoDB、Codespaces、Camber 都是 GitHub 学生包里的东西

| 项目                                                                                                                            | 领取入口          | 给什么                                        | 有效期和续领                 | 领之前先看清                   |
| ----------------------------------------------------------------------------------------------------------------------------- | ------------- | ------------------------------------------ | ---------------------- | ------------------------ |
| Azure for Students                                                                                                            | 学校邮箱直申或学生包    | 100 美元 Azure 服务额度                          | 12 个月，还在读可续领           | 满 18 岁、全日制高校；不用信用卡       |
| [阿里云云工开物](https://university.aliyun.com/course/promotion25-activity?clubTaskBiz=subTask..12655012..10273..&userCode=gv5jbukv) | 学信网 / 高校邮箱    | 300 元学生专属券                                 | 学生身份期内每 12 个月一张，有效 1 年 | 只抵扣部分商品，放进购物车看结算页        |
| Heroku                                                                                                                        | 仅限 GitHub 学生包 | 每月 13 美元平台额度                               | 连续 24 个月，当月用不完作废       | 要有效信用卡或借记卡，超了会直接扣款       |
| MongoDB Atlas                                                                                                                 | 仅限 GitHub 学生包 | 50 美元 Atlas 额度，另含认证权益                      | 兑换码生成后 90 天内有效         | 要信用卡或 PayPal，不是 200 美元现金 |
| GitHub Codespaces                                                                                                             | 仅限 GitHub 学生包 | Pro 档每月 180 核时 + 20 GB-month 存储            | 按月重置                   | 2 核机器大概能开 90 小时，存储另算     |
| Camber Student                                                                                                                | 仅限 GitHub 学生包 | 每月 40 CPU 时、5 GPU 时、50 GB 存储、50 条 agent 消息 | 在读期间可用，看控制台显示          | 不保证任意 GPU 型号             |

这些全都是服务抵扣额度，没法提现，到期续领也得自己重新过一遍资格，不会躺着自动续

### Azure：每年 100 美元，不绑卡最省心

[Azure for Students](https://azure.microsoft.com/en-us/free/students/) 是我觉得最该先领的一个，不绑信用卡，100 美元可以在 12 个月里抵大部分 Azure 服务

外面常说的「每年 100 美元」，准确点说是在读期间可以逐年重新验证续订，并不是到期自动给你打下一笔钱

按[官方条款](https://azure.microsoft.com/en-us/pricing/offers/ms-azr-0170p/)，需要满 18 岁、在读全日制高校，并过学校邮箱或学生包验证。注意别点成 Azure for Students Starter，那个是另一回事，不带这 100 刀

拿来跑个小 API、交课程作业或者练手云部署都挺够用。不过区域和配额都有限制，别以为所有 GPU 或者 Marketplace 里的付费模型都能随便开。额度花完订阅会自动停，除非你自己手贱点升级成按量付费

具体怎么领、哪些免费规格别踩雷、怎么开日区小机，我单独写在了 [[azure-students-100-credit-guide|Azure 学生服务器教程]]，网页和 PowerShell 两种走法都有

## GitHub 学生包里值得顺手领的东西

下面这些全都绑在 [GitHub Student Developer Pack](https://education.github.com/pack) 里，过了学生包认证后进合作页逐个激活就行

### 1. Termius Pro 和其他几个顺手工具

- **Termius Pro & Team**：我平时连阿里云和 Azure 小鸡最常用的 SSH 客户端，界面干净，还能多端加密同步主机配置和密钥。再次提醒一句，**直接拿 `.edu.cn` 去官网申不了，必须绑 GitHub 学生包登录**
- **GitHub Copilot Student**：前面说过了，老 Pro 版没了，现在留下的是不限量代码补全外加一点自动模型的对话额度，写作业写脚手架还是够顺手的
- **Namecheap / Name.com 首年域名**：能白拿一个 `.me` 或者指定后缀首年免费域名加 SSL，第二年续费要恢复原价，不想操心续费的话用免费二级域名也行（后面单独讲）
- **Sentry 与 1Password**：做网页和 App 想看线上报错可以顺手领 Sentry；1Password 也会给一两年的个人档，带 SSH Key 管理，领的时候留意下到期续费设置
- **几家合作互动课**：FrontendMasters（6 个月前端课）、Educative（6 个月 70 多门实操课）、DataCamp（3 个月数据科学和 Python）、Boot.dev（3 个月后端和 DevOps），真有空学的时候再点激活，别刚开学全点了放着过期

### 2. Heroku：每月 13 美元，不是一口气给你 312 美元

[Heroku 学生入口和 FAQ](https://www.heroku.com/github-students) 要先过学生包且满 18 岁

额度是每月 13 美元，给 24 个月，合起来最多 312 美元。当月没花完月底直接清零，不攒到下个月，也不能二次申请。额度从获批当月 1 号开始算，月初申比较划算

能抵 Heroku 自家的 Eco / Basic dynos、Postgres 和 Key-Value Store，第三方付费插件不算。要绑有效银行卡，超额会真扣钱，适合跑个轻后端，不适合领完直接忘掉

### 3. MongoDB：50 美元数据库额度，别看成 200 美元余额

[MongoDB 学生入口](https://www.mongodb.com/students) 同样走 GitHub 学生包。50 美元是 Atlas 数据库额度，不是云服务器

页面上写着价值 200 美元，其实是 50 美元 Atlas 额度加上标价 150 美元的认证考试权益，而且认证得先学完对应路径才给考，不是领完券直接发证。兑换要绑卡或 PayPal，码生成后 90 天内得绑进组织。平时做小作业先看看免费集群 M0 够不够，够用就别急着切付费集群

### 4. Codespaces 和 Camber：按用量扣的云端环境

[Codespaces 计费说明](https://docs.github.com/en/billing/concepts/product-billing/github-codespaces) 里的 Pro 档是每月 180 核时加 20 GB-month 存储，学生包直接解锁

注意核时不是小时：2 核环境开 1 小时算 2 核时（大概能开 90 小时），4 核就是 45 小时，8 核 22.5 小时。关机停算力，但留着的环境还占存储，写完代码记得先 `git push` 再把不用的环境删了。没绑卡的话超额会自动停，不会乱扣钱

[Camber 的学生权益](https://education.github.com/pack#cambercloud) 偏数据分析和 AI 实验，给每月 40 CPU 小时、5 GPU 小时、50 GB 存储和 50 条 agent 消息。显卡规格和折算倍率以 [Camber 文档](https://docs.cambercloud.com/) 和控制台实时为准

## 苹果教育优惠，还有几个顺带提一句的

硬件这块平时国内很少有大厂常年给学生固定便宜价，苹果教育商店算是少有的一个，只有苹果自家有这套长期优惠

官网走 UNiDAYS 或者支付宝学信网认证就行，带学生证去线下直营店也可以，买 Mac 和 iPad 全年都能便宜几百到一千多，AppleCare+ 也有折扣。要是正好赶上 7 到 9 月的返校季，经常还会额外送副 AirPods 或者 Apple Pencil。顺带 Apple Music 学生版一个月才 6 块钱左右，曲库跟个人版一样，听歌多的挺划算

至于 CARSI、本校正版软件平台和 12306 火车票这些，基本算人尽皆知了，我就一嘴带过。放假在家下论文搜 CARSI 不用挂学校 VPN，装 Office 或 MATLAB 先看看学校有没有正版，12306 记得每年学信网核验一下就行

## 这些额度别一口气全开了，挑个小项目搭着用

不用看着「总价值几百美元」就把所有限时券同一天全领完。最好先定一个小目标，缺啥领啥：

- **写个人博客或作品展示页**：照着 [[astro-mizuki-blog-from-zero|简洁博客教程]] 丢上 Cloudflare Pages，再配个 [[free-domain-and-web-community|免费域名]]（顺带一提，早先常用的 DNSHE 最近收紧了新号额度并加了可选的付费永久升级，想完全免费折腾的话现在也可以看 DigitalPlat 的 `dpdns.org`、is-a.dev 或 ClouDNS，细节我都更新在免费域名那篇里了）
- **电脑带不动或临时换设备写代码**：开 GitHub Codespaces 2 核机器，用完随手停
- **课程作业要轻量后端和数据库**：数据库先用 MongoDB Atlas 免费 M0 或 50 刀额度，后端走不用绑卡的 Azure，或者 13 刀/月以内的 Heroku
- **想 24 小时挂点自托管小服务**：用 [[aliyun-student-300-voucher-guide|阿里云 300 元学生券]] 或 [[azure-students-100-credit-guide|Azure 学生额度]] 开一台小机，跑什么可以翻 [[2c2g-server-service-index|小服务器服务清单]]

## 网络和服务器

[GLaDOS](https://glados.space/register) 的[教育入口](https://glados.one/console/education)

GLaDOS Education提供：
1. 如果您是高中到大学（中国）的学生或教师，您可以免费获得GLaDOS的360天教育计划
2. 如果您是医学院（中国）的学生或老师，您可以免费获得GLaDOS的Pro Plan 360 Days
3. 如果您是中国大陆以外的学生，您可以免费获得GLaDOS的14天教育计划（edu.kg也可以）
4. 这是一次性优惠
5. 支持3个活动设备，每月高达100GB的流量，属于经济服务器（不针对流媒体内容进行优化）不支持 Netflix 解锁不支持高级功能

注册可以用这个邀请码，`JZELF-GSULR-G5LFS-BD1S4`

真要付费，结账时可以填我的优惠码 `AMIYADESI`，支付宝支付是九折

[阿里云学生入口](https://university.aliyun.com/course/promotion25-activity?clubTaskBiz=subTask..12655012..10273..&userCode=gv5jbukv) 的 300 元代金券不是现金，也不是所有商品都能抵扣

想买 ECS、轻量服务器、百炼 API 或无影，先放进购物车看结算页

我的实际踩坑和几个可选方向写在 [[aliyun-student-300-voucher-guide|阿里云学生 300 元代金券能买什么]]

网页只是放课程项目、文档或作品集的话，先用 [GitHub Pages](https://pages.github.com/) 或 [Cloudflare Pages](https://pages.cloudflare.com/)，够用再碰服务器

## OSCA 联盟云：面向高校和科研机构的云存储

除了学生包，还可以看看 [OSCA 联盟云](https://user-ocloud.ihep.ac.cn/)。这是开放科学计算联盟的公益性云存储项目，由中科院高能物理研究所计算中心运营维护，面向高校和科研机构提供跨站点的数据存储和访问。它兼容 S3，可以在网页管理文件，也可以用 S3 工具接入，适合课程项目和科研数据的存储需求。

在[用户入口](https://user-ocloud.ihep.ac.cn/)注册并提交审核；学校支持 CARSI 统一认证的话，也可以通过 CARSI 登录。审核通过后就可以查看和使用账号获分配的资源。注册、登录和使用演示见[官方快速入门](https://ocloud.ihep.ac.cn/docs?slug=%2Fdocs%2Fosca-oss%2Fquick-start%2Fquick-start.html)，可用容量和具体使用条件以账号及平台公布的信息为准。

### 1 TB 怎么用：分成两个 512 GB 的桶

我这边实际拿到的是 **1 TB 总配额**，每个存储桶分配 512 GB，建两个桶就能把空间分开用。创建时在网页控制台进入「桶列表」，点击「创建桶」，填写桶名称并将配额设为 512 GB；再按同样的方法创建第二个桶。

桶创建后名称不能修改，名称只能使用小写字母、数字和短横线，系统还会加上用户 ID 前缀。后面挂载时记得复制控制台显示的**完整桶名**。

我把两个桶分别挂载成 Windows 的 `X:` 和 `Y:`，在「此电脑」里看起来就是两个分开的盘：

![OSCA 的两个 512 GB 存储桶挂载为 Windows 的 X 盘和 Y 盘](osca-windows-drives.png)

这两个盘对应的是云端的两个桶，不是把电脑硬盘扩容了。账号的总配额和可分配容量可以在控制台查看。

### 挂载到 Windows，当成本地盘访问

我用的是 OSCA 的命令行客户端 JCli，配合 WinFsp 挂载。下面以两个空闲盘符 `X:` 和 `Y:` 为例：

1. 先安装 [WinFsp](https://winfsp.dev/rel/)，再从 [JCli 官方下载说明](https://ocloud.ihep.ac.cn/docs?slug=%2Fdocs%2Fosca-oss%2Fclient%2Fjcli%2Finstall.html)下载适合自己电脑的 Windows 版本，把 `jcli.exe` 放在方便找到的位置
2. 登录 OSCA 控制台，在「密钥管理」查看访问密钥 AK 和 SK，在「网关列表」查看 S3 网关地址。密钥是账号凭证，自己保存好，不要发给别人
3. 在 `jcli.exe` 所在目录打开 PowerShell，运行下面的命令，按提示填写 AK、SK、网关地址和桶名，完成认证：

```powershell
.\jcli.exe auth
```

4. 用控制台里的两个完整桶名，分别执行以下命令，把它们挂到两个**尚未使用**的盘符。把 `第一个桶的完整名称` 和 `第二个桶的完整名称` 换成自己的桶名：

```powershell
.\jcli.exe mount -bucket "第一个桶的完整名称" -f X:
.\jcli.exe mount -bucket "第二个桶的完整名称" -f Y:
```

完成后打开「此电脑」，就能像访问磁盘一样浏览和管理两个桶里的文件了。更多参数和其他系统的操作可以看 [JCli 官方挂载说明](https://ocloud.ihep.ac.cn/docs?slug=%2Fdocs%2Fosca-oss%2Fclient%2Fjcli%2Fmount.html)

挂载盘的读写依赖网络，JCli 也会使用本地缓存并在后台写回；重要文件复制后可以到网页控制台确认上传完成，再保留一份独立备份。它和真正的本地硬盘还是有区别的，会持续上传，除非你是wifi，否则还是按需连接和断开好了，我就在桌面写了一个连接和断开脚本
