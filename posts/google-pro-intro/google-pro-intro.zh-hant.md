---
title: 你買的是 Google AI Pro，又不是 Gemini Pro
published: 2026-12-15
created: 2026-12-15
updated: 2026-12-15
lastEdited: 2026-12-15
updateCount: 1
description: 黑五上車 Google AI Pro，除了 Gemini 和氖龍組合，還有 Colab 每月 200 CU、開發者贈金和 Flow。聽了評論區的建議，拿下一期視頻試了試動畫和配樂，順便弄清了那 10 刀到底怎麼用。
image: ""
tags:
  - Google
  - Gemini
category: 教程教學
draft: false
alias: ""
lang: zh-Hant
translationKey: posts/google-pro-intro/google-pro-intro
---
# 起因

黑五上車買了一個年付半價的 Google AI Pro，也是終於有了一個長期保障了

不過發現周圍買 Google AI Pro 的很多都只是 Gemini Web 和 App 端聊天加上 AGY 寫腳本，於是想到了把 Google AI Pro 的真正權益寫出來，好讓大家不用浪費

畢竟人家可是谷歌欸，從移動互聯網時代到現在 AI 時代都沒有落後的最大巨頭這一塊，你買的也是 Google AI Pro 而不是 Gemini Pro（霧

當然了，最後還是看你是否用得到，畢竟最終的目標是權益服務你，而不是你被額度綁架嘛（笑

