---
title: "國內高校教育郵箱官方權益指南：GitHub 學生包、JetBrains、Azure 與阿里雲"
published: 2026-06-27
created: 2026-06-27
updated: 2026-12-28
lastEdited: 2026-12-28
majorUpdated: 2026-12-28
updateCount: 14
description: "整理國內高校 edu.cn 教育郵箱和 GitHub 學生包目前還能領的官方權益（2026 年 12 月複查）：分清直接用郵箱能申的和非得過 GitHub 學生包才能領的，順手補上 swot 域名檢查、Zed/Cursor/Copilot 變動、蘋果教育優惠和 Unity/團結引擎的區別"
image: ""
tags:
  - 實操教程
  - 官方學生權益
  - 教育郵箱
  - GitHub
  - 雲服務
category: 教程教學
draft: false
alias: ""
lang: zh-Hant
translationKey: posts/edumails-glados-student-benefits/edumails-glados-student-benefits
---

其實挺現實的一件事是，很多同學讀到畢業，壓根不知道自己手裡本來就有一個免費的教育郵箱

平時國內啥都靠手機號驗證碼，不怎麼折騰電腦的話，連自己有沒有普通郵箱都不一定清楚（其實只要掛著 QQ，就天然有一個 `QQ号@qq.com` 可以用，然後也可以看看我寫的科普文章[[email-guide|郵箱科普]]）更別說去翻學校的信息門戶了

但絕大多數高校在官網或者智慧校園裡，都給學生配了 `@xxx.edu.cn` 郵箱，平時收收通知，順帶能拿去認證一堆海外開發和學術工具

我自己摸下來的順序比較省事：先把學校郵箱找回來、查一遍域名乾不乾淨，然後把 GitHub 學生包和 JetBrains 這兩個最常用的拿了，後面缺服務器、雲盤或者買蘋果設備時，再回來按需翻對應的條目