第一版寫於 12 月 15 日，[第一期視頻](https://www.bilibili.com/video/BV11pmoz6E2A)發出去之後，評論區有位佬說，谷歌全家桶的額度你用不完，甚至找不全

我本來還想說我找得挺全的啊，連 Flow Music 都寫了！

然後回來看了一眼，嗯，寫了兩行

正好下一期視頻也要做動畫和配樂，就照著大家的推薦折騰了一下。試出來的東西，還有評論區問得比較多的幾個問題，都補在這篇裡了

12 月 23 日又回來改了一次，前兩天把文章搬到了 [LINUX DO](https://linux.do/t/topic/3396942)，結果有些佬直接把文章給了AI，我覺得這也是一種很好的方式呢

想讓自己的 AI 也幫忙看看的，可以直接跳到[最後的提示詞](#我买的这些东西到底用得上几个)

# 權益介紹

## Gemini Web && Antigravity

這兩個想必就是眾所周知的了（笑，網頁端可以出圖（Nano Banana 3）、生視頻、做 Deep Research 等等，除此之外還有專門用於視頻生成的 Flow 和用於資料整理的 Gemini Notebook（原 NotebookLM）

- [Gemini](https://gemini.google.com/)
- [Antigravity](https://antigravity.google/)

簡單講講額度吧

[Gemini 網頁端和 App](https://support.google.com/gemini/answer/16275805?hl=zh-Hans) 的消耗跟模型、任務複雜度和對話長度都有關係。每 5 小時刷新一次，還有每週總量限制，具體可以在設置裡的「使用限額」看

[Antigravity](https://antigravity.google/docs/plans) 也就是大家經常說的 AGY，付費 Pro 也是 5 小時加周額度。除了谷歌自家的模型之外，還可以用 Claude 等其他模型，不過 Claude 的額度少得可憐，基本是添頭了，大概5刀的樣子，就算是ultra20x也基本只有50刀

之前看到有社區用戶把 Pro 一週的量估成大約 3 管完整的 5 小時額度，摺合 120 刀左右

我自己在終端裡常用的還是氖龍組合，Gemini Neon 操縱 GPT Sol/Astra。直接跟 AGY CLI 說「這個交給 Codex CLI 實現」，它就會自己開起來，自己盯著了，也可以乾脆讓它改改 AGY 自帶的編排模式，Gemini 負責安排，GPT 負責幹活

在 6.3 時代之前，這套組合還是很好用的，而且也比較節省額度，6.3大人出來後就不需要這些歪歪繞繞了

至於讓 Neon 自己來改，其實它寫的前端並不怎麼行哦，嘗試過寫遊戲場景，相比於 GPT 的嚴謹性，也確實更容易出現一些小錯誤

所以還是更喜歡用來實現一些發散性的東西，作為創意和審美的搭檔了

### 還有哪些地方藏了個 Gemini

先說好，下面有些入口沒開 Pro 也能用，具體功能還得看地區和賬號

比如我現在想做一個遊戲的宣傳頁，搜別人是怎麼做的，可以在 [Google 搜索的 AI 模式](https://support.google.com/websearch/answer/16011537?hl=zh-Hans)裡問。開了一堆參考網頁，又懶得挨個複製給 Gemini，就把想對比的幾個標籤頁選給 [Chrome 裡的 Gemini](https://support.google.com/chrome/answer/16283624?hl=zh-Hans) 看

想看看自己的頁面大概長什麼樣，可以去玩玩 Google Labs 的 [Stitch](https://stitch.google.com/)。這個估計比讓 Neon 直接上來給我寫前端有意思多了

[Gmail、文檔、表格、幻燈片](https://support.google.com/drive/answer/13952129?hl=zh-Hans)裡也可以直接叫出 Gemini。至於手機上的 [Gemini Live](https://support.google.com/gemini/answer/15274899?hl=zh-Hans)，我覺得最方便的地方在於，有些東西你根本不知道叫什麼，打開攝像頭指給它看就好了

至於評論裡提到的 Gemini Agent，我這邊還沒灰度到，等哪天能讓它幹活了再來補

有位佬說這些地方各有一份額度。我去翻了一下，能查到各個產品的用量限制，沒找到一張把它們之間怎麼扣都寫明白的表，谷谷歌歌還是家大業大到處分散啊（霧

倒是有一個可以確定，[老的 Gemini CLI](https://github.com/google-gemini/gemini-cli/discussions/28017) 從 2026 年 6 月 18 日起就不再給個人免費版、Pro 和 Ultra 訂閱提供服務了。現在想在終端用個人訂閱，走的是 Antigravity CLI。自己填 API Key 又是另一回事

### Ultra 的第三方客戶端權益

順帶一提，Ultra 用戶可以在 Hermes、OpenClaw、OpenCode 等受支持的客戶端裡用 Google 登錄，調用 Gemini 了。這個入口跟拿 AGY 的登錄憑據去做反代是兩回事，後者可能會被暫停使用 AGY

可惡，什麼時候能把第三方登錄下放到 Pro 啊

[Antigravity 官方 FAQ](https://antigravity.google/docs/faq/)

## Google Colab && Kaggle

接下來就是我覺得很多人可能買了會員卻完全沒有用過的東西了

- [Google Colab](https://colab.research.google.com/)
- [Kaggle](https://www.kaggle.com/)

這兩個都是谷歌旗下的雲端計算平臺，可以在網頁端直接運行 Python 代碼，並且可以使用谷歌提供的 GPU 和 TPU 算力

簡單來說就是，如果你的電腦顯卡不太行，或者不想讓自己的電腦一直跑某個東西，就可以考慮把任務丟到這裡來運行

### Google Colab

Google 在 2026 年 9 月把 Colab 的付費權益陸續整合進了 Google AI 訂閱。目前各檔位每月送的算力如下

|訂閱|每月計算單元|
|---|---|
|[Google AI Plus](https://support.google.com/googleone/answer/16882689?hl=en)|50 CU|
|[Google AI Pro](https://support.google.com/googleone/answer/14534406?hl=en)|200 CU|
|[Google AI Ultra](https://support.google.com/googleone/answer/16286513?hl=en)|按套餐分 1000 或 2000 CU|

[71 樓](https://linux.do/t/topic/3396942/71)有位佬說 Ultra 是 2500 CU，我當時都已經回人家說看來搜得有誤差了，回來又點了一下上面表格裡的鏈接，谷歌自己寫的還是 1000 或者 2000（霧

所以表格暫時先這麼放著，如果有 Ultra 的朋友方便看一眼自己每個月新到賬多少，歡迎帶上具體套餐來補充一下，畢竟上個月沒用完的也可能還在裡面

CU 即 Compute Unit，也就是計算單元，不同的 GPU 每小時消耗的 CU 是不同的，所以這裡的 200 CU 並不代表 200 小時

具體可以在連接運行時之後查看每小時的消耗速度

比如假設某個運行環境每小時消耗 2 CU，那麼 200 CU 就相當於 100 小時的運行時間

評論區有人問，怎麼我說每個月送，Gemini 卻告訴他是 90 天？

**每個月發一次，90 天說的是有效期。** [Colab 的說明](https://research.google.com/colaboratory/faq.html)裡寫的是按權益生效的時間每月發放，[付費方案頁](https://colab.research.google.com/signup)則把過期時間單獨列了出來。上個月沒用完的不用趕在月底清掉，也不用等三個月才領下一次

還有人明明開了 Pro，進去卻是 0 CU。先看看 Colab 右上角登的是哪個號，再到「設置 → 訂閱」看看有沒有識別到。Google One 免費試用期不送這份算力，家庭組要看管理員的賬號，所在地區也得支持 Colab 付費服務。能用 Gemini，確實不代表能領到 Colab

至於拿來幹什麼，那就有很多玩法了

- 運行本地電腦帶不動的開源模型
- 訓練 LoRA
- 運行 Whisper 進行語音識別和字幕生成
- 使用 Qwen-TTS 進行語音合成
- 訓練 RVC 音色模型
- 使用 MinerU 解析複雜的 PDF 文檔
- 使用 ComfyUI 進行雲端生圖
- 進行機器學習相關的實驗

我最近也在折騰 TTS 和 RVC 相關的東西，所以這些算力對於我來說還是挺有用的

比如 Qwen-TTS 合成出自己想要的音色之後，再利用 RVC 訓練音色模型，最後通過語音轉換來實現更加可控的語氣和節奏，這就是我最近在嘗試的一種方案

而且對於偶爾才需要使用 GPU 算力的人來說，相比於專門去租服務器或者升級自己的顯卡，直接使用訂閱中附帶的算力顯然更加方便

### 讓 AI 幫你操縱 Colab

當然了，如果只是每次都要自己打開網頁，寫代碼，配置環境，再去下載結果，其實還是挺麻煩的

所以我想的是，既然已經有了 [Colab CLI](https://github.com/googlecolab/google-colab-cli)，那幹嘛不讓本地的 Agent 自己去開機器呢？官方 CLI 目前支持 Linux 和 macOS，我在 Windows 上用的是 WSL

裝好之後可以先跑一句 `colab usage`，看看還剩多少 CU、現在每小時在扣多少。真有東西要跑，再申請機器

```bash
colab new -s demo --gpu T4
colab status -s demo
```

這裡的 T4 是申請的型號，能不能分到還得看當時有沒有卡。跑完記得先把結果下載回來，再用 `colab stop -s demo` 釋放機器

評論區有位佬推薦了個[社區版 Colab MCP](https://github.com/amgallego8/Colab-MCP)。想在 Notebook 裡跟著 AI 一格一格改代碼，可以試試[官方版](https://github.com/googlecolab/colab-mcp)。我想要的是在本地寫完腳本，丟上去跑，跑完把文件拿回來。社區版直接調上面那個 CLI，正好合適

這次做動畫，本來打算把畫面裡握筆的手單獨摳出來，好讓畫上去的線能被手擋住。MCP 都接好了，餘額也查到了，結果換了一條鏡頭就用不上這套方案了

於是這次我讓 AI 連上 Colab 做的事情就是，看了一眼我還有多少算力，然後一張卡都沒開

然後我看到[評論區有位佬](https://linux.do/t/topic/3396942/73)已經搶到 A100，跑上千問了

當然，Colab 終究不是 VPS，不要指望拿它來長期託管網站、代理或者各種需要 24 小時在線的服務，運行環境本身也是有生命週期的，重要的數據記得及時保存

### Kaggle

這個就更有意思了，因為即使你沒有購買 Google AI Pro，也可以使用 Kaggle 提供的免費算力

以前在 Kaggle 上常見的有這些，實際能選到哪幾種，看自己 Notebook 裡的 Accelerator 列表

|硬件|規格|
|---|---|
|NVIDIA Tesla T4 × 2|單卡 16GB 顯存|
|NVIDIA Tesla P100|16GB 顯存|
|TPU v3-8|TPU 加速器|

GPU 的免費額度通常為每週 30 小時，TPU 也有單獨的免費額度，具體會根據資源情況調整

也就是說，即使你一分錢都不花，一個月也有機會使用大約 120 小時的 GPU 算力

不過雙 T4 的 32GB 總顯存並不等同於單張 32GB 顯存的顯卡，需要程序本身支持多卡運行

除此之外，Kaggle 還有一個比較有意思的聯動權益

|訂閱|每週額外 GPU 時長|
|---|---|
|Colab Pro|15 小時|
|Colab Pro+|30 小時|

可以在 Kaggle Notebook 中通過 File → Link to Colab 來綁定自己的 Colab 訂閱，額外贈送的時長也不會消耗 Colab 的 CU

評論區有人提到，登上 Kaggle 識別到 Google AI Pro 以後，一週的 GPU 額度好像就從 30 小時變成了 45 小時

多出來的 15 小時倒是剛好對得上。不過 [Kaggle 的活動說明](https://www.kaggle.com/blog/level-up-your-compute-more-gpu-hours-on-kaggle-wit)點名的是單獨訂閱的 Colab Pro 和 Pro+。我自己只買了 Google AI Pro，特意拿家庭組管理員的號登錄了一下，反正我這邊沒多出來這 15 小時，下面是我自己的額度

![[Pasted image 20261219165753.png]]

對於不想花錢的朋友來說，其實完全可以先去折騰 Kaggle，實在不夠用了再考慮 Colab 的付費算力

## Google AI Studio && Google Cloud

- [Google AI Studio](https://aistudio.google.com/)
- [Google Cloud](https://console.cloud.google.com/)

如果說 Gemini 網頁端裡的 Gemini 其實是智障，真正的聰明 Gemini 其實在這裡，AI Studio，說實話在這裡聊天才是真的舒服

你也可以在這裡調整模型的各種參數、設置 System Prompt、測試結構化輸出、嘗試多模態輸入，以及構建自己的 AI 應用

除此之外，還可以獲取 Gemini API Key，將 Gemini 接入自己的程序中，不過免費層級的 Key 額度少得可憐，開通付費計費之後可用的額度會好一些

這裡也要區分一下，[Pro 在 AI Studio 的 Playground 裡有更高的模型日限額](https://discuss.ai.google.dev/t/daily-usage-limits-for-models-in-ai-studio/185935)主要是免費的額度，如果你的聊天綁定了你的API KEY，或者你自己寫了個程序，把 API Key 填進去，走的就是那個 Key 所屬項目的額度和計費了

### 港區到底能不能用

我之前在這裡貼了個[AI Studio 和 Gemini API 的地區列表](https://ai.google.dev/gemini-api/docs/available-regions)，說裡面沒找到香港

然後[59 樓的佬友](https://linux.do/t/topic/3396942/59)說他之前用的就是港區，AI Studio 和 API 都能用，還預付了 100 港幣，不過他的賬號開得比較早

然後仔細想想，我自己之前不就有個港區小號領過 GCP 的贈金嗎（霧

所以港區能領 GCP 贈金，這個我自己可以現身說法了

不過之前我的港區贈金不能跑gemini4的模型，只能跑3.8flash，這似乎就是地區限制了...

不過我是在谷歌放開香港agy之前這樣跑的，也許現在已經放開了吧

### 每個月送的 10 刀到底能不能跑模型

能，我自己在評論區都回過一句「贈金不能跑模型」，結果下面馬上有人提醒我，得看你領的是哪一筆

- 2026 年 3 月 2 日之後新開的結算賬號，Google Cloud 送的 [300 刀試用贈金](https://ai.google.dev/gemini-api/docs/billing#cloud-credits)不能拿來抵扣 Gemini API 和 AI Studio 的費用
- Google AI Pro 通過 **Google Developer Program 每月領的 10 刀**，可以抵扣符合條件的 Gemini API 用量，其他符合條件的 Google Cloud 服務也能用

領的時候去[開發者權益頁](https://me.developers.google.com/benefits)，選一個 Cloud Billing 結算賬號。比如你 15 號第一次激活權益，下個月就看 15 號，不用 1 號一大早爬起來看谷歌怎麼還沒發錢

按[開發者權益說明](https://developers.google.com/profile/help/benefits)，每筆錢從發放起一年內有效。勾選 `Always use this billing account` 之後，以後每個月的贈金會自動進這個結算賬號。沒勾的話就得自己去領，已經領到的不能再換賬號

### 既然是送我的，怎麼還要我先掏錢

我當時用的日區賬號，兩個選項一個要我付 800 日元，一個要 5000 日元。評論區有人只要 5 美元，也有人碰到了 50 美元

**Prepay，預付費**

你自己充進去的是 [Gemini API 的預付餘額](https://ai.google.dev/gemini-api/docs/billing#cloud-credits-prepay)，餘額大於 0 時，符合條件的用量會先扣贈金。要是預付餘額為 0，就算還躺著那 10 刀也用不了

這筆錢一般不能退，直接關掉預付費賬號，剩下的錢也就沒了。例外是滿足條件之後從 Prepay 升到 Postpay，這時候剩下的預付款會原路退回

**Postpay，後付費**

有些賬號激活的時候也要先付一筆驗證款，具體多少和地區、幣種、付款方式以及風控都有關係。這筆錢後面可以用來抵扣賬單，沒用掉的部分可以申請退款，關掉結算賬號時沒用完的也會退，之前還是 10 刀的時候我就退過一次

不過也別剛激活就把錢退了，[谷歌自己寫了](https://docs.cloud.google.com/billing/docs/how-to/payment-methods)，如果你後面實際付的錢還沒達到驗證要求，這時候把驗證款退掉，賬號可能又不滿足激活條件了，甚至會被限制或者關閉

### 國內的卡能不能綁

可以，至少我黑五上車和後來交預付款用的都是 2233 萬事達，[上面那位佬](https://linux.do/t/topic/3396942/45)用的則是國內招行的萬事達，中間也折騰了好幾次才成功

我之前在評論區回了句只要是 Visa、Mastercard 就行，這句話說滿了，能刷過我這張又不代表能刷過你那張，還是先看看自己手上的卡能不能用吧，沒必要為了領這 10 刀專門跑一趟香港（笑

當然，如果你本來就準備去的話，可以參考我的這篇文章[[first-hong-kong|香港開卡記錄]]

### 那還能不能給 AGY 續命

可以，不過先看看你的 Key 屬於哪個項目，項目綁的是不是剛才領到贈金的那個結算賬號

[AGY 支持用自己的 Gemini API Key](https://antigravity.google/docs/plans) 跑本地對話。這時按 [Gemini API 價格](https://ai.google.dev/gemini-api/docs/pricing)計費，贈金用完了就可能花到自己的錢。別把這 10 刀當成 AGY 每個月多送的一管血

第一次用我建議就發一句話，等用量和抵扣都在賬單裡看明白了，再讓 Agent 自己幹活。光設個[預算提醒](https://docs.cloud.google.com/billing/docs/how-to/budgets)，花到 10 刀的時候谷歌只會提醒你，不會自動幫你停下來

另外，評論區提到 Google Cloud 本身也能用 [gcloud](https://cloud.google.com/sdk/docs/overview) 或 API 開機器。這個走的是雲項目的賬單，跟上面 Colab 那 200 CU 分開算，有 [GPU 配額](https://docs.cloud.google.com/compute/resource-usage)也得看機房當時有沒有卡

### 聽說還送一臺 VPS？

[56 樓](https://linux.do/t/topic/3396942/56)問到這個，我連怎麼用谷歌的網盤備份自己的服務器都寫了，結果谷歌自己那臺小雞倒是忘記寫了（霧

這個和 Kaggle 一樣，沒買 Pro 的朋友也可以看看，走的是 [Google Cloud 自己的免費層](https://cloud.google.com/free/docs/free-cloud-features)，需要有可用的結算賬號

在 Compute Engine 裡選普通的 `e2-micro`，區域選俄勒岡 `us-west1`、愛荷華 `us-central1` 或者南卡羅來納 `us-east1`，這三個地方的免費時長加起來夠一臺開滿一個月

注意是加起來，別看有三個地方就一邊開一臺啊（笑

另外有每月 30 GB·月的標準永久性磁盤額度，差不多就是一塊 30 GB 的標準盤用一個月，磁盤類型也記得看一下。北美往外發的流量這項每月只有 1 GB 免費，還不包括髮往中國和澳大利亞的流量

然後假設你就老老實實地開了一臺，什麼都沒跑，放在那裡一個月，為什麼還能收到三刀多的賬單？

因為你可能順手給它配了個[公網 IPv4](https://cloud.google.com/vpc/network-pricing)，普通虛擬機用著的這個地址一小時 0.005 刀，每個賬號每月免一小時，按 30 天算一下，光這個 IP 就差不多 3.60 刀了（霧

所以想找個地方掛自己的小項目可以看看這個，想跑模型的還是往上翻翻 Colab 吧，這臺可沒送顯卡

## Google Flow && Flow Music

- [Google Flow](https://labs.google/fx/tools/flow)
- [Google Flow Music](https://www.flowmusic.app/)

### 先把圖畫對了，再花錢讓它動

我的用法，讓 AGY 幫你把畫面裡該有什麼、人物在幹什麼寫清楚，拿著這份提示詞去 Gemini 網頁端或者 Flow 出圖

樓裡有兩條回覆，一條說 Flow 裡生圖是免費的，另一條說自己用下來明明有每日限制

我去看了下，還真都對

[Flow 目前生圖和放大圖片都扣 0 點](https://support.google.com/flow/answer/16729550?hl=en)，但按模型限量。比如 Pro 用 Nano Banana 3，原生 1K 每天最多 150 張，原生 2K 最多 75 張。從第一次使用對應模型或共享額度組開始算 24 小時，不用等零點

視頻用的是另一套[Flow 積分](https://support.google.com/flow/answer/16526234?hl=en)。每天有 50 點，Pro 每月額外 1000 點。我這次用 Veo 3.1 Lite 生成一條 720p、8 秒的動畫花了 10 點

按這個價格，每天都用完，一個月算 30 天，理論上可以生成 250 條，加起來有 33 分 20 秒！

然後我這次做下一期博客動畫視頻，讓 6.3 Astra 幫我寫提示詞

做整片的這一輪，餘額從 1040 變成了 850。有一條沒下載回來，剩下的 18 條裡面還有好幾條最後也沒用上

所以 33 分 20 秒這個數字大家看看就好，真剪起來我還得從這幾秒裡面再挑幾秒（悲

### 能不能讓 AI 自己批量生成視頻

推薦 Colab MCP 的那位佬還順手推薦了 [gflow-cli](https://github.com/ffroliva/gflow-cli)，有命令行也有 MCP，可以把同一個工程裡的鏡頭排好，一個個提交，再把素材下載回來

這是社區項目，跟前面谷歌自己出的 Colab CLI 不一樣。我這邊查額度沒問題，提交視頻的時候遇到了異常活動提示，就停了。後面的角色動畫是回到 Flow 網頁裡生成的

倒是音樂那邊，裝了支持 Flow Music 的版本之後，[用命令行生成配樂](https://ffroliva.github.io/gflow-cli/docs/USAGE/#gflow-audio-generate)跑通了。這個方式生成的音樂拿到鏈接就能聽

### Flow Music

Google AI Pro 包含 [Flow Music 的 Plus 套餐](https://www.flowmusic.app/pricing)，每月 10000 點音樂積分，跟剛才生成視頻用的不是一筆

我第一次給試片配樂，深夜坐在電腦前寫東西一首，切到遊戲裡解謎一首，忽然想明白了再來一首。每種生成兩版，六條一共花了 30 點

單獨聽感覺都還行，放回去一看，短短幾十秒，光顧著聽我換歌了

而且提示詞裡明明白白寫了 `no vocals, no lyrics`，還是有一首給我唱起來了。可惡，連我自己的旁白都還沒錄呢

## Gemini Notebook（NotebookLM）

- [Gemini Notebook](https://notebook.google/)

這個東西對於學生來說可能比前面的很多東西能用更久（霧

簡單來說就是可以把自己的課件、PDF、網頁等資料全部丟進去，然後圍繞這些資料進行問答、生成思維導圖、音頻概覽之類的

Pro 支持的筆記本數量和每個筆記本能夠導入的資料數量也更多

前面那位為了領 10 刀折騰了半天的佬，後來[又回來了一趟](https://linux.do/t/topic/3396942/50)，說哈吉米看他最近在學英語，就給他推薦了這個，拿學習資料生成了一段英文音頻，體驗還不錯

不過我自己目前也沒有怎麼用過，正好最近要期末複習了，或許可以拿自己的課程資料去試試，之後再來補充實際體驗

## Google One && 5TB 雲存儲

- [Google One](https://one.google.com/)
- [Google Drive](https://drive.google.com/)

最後別忘了，Google AI Pro 本身也是 Google One 的訂閱

拿 5TB 這檔來說，空間可以用在 Google Drive、Google Photos 和 Gmail 上。[Google AI Pro 權益頁](https://support.google.com/googleone/answer/14534406?hl=en)現在列了 5TB 和 10TB 兩種，具體看你買的是哪個套餐

其實相比於單純用來存照片和文件，這 5TB 空間對於有自己的服務器和各種開發項目的人來說，還有一些比較有意思的玩法

### 個人服務器的備份

比如利用 Restic 和 Rclone 來實現自己 VPS 上的數據自動備份

- [Restic](https://restic.net/)
- [Rclone](https://rclone.org/)

Restic 可以進行加密、增量備份以及數據去重，Rclone 則可以用來連接 Google Drive

這樣就可以嘗試定期把自己服務器上的數據庫、配置文件、項目數據之類的備份到 Google Drive 裡面了

當然，重要的數據還是建議在本地或者其他地方也保留一份，畢竟哪天谷歌賬號出了什麼問題，自己的數據也跟著一起沒了就不好玩了

而且如果會員到期之後不續費，超出的存儲空間也不會一直免費給你保留

### Colab + Google Drive

這兩個其實也可以組合起來用

比如需要批量處理一些視頻、音頻或者比較大的數據集，可以直接把素材放到 Google Drive 裡面，再通過 Colab 讀取和處理，最後將處理結果重新保存到雲盤

這樣就不用每次開一臺新的 Colab 機器之後，又從自己的電腦重新上傳一遍素材了

像是語音合成需要用到的模型文件、訓練數據、訓練出來的音色模型之類的，也可以考慮放在裡面

甚至可以把項目文件放進去，再嘗試通過 AI Studio 導入相關資料，讓滿血 Gemini 輔助自己開發，雖然這個我還沒嘗試過（笑

### 其他權益

Google Home Premium、Google Health Premium 這些就看你所在的地區和手上有沒有對應的設備了。至於之前提到的美區 [Google Voice 免費號碼](https://support.google.com/voice/answer/9249103?hl=en)，這個單獨就有免費版，不用為了它開 Pro

[Google AI 訂閱權益對比](https://gemini.google/subscriptions/)

## 家庭組

同一國家或地區符合條件的家庭成員，最多可以再加 5 個人。這裡我覺得最容易誤會的地方就是，六個人能用和每個人都發一份，差得可有點遠

- Google One 的存儲空間一起用，文件不會因此自動給家裡人看
- [家庭共享說明](https://support.google.com/googleone/answer/9004015?hl=en)專門點了 Flow 和 Antigravity 的名，有些用量限制是全家一起算的，別直接拿上面那 1000 點乘以六
- [Colab 的訂閱算力](https://support.google.com/googleone/answer/14534406?hl=en)給家庭組管理員。Google Developer Program 的付費權益也不共享，另外五個人不能各領 10 刀

<a id="我买的这些东西到底用得上几个"></a>

# 我買的這些東西到底用得上幾個

寫到這裡終於可以講講[41 樓那位佬](https://linux.do/t/topic/3396942/41)的玩法了

他直接把我這篇文章丟給了反重力，讓哈吉米結合他自己的工作區和以前聊過的東西，給他看看這些權益對他手上的項目分別有什麼用

然後他就跑去開了前面那個 10 刀的贈金，順帶還發現自己學英語可以用上 Notebook 的音頻概覽

我覺得最有意思的是，如果你現在問我，站長站長，我買了 Google AI Pro，拿來幹什麼比較好啊

我可能還在這裡給你推薦怎麼拿顯卡訓練音色，哈吉米都已經知道你最近在學英語了（霧

所以照著他的思路寫了一份提示詞，平時在哪裡和 AI 聊得最多就丟給誰吧，倒也不一定非得讓哈吉米來推薦谷歌的產品（笑

<details>
<summary><strong>點我展開，看看你的 Google AI Pro 買回來能幹嘛</strong></summary>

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


# 最後

其實寫這篇文章的過程中，我自己也發現有不少權益是買了之後一直沒有用過的（霧

不過也沒有必要為了把所有的額度用完而特意給自己找事情做

畢竟這些工具存在的意義是降低我們學習、開發和創作的成本，而不是讓我們每天多一個清空額度的任務

知道自己手上有什麼資源，在真正需要的時候能夠想起來並且用上，我覺得就已經足夠了