想看更全的清單也可以逛逛別人整理的[教育郵箱權益總覽](https://nav.edumails.cn)。這篇裡混著兩類東西：一部分是我早先自己領過用過的記錄，另一部分是最近按官方頁面重新核了一遍的現狀

初版寫於 2026 年 6 月 27 日，這次重新過了一遍是 **2026 年 12 月 25 日**。學生政策變得很快，這篇只保我核對那天的情況，真要領的時候還是以當天官網和結算頁為準

下面留著的 GLaDOS 只是早先的領取記錄，不保證現在還是老套餐；至於這段時間已經停了或者縮水的 Zed、Cursor、Copilot Student Pro，也都直接寫在下面了

這篇算是個總入口，單個東西的具體折騰步驟我都拆成單篇放旁邊了：

- **AI 額度與配置管理**：[[anyrouter-sharedchat-cc-switch-student-guide|大學生怎麼用官方 AI 額度、AnyRouter、SharedChat 和 cc-switch 管理開發環境]]
- **Azure 日本服務器**：[[azure-students-100-credit-guide|領取 100 美元，用網頁或 PowerShell 開一臺日本 VPS]]
- **阿里雲 300 元學生券**：[[aliyun-student-300-voucher-guide|阿里雲學生 300 元代金券能買什麼：一份先別浪費的使用指南]]
- **Cloudflare 免費全家桶**：[[cloudflare-free-tier-developer-guide|Cloudflare 免費層能幫開發者做什麼：不花錢的賽博大善人全家桶]]
- **免費域名與學生包域名**：[[free-domain-and-web-community|給剛搭好的博客配一個免費域名，再去站長社區露個臉]]

## 動手之前：找回郵箱，順手查一下學校域名有沒有被汙染

怎麼拿郵箱倒是沒什麼門檻，進學校的信息門戶或者智慧校園搜學生郵箱，用學號激活就能登錄。順帶把學信網的中英文學籍報告下好存電腦裡，現在海外那些網站精得很，光靠收封驗證碼郵件很多時候直接拒，經常讓你補傳證明

不過拿到郵箱之後別急著一頓亂註冊，先去 GitHub 翻一下 [JetBrains/swot](https://github.com/JetBrains/swot) 這個倉庫，搜一搜你們學校的後綴在不在 [國內高校 edu.cn 目錄（lib/domains/cn/edu）](https://github.com/JetBrains/swot/tree/master/lib/domains/cn/edu) 下面，再看一眼 [濫用拉黑名單（abused.txt）](https://github.com/JetBrains/swot/blob/master/lib/domains/abused.txt) 和 [停用名單（stoplist.txt）](https://github.com/JetBrains/swot/blob/master/lib/domains/stoplist.txt)。海外一大堆學生優惠都直接拿這倉庫當學校白名單

要是趕上你們學校郵箱以前被前輩或者賣號黨薅太狠進了黑名單，那走純郵箱自動驗證能換的東西就會少一大截，碰上這種確實挺難繃的（悲

真進了黑名單也還有辦法繞。JetBrains 和 GitHub Education 都能走人工通道，傳學信網報告加一張清楚點的學生證照片，等幾天過了照樣拿授權。要是懷疑學校被誤殺，也能去 `swot` 倉庫提個 PR 或者發郵件問問客服

## 2026 年底這幾個福利已經變了，別照老攻略白折騰

另外提醒一句，網上一兩年前那些攻略現在好多早就用不了了，我 2026 年底自己重過了一遍，好幾個以前的福利都已經關門或者砍過一刀。像 Zed 的學生計劃我早些時候還白嫖過一年，每個月 10 刀 Agent 額度加無限補全，結果被假學生薅禿之後官方直接暫停了新申請（具體看 [zed.dev/education](https://zed.dev/education)），好在編輯器本身免費，自己掛 API Key 或本地 Agent 還能接著寫

Cursor 也是同款結局，以前拿 SheerID 免費白嫖一年 Pro 的活動 2026 年 6 月底就關門了，現在頂多蹲蹲校園活動碼。還有 Copilot Student Pro 其實早沒了，改名成了 GitHub Copilot Student，代碼補全倒還管夠，但聊天模型不讓你像以前那樣隨便切頂配，改成自動分配加有限額度了。Canva Pro 也不在學生包清單裡了，DigitalOcean 的額度也改過，真要領的時候還是看當天頁面為準（霧

## 先把 GitHub 學生包和 JetBrains 拿到手

[GitHub Student Developer Pack](https://education.github.com/pack) 還是排在最前面

它本身給 GitHub Pro，更重要的是後面一大堆好用的合作權益都掛在它名下，不先過這一關根本領不了，不過最近國內 `.edu.cn` 審得比以前嚴，建議把學信網英文學籍證明、真實姓名和定位資料都對整齊再提交，儘量一次過

[JetBrains 學生授權](https://www.jetbrains.com/community/education/#students) 全家桶（IDEA、PyCharm、WebStorm、CLion、Rider、GoLand 這些）只要在讀就一直免費。郵箱沒被 `swot` 拉黑的話幾分鐘就能過；要是域名掛了，直接點頁面裡的 GitHub 賬號互通授權，或者走 Official Document 傳學信網證明，繞開域名就行

## 分清哪些拿 `.edu.cn` 就能直接申，哪些非得過 GitHub 學生包

Azure 學生版和 JetBrains 全家桶這倆就比較好，拿學校郵箱直申能過，走學生包也能過

Notion Plus、Autodesk、Figma、Shapr3D 這些也基本都能直接用學校郵箱配學籍證明去官網申，微軟中國商城買 Surface 還能直接打九折

但 Termius Pro 就完全不行，必須先通過 GitHub 學生包，再從學生包綁定登錄才給免費

Heroku、MongoDB、Codespaces、Camber、Namecheap 的首年 `.me` 域名、1Password 還有那幾家合作網課也都一樣，全綁在學生包裡，先過 GitHub 這關最省事

這裡按通道順手整理了一張速查表，領之前掃一眼走哪條路就行：

| 項目                                                     | 國內 `.edu.cn` 直申   | GitHub 學生包   | 學信網 / 校園身份       | 現在的實際情況                     |
| ------------------------------------------------------ | ----------------- | ------------ | ---------------- | --------------------------- |
| Azure for Students（100 美元/年）                           | 可以                | 可以           | —                | 滿 18 歲不用綁卡，雙通道都能走           |
| JetBrains 全家桶                                          | 域名沒進 `swot` 黑名單就行 | 可以互通         | 可以人工審核           | 最穩，實在不行傳學信網報告               |
| Notion Education（Plus 檔）                               | 可以                | 可以           | —                | 拿教育郵箱升個人 Plus，不限文件上傳        |
| Autodesk 教育社區（Maya/CAD/Fusion）                         | 可以                | —            | 配合學信網報告          | 一年一續，在讀期間都能免費用              |
| Figma 教育版 / Shapr3D 教育版                                | 可以                | —            | 輔以學生證或學籍證明       | Figma 最近國內審得挺嚴，材料拍清楚點       |
| 微軟中國商城 / Microsoft 365                                 | 視學校簽約情況           | —            | —                | 微軟中國商城拿教育郵箱買 Surface 之類常年九折 |
| Termius Pro & Team                                     | 不行                | **必須走 Pack** | —                | 跨平臺 SSH 客戶端很好用，但純郵箱不認       |
| Heroku / MongoDB / Codespaces / Camber                 | 不行                | **必須走 Pack** | —                | 全都綁在 Pack 頁面裡               |
| Namecheap `.me` / Name.com / 1Password / Sentry / 合作網課 | 不行                | **必須走 Pack** | —                | 都是學生包合作權益                   |
| 阿里雲 300 元學生券                                           | 部分入口支持            | —            | 支付寶學信網認證         | 能不能抵扣只看結算頁                  |
| 中科院 OSCA 聯盟雲 1TB                                       | 可以                | —            | 支持 CARSI 登錄      | 兼容 S3，能掛載成 Windows 盤符       |
| Apple 教育優惠 & Apple Music                               | —                 | —            | UNiDAYS / 支付寶學信網 | 蘋果自家常年教育價，暑期返校季再送禮          |

## 雲服務額度先看清：哪些是現金額度，哪些是按月配額

下面這幾項是我 2026 年 10 月核對過官方頁面的。Azure 和阿里雲自己去認就行；Heroku、MongoDB、Codespaces、Camber 都是 GitHub 學生包裡的東西

| 項目                                                                                                                            | 領取入口          | 給什麼                                        | 有效期和續領                 | 領之前先看清                   |
| ----------------------------------------------------------------------------------------------------------------------------- | ------------- | ------------------------------------------ | ---------------------- | ------------------------ |
| Azure for Students                                                                                                            | 學校郵箱直申或學生包    | 100 美元 Azure 服務額度                          | 12 個月，還在讀可續領           | 滿 18 歲、全日制高校；不用信用卡       |
| [阿里云云工開物](https://university.aliyun.com/course/promotion25-activity?clubTaskBiz=subTask..12655012..10273..&userCode=gv5jbukv) | 學信網 / 高校郵箱    | 300 元學生專屬券                                 | 學生身份期內每 12 個月一張，有效 1 年 | 只抵扣部分商品，放進購物車看結算頁        |
| Heroku                                                                                                                        | 僅限 GitHub 學生包 | 每月 13 美元平臺額度                               | 連續 24 個月，當月用不完作廢       | 要有效信用卡或借記卡，超了會直接扣款       |
| MongoDB Atlas                                                                                                                 | 僅限 GitHub 學生包 | 50 美元 Atlas 額度，另含認證權益                      | 兌換碼生成後 90 天內有效         | 要信用卡或 PayPal，不是 200 美元現金 |
| GitHub Codespaces                                                                                                             | 僅限 GitHub 學生包 | Pro 檔每月 180 核時 + 20 GB-month 存儲            | 按月重置                   | 2 核機器大概能開 90 小時，存儲另算     |
| Camber Student                                                                                                                | 僅限 GitHub 學生包 | 每月 40 CPU 時、5 GPU 時、50 GB 存儲、50 條 agent 消息 | 在讀期間可用，看控制台顯示          | 不保證任意 GPU 型號             |

這些全都是服務抵扣額度，沒法提現，到期續領也得自己重新過一遍資格，不會躺著自動續

### Azure：每年 100 美元，不綁卡最省心

[Azure for Students](https://azure.microsoft.com/en-us/free/students/) 是我覺得最該先領的一個，不綁信用卡，100 美元可以在 12 個月裡抵大部分 Azure 服務

外面常說的「每年 100 美元」，準確點說是在讀期間可以逐年重新驗證續訂，並不是到期自動給你打下一筆錢

按[官方條款](https://azure.microsoft.com/en-us/pricing/offers/ms-azr-0170p/)，需要滿 18 歲、在讀全日制高校，並過學校郵箱或學生包驗證。注意別點成 Azure for Students Starter，那個是另一回事，不帶這 100 刀

拿來跑個小 API、交課程作業或者練手雲部署都挺夠用。不過區域和配額都有限制，別以為所有 GPU 或者 Marketplace 裡的付費模型都能隨便開。額度花完訂閱會自動停，除非你自己手賤點升級成按量付費

具體怎麼領、哪些免費規格別踩雷、怎麼開日區小機，我單獨寫在了 [[azure-students-100-credit-guide|Azure 學生服務器教程]]，網頁和 PowerShell 兩種走法都有

## GitHub 學生包裡值得順手領的東西

下面這些全都綁在 [GitHub Student Developer Pack](https://education.github.com/pack) 裡，過了學生包認證後進合作頁逐個激活就行

### 1. Termius Pro 和其他幾個順手工具

- **Termius Pro & Team**：我平時連阿里雲和 Azure 小雞最常用的 SSH 客戶端，界面乾淨，還能多端加密同步主機配置和密鑰。再次提醒一句，**直接拿 `.edu.cn` 去官網申不了，必須綁 GitHub 學生包登錄**
- **GitHub Copilot Student**：前面說過了，老 Pro 版沒了，現在留下的是不限量代碼補全外加一點自動模型的對話額度，寫作業寫腳手架還是夠順手的
- **Namecheap / Name.com 首年域名**：能白拿一個 `.me` 或者指定後綴首年免費域名加 SSL，第二年續費要恢復原價，不想操心續費的話用免費二級域名也行（後面單獨講）
- **Sentry 與 1Password**：做網頁和 App 想看線上報錯可以順手領 Sentry；1Password 也會給一兩年的個人檔，帶 SSH Key 管理，領的時候留意下到期續費設置
- **幾家合作互動課**：FrontendMasters（6 個月前端課）、Educative（6 個月 70 多門實操課）、DataCamp（3 個月數據科學和 Python）、Boot.dev（3 個月後端和 DevOps），真有空學的時候再點激活，別剛開學全點了放著過期

### 2. Heroku：每月 13 美元，不是一口氣給你 312 美元

[Heroku 學生入口和 FAQ](https://www.heroku.com/github-students) 要先過學生包且滿 18 歲

額度是每月 13 美元，給 24 個月，合起來最多 312 美元。當月沒花完月底直接清零，不攢到下個月，也不能二次申請。額度從獲批當月 1 號開始算，月初申比較划算

能抵 Heroku 自家的 Eco / Basic dynos、Postgres 和 Key-Value Store，第三方付費插件不算。要綁有效銀行卡，超額會真扣錢，適合跑個輕後端，不適合領完直接忘掉

### 3. MongoDB：50 美元數據庫額度，別看成 200 美元餘額

[MongoDB 學生入口](https://www.mongodb.com/students) 同樣走 GitHub 學生包。50 美元是 Atlas 數據庫額度，不是雲服務器

頁面上寫著價值 200 美元，其實是 50 美元 Atlas 額度加上標價 150 美元的認證考試權益，而且認證得先學完對應路徑才給考，不是領完券直接發證。兌換要綁卡或 PayPal，碼生成後 90 天內得綁進組織。平時做小作業先看看免費集群 M0 夠不夠，夠用就別急著切付費集群

### 4. Codespaces 和 Camber：按用量扣的雲端環境

[Codespaces 計費說明](https://docs.github.com/en/billing/concepts/product-billing/github-codespaces) 裡的 Pro 檔是每月 180 核時加 20 GB-month 存儲，學生包直接解鎖

注意核時不是小時：2 核環境開 1 小時算 2 核時（大概能開 90 小時），4 核就是 45 小時，8 核 22.5 小時。關機停算力，但留著的環境還佔存儲，寫完代碼記得先 `git push` 再把不用的環境刪了。沒綁卡的話超額會自動停，不會亂扣錢

[Camber 的學生權益](https://education.github.com/pack#cambercloud) 偏數據分析和 AI 實驗，給每月 40 CPU 小時、5 GPU 小時、50 GB 存儲和 50 條 agent 消息。顯卡規格和折算倍率以 [Camber 文檔](https://docs.cambercloud.com/) 和控制台實時為準

## 蘋果教育優惠，還有幾個順帶提一句的

硬件這塊平時國內很少有大廠常年給學生固定便宜價，蘋果教育商店算是少有的一個，只有蘋果自家有這套長期優惠

官網走 UNiDAYS 或者支付寶學信網認證就行，帶學生證去線下直營店也可以，買 Mac 和 iPad 全年都能便宜幾百到一千多，AppleCare+ 也有折扣。要是正好趕上 7 到 9 月的返校季，經常還會額外送副 AirPods 或者 Apple Pencil。順帶 Apple Music 學生版一個月才 6 塊錢左右，曲庫跟個人版一樣，聽歌多的挺划算

至於 CARSI、本校正版軟件平臺和 12306 火車票這些，基本算人盡皆知了，我就一嘴帶過。放假在家下論文搜 CARSI 不用掛學校 VPN，裝 Office 或 MATLAB 先看看學校有沒有正版，12306 記得每年學信網核驗一下就行

## 這些額度別一口氣全開了，挑個小項目搭著用

不用看著「總價值幾百美元」就把所有限時券同一天全領完。最好先定一個小目標，缺啥領啥：

- **寫個人博客或作品展示頁**：照著 [[astro-mizuki-blog-from-zero|簡潔博客教程]] 丟上 Cloudflare Pages，再配個 [[free-domain-and-web-community|免費域名]]（順帶一提，早先常用的 DNSHE 最近收緊了新號額度並加了可選的付費永久升級，想完全免費折騰的話現在也可以看 DigitalPlat 的 `dpdns.org`、is-a.dev 或 ClouDNS，細節我都更新在免費域名那篇裡了）
- **電腦帶不動或臨時換設備寫代碼**：開 GitHub Codespaces 2 核機器，用完隨手停
- **課程作業要輕量後端和數據庫**：數據庫先用 MongoDB Atlas 免費 M0 或 50 刀額度，後端走不用綁卡的 Azure，或者 13 刀/月以內的 Heroku
- **想 24 小時掛點自託管小服務**：用 [[aliyun-student-300-voucher-guide|阿里雲 300 元學生券]] 或 [[azure-students-100-credit-guide|Azure 學生額度]] 開一臺小機，跑什麼可以翻 [[2c2g-server-service-index|小服務器服務清單]]

## 網絡和服務器

[GLaDOS](https://glados.space/register) 的[教育入口](https://glados.one/console/education)

GLaDOS Education提供：
1. 如果您是高中到大學（中國）的學生或教師，您可以免費獲得GLaDOS的360天教育計劃
2. 如果您是醫學院（中國）的學生或老師，您可以免費獲得GLaDOS的Pro Plan 360 Days
3. 如果您是中國大陸以外的學生，您可以免費獲得GLaDOS的14天教育計劃（edu.kg也可以）
4. 這是一次性優惠
5. 支持3個活動設備，每月高達100GB的流量，屬於經濟服務器（不針對流媒體內容進行優化）不支持 Netflix 解鎖不支持高級功能

註冊可以用這個邀請碼，`JZELF-GSULR-G5LFS-BD1S4`

真要付費，結賬時可以填我的優惠碼 `AMIYADESI`，支付寶支付是九折

[阿里雲學生入口](https://university.aliyun.com/course/promotion25-activity?clubTaskBiz=subTask..12655012..10273..&userCode=gv5jbukv) 的 300 元代金券不是現金，也不是所有商品都能抵扣

想買 ECS、輕量服務器、百鍊 API 或無影，先放進購物車看結算頁

我的實際踩坑和幾個可選方向寫在 [[aliyun-student-300-voucher-guide|阿里雲學生 300 元代金券能買什麼]]

網頁只是放課程項目、文檔或作品集的話，先用 [GitHub Pages](https://pages.github.com/) 或 [Cloudflare Pages](https://pages.cloudflare.com/)，夠用再碰服務器

## OSCA 聯盟雲：面向高校和科研機構的雲存儲

除了學生包，還可以看看 [OSCA 聯盟雲](https://user-ocloud.ihep.ac.cn/)。這是開放科學計算聯盟的公益性雲存儲項目，由中科院高能物理研究所計算中心運營維護，面向高校和科研機構提供跨站點的數據存儲和訪問。它兼容 S3，可以在網頁管理文件，也可以用 S3 工具接入，適合課程項目和科研數據的存儲需求。

在[用戶入口](https://user-ocloud.ihep.ac.cn/)註冊並提交審核；學校支持 CARSI 統一認證的話，也可以通過 CARSI 登錄。審核通過後就可以查看和使用賬號獲分配的資源。註冊、登錄和使用演示見[官方快速入門](https://ocloud.ihep.ac.cn/docs?slug=%2Fdocs%2Fosca-oss%2Fquick-start%2Fquick-start.html)，可用容量和具體使用條件以賬號及平臺公佈的信息為準。

### 1 TB 怎麼用：分成兩個 512 GB 的桶

我這邊實際拿到的是 **1 TB 總配額**，每個存儲桶分配 512 GB，建兩個桶就能把空間分開用。創建時在網頁控制台進入「桶列表」，點擊「創建桶」，填寫桶名稱並將配額設為 512 GB；再按同樣的方法創建第二個桶。

桶創建後名稱不能修改，名稱只能使用小寫字母、數字和短橫線，系統還會加上用戶 ID 前綴。後面掛載時記得複製控制台顯示的**完整桶名**。

我把兩個桶分別掛載成 Windows 的 `X:` 和 `Y:`，在「此電腦」裡看起來就是兩個分開的盤：

![OSCA 的兩個 512 GB 存儲桶掛載為 Windows 的 X 盤和 Y 盤](osca-windows-drives.png)

這兩個盤對應的是雲端的兩個桶，不是把電腦硬盤擴容了。賬號的總配額和可分配容量可以在控制台查看。

### 掛載到 Windows，當成本地盤訪問

我用的是 OSCA 的命令行客戶端 JCli，配合 WinFsp 掛載。下面以兩個空閒盤符 `X:` 和 `Y:` 為例：

1. 先安裝 [WinFsp](https://winfsp.dev/rel/)，再從 [JCli 官方下載說明](https://ocloud.ihep.ac.cn/docs?slug=%2Fdocs%2Fosca-oss%2Fclient%2Fjcli%2Finstall.html)下載適合自己電腦的 Windows 版本，把 `jcli.exe` 放在方便找到的位置
2. 登錄 OSCA 控制台，在「密鑰管理」查看訪問密鑰 AK 和 SK，在「網關列表」查看 S3 網關地址。密鑰是賬號憑證，自己保存好，不要發給別人
3. 在 `jcli.exe` 所在目錄打開 PowerShell，運行下面的命令，按提示填寫 AK、SK、網關地址和桶名，完成認證：

```powershell
.\jcli.exe auth
```

4. 用控制台裡的兩個完整桶名，分別執行以下命令，把它們掛到兩個**尚未使用**的盤符。把 `第一个桶的完整名称` 和 `第二个桶的完整名称` 換成自己的桶名：

```powershell
.\jcli.exe mount -bucket "第一个桶的完整名称" -f X:
.\jcli.exe mount -bucket "第二个桶的完整名称" -f Y:
```

完成後打開「此電腦」，就能像訪問磁盤一樣瀏覽和管理兩個桶裡的文件了。更多參數和其他系統的操作可以看 [JCli 官方掛載說明](https://ocloud.ihep.ac.cn/docs?slug=%2Fdocs%2Fosca-oss%2Fclient%2Fjcli%2Fmount.html)

掛載盤的讀寫依賴網絡，JCli 也會使用本地緩存並在後臺寫回；重要文件複製後可以到網頁控制台確認上傳完成，再保留一份獨立備份。它和真正的本地硬盤還是有區別的，會持續上傳，除非你是wifi，否則還是按需連接和斷開好了，我就在桌面寫了一個連接和斷開腳本
