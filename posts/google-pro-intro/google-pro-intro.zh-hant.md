---
title: "你買的是 Google AI Pro，又不是 Gemini Pro"
published: 2026-12-15
created: 2026-12-15
updated: 2026-12-15
lastEdited: 2026-12-15
updateCount: 1
description: 黑五上車 Google AI Pro，除了 Gemini 和氖龍組合，還有 Colab 每月 200 CU、開發者贈金和 Flow。聽了評論區的建議，拿下一期影片試了試動畫和配樂，順便弄清了那 10 刀到底怎麼用。
image: ""
tags:
  - Google
  - Gemini
category: "教學指南"
draft: false
alias: ""
lang: zh-Hant
translationKey: posts/google-pro-intro/google-pro-intro
---
# 起因

黑五上車買了一個年付半價的 Google AI Pro，也總算有了一個長期保障了

不過發現周圍買 Google AI Pro 的很多人，都只是用 Gemini 網頁版和 App 端聊天，再加上 AGY 寫腳本，於是想到把 Google AI Pro 真正的權益整理出來，好讓大家不用浪費

畢竟人家可是 Google 欸，從行動網路時代到現在 AI 時代都沒有落後的最大巨頭這一塊，你買的也是 Google AI Pro 而不是 Gemini Pro（誤

當然了，最後還是看你用不用得到，畢竟最終目標是讓權益為你服務，而不是讓你被額度綁架嘛（笑

第一版寫於 12 月 15 日，[第一期影片](https://www.bilibili.com/video/BV11pmoz6E2A)發出去之後，評論區有位佬說，谷歌全家桶的額度你用不完，甚至找不全

我本來還想說我找得挺全的啊，連 Flow Music 都寫了！

然後回來看了一眼，嗯，寫了兩行

正好下一期影片也要做動畫和配樂，就照著大家的推薦折騰了一下。試出來的東西，還有評論區問得比較多的幾個問題，都補在這篇裡了

# 權益介紹

## Gemini Web && Antigravity

這兩個想必就是眾所皆知的了（笑，網頁版可以生圖（Nano Banana 3）、生成影片、做 Deep Research 等等，除此之外還有專門用於影片生成的 Flow，以及用於資料整理的 Gemini Notebook（原 NotebookLM）

- [Gemini](https://gemini.google.com/)
- [Antigravity](https://antigravity.google/)

簡單講講額度吧

[Gemini 網頁端和 App](https://support.google.com/gemini/answer/16275805?hl=zh-Hans) 的消耗跟模型、任務複雜度和對話長度都有關係。每 5 小時刷新一次，還有每週總量限制，具體可以在設置裡的「使用限額」看

[Antigravity](https://antigravity.google/docs/plans) 也就是大家經常說的 AGY，付費 Pro 也是 5 小時加周額度。除了谷歌自家的模型之外，還可以用 Claude 等其他模型，不過 Claude 的額度少得可憐，基本是添頭了，大概5刀的樣子，就算是ultra20x也基本只有50刀（霧

之前看到有社區用戶把 Pro 一週的量估成大約 3 管完整的 5 小時額度的樣子，120刀

我自己在終端裡常用的還是氖龍組合，Gemini Neon 操縱 GPT Sol/Astra。直接跟 AGY CLI 說「這個交給 Codex CLI 實現」，它就會自己開起來，自己盯著了；也可以乾脆讓它改改agy自帶的編排模式，Gemini 負責安排，GPT 負責幹活

在 6.3 時代之前，這套組合還是很好用的，而且也比較省額度，6.3 大人出來後就不需要這些彎彎繞繞了（誤

至於讓 Neon 自己來改，其實它寫的前端並不怎麼行喔，試過讓它寫遊戲場景，相比於 GPT 的嚴謹度，確實也更容易出現一些小錯誤

所以還是更喜歡拿它來實現一些發散性的東西，當作創意和審美的搭檔了

### 還有哪些地方藏了個 Gemini

先說好，下面有些入口沒開 Pro 也能用，具體功能還得看地區和帳號

比如我現在想做一個遊戲的宣傳頁，搜別人是怎麼做的，可以在 [Google 搜索的 AI 模式](https://support.google.com/websearch/answer/16011537?hl=zh-Hans)裡問。開了一堆參考網頁，又懶得挨個複製給 Gemini，就把想對比的幾個標籤頁選給 [Chrome 裡的 Gemini](https://support.google.com/chrome/answer/16283624?hl=zh-Hans) 看

想看看自己的頁面大概長什麼樣，可以去玩玩 Google Labs 的 [Stitch](https://stitch.google.com/)。這個估計比讓 Neon 直接上來給我寫前端有意思多了

[Gmail、文檔、表格、幻燈片](https://support.google.com/drive/answer/13952129?hl=zh-Hans)裡也可以直接叫出 Gemini。至於手機上的 [Gemini Live](https://support.google.com/gemini/answer/15274899?hl=zh-Hans)，我覺得最方便的地方在於，有些東西你根本不知道叫什麼，打開攝像頭指給它看就好了

至於評論裡提到的 Gemini Agent，我這邊還沒灰度到，等哪天能讓它幹活了再來補

有位佬說這些地方各有一份額度。我去翻了一下，能查到各個產品的用量限制，沒找到一張把它們之間怎麼扣都寫明白的表，谷谷歌歌還是家大業大到處分散啊（霧

倒是有一個可以確定：[老的 Gemini CLI](https://github.com/google-gemini/gemini-cli/discussions/28017) 從 2026 年 6 月 18 日起就不再給個人免費版、Pro 和 Ultra 訂閱提供服務了。現在想在終端用個人訂閱，走的是 Antigravity CLI。自己填 API Key 又是另一回事

### Ultra 的第三方客戶端權益

順帶一提，Ultra 用戶可以在 Hermes、OpenClaw、OpenCode 等受支持的客戶端裡用 Google 登錄，調用 Gemini 了。這個入口跟拿 AGY 的登錄憑據去做反代是兩回事，後者可能會被暫停使用 AGY

可惡，什麼時候能把第三方登錄下放到 Pro 啊

[Antigravity 官方 FAQ](https://antigravity.google/docs/faq/)

## Google Colab && Kaggle

接下來就是我覺得很多人可能買了會員卻完全沒用過的東西了

- [Google Colab](https://colab.research.google.com/)
- [Kaggle](https://www.kaggle.com/)

這兩個都是 Google 旗下的雲端運算平台，可以在網頁端直接執行 Python 程式碼，並且使用 Google 提供的 GPU 和 TPU 算力

簡單來說就是，如果你的電腦顯卡不太行，或者不想讓自己的電腦一直跑某個東西，就可以考慮把任務丟到這裡來跑

### Google Colab

Google 在 2026 年 9 月把 Colab 的付費權益陸續整合進了 Google AI 訂閱。目前各檔位每月送的算力如下

|訂閱|每月運算單元|
|---|---|
|[Google AI Plus](https://support.google.com/googleone/answer/16882689?hl=en)|50 CU|
|[Google AI Pro](https://support.google.com/googleone/answer/14534406?hl=en)|200 CU|
|[Google AI Ultra](https://support.google.com/googleone/answer/16286513?hl=en)|按套餐分 1000 或 2000 CU|

CU 即 Compute Unit，也就是運算單元，不同的 GPU 每小時消耗的 CU 不同，所以這裡的 200 CU 並不代表 200 小時

具體可以在連接執行階段之後查看每小時的消耗速度

比方說假設某個執行環境每小時消耗 2 CU，那麼 200 CU 就相當於 100 小時的執行時間

評論區有人問，怎麼我說每個月送，Gemini 卻告訴他是 90 天？

**每個月發一次，90 天說的是有效期。** [Colab 的說明](https://research.google.com/colaboratory/faq.html)裡寫的是按權益生效的時間每月發放，[付費方案頁](https://colab.research.google.com/signup)則把過期時間單獨列了出來。上個月沒用完的不用趕在月底清掉，也不用等三個月才領下一次

還有人明明開了 Pro，進去卻是 0 CU。先看看 Colab 右上角登的是哪個號，再到「設置 → 訂閱」看看有沒有識別到。Google One 免費試用期不送這份算力，家庭組要看管理員的帳號，所在地區也得支持 Colab 付費服務。能用 Gemini，確實不代表能領到 Colab

至於拿來做什麼，那玩法就多了

- 執行本機電腦跑不動的開源模型
- 訓練 LoRA
- 執行 Whisper 進行語音辨識與字幕生成
- 使用 Qwen-TTS 進行語音合成
- 訓練 RVC 音色模型
- 使用 MinerU 解析複雜的 PDF 文件
- 使用 ComfyUI 進行雲端生圖
- 進行機器學習相關的實驗

我最近也在折騰 TTS 和 RVC 相關的東西，所以這些算力對我來說還是挺有用的

像是用 Qwen-TTS 合成出自己想要的音色之後，再利用 RVC 訓練音色模型，最後透過語音轉換來實現更可控的語氣和節奏，這就是我最近在嘗試的一種方案

而且對於偶爾才需要使用 GPU 算力的人來說，相比專門去租伺服器或升級自己的顯卡，直接使用訂閱中附帶的算力顯然方便多了

### 讓 AI 幫你操縱 Colab

當然了，如果每次都要自己開網頁、寫程式、設定環境、再下載結果，其實還是挺麻煩的

所以我想的是，既然已經有了 [Colab CLI](https://github.com/googlecolab/google-colab-cli)，那幹嘛不讓本地的 Agent 自己去開機器呢？官方 CLI 目前支持 Linux 和 macOS，我在 Windows 上用的是 WSL

裝好之後可以先跑一句 `colab usage`，看看還剩多少 CU、現在每小時在扣多少。真有東西要跑，再申請機器

```bash
colab new -s demo --gpu T4
colab status -s demo
```

這裡的 T4 是申請的型號，能不能分到還得看當時有沒有卡。跑完記得先把結果下載回來，再用 `colab stop -s demo` 釋放機器

評論區有位佬推薦了個[社區版 Colab MCP](https://github.com/amgallego8/Colab-MCP)。想在 Notebook 裡跟著 AI 一格一格改程式碼，可以試試[官方版](https://github.com/googlecolab/colab-mcp)。我想要的是在本地寫完腳本，丟上去跑，跑完把文件拿回來。社區版直接調上面那個 CLI，正好合適

這次做動畫，本來打算把畫面裡握筆的手單獨摳出來，好讓畫上去的線能被手擋住。MCP 都接好了，餘額也查到了，結果換了一條鏡頭就用不上這套方案了

於是這次我讓 AI 連上 Colab 做的事情就是，看了一眼我還有多少算力，然後一張卡都沒開

當然，Colab 終究不是 VPS，別指望拿它來長期託管網站、代理或各種需要 24 小時在線的服務，執行環境本身也是有生命週期的，重要資料記得及時保存

### Kaggle

這個就更有意思了，因為就算你沒有購買 Google AI Pro，也可以使用 Kaggle 提供的免費算力

以前在 Kaggle 上常見的有這些，實際能選到哪幾種，看自己 Notebook 裡的 Accelerator 列表

|硬體|規格|
|---|---|
|NVIDIA Tesla T4 × 2|單卡 16GB 顯示記憶體|
|NVIDIA Tesla P100|16GB 顯示記憶體|
|TPU v3-8|TPU 加速器|

GPU 的免費額度通常為每週 30 小時，TPU 也有單獨的免費額度，具體會依資源情況調整

也就是說，就算你一毛錢都不花，一個月也有機會使用大約 120 小時的 GPU 算力

不過雙 T4 的 32GB 總顯示記憶體並不等同於單張 32GB 顯示記憶體的顯卡，需要程式本身支援多卡執行

除此之外，Kaggle 還有一個比較有意思的連動權益

|訂閱|每週額外 GPU 時數|
|---|---|
|Colab Pro|15 小時|
|Colab Pro+|30 小時|

可以在 Kaggle Notebook 中透過 File → Link to Colab 來綁定自己的 Colab 訂閱，額外贈送的時數也不會消耗 Colab 的 CU

評論區有人提到，登上 Kaggle 識別到 Google AI Pro 以後，一週的 GPU 額度好像就從 30 小時變成了 45 小時

多出來的 15 小時倒是剛好對得上。不過 [Kaggle 的活動說明](https://www.kaggle.com/blog/level-up-your-compute-more-gpu-hours-on-kaggle-wit)點名的是單獨訂閱的 Colab Pro 和 Pro+。如果你只買了 Google AI Pro，我實測驗證並不會加，下面就是我的谷歌pro管理員賬戶登錄後的額度
![[Pasted image 20261219165753.png]]
對於不想花錢的朋友來說，其實完全可以先去折騰 Kaggle，實在不夠用了再考慮 Colab 的付費算力

## Google AI Studio && Google Cloud

- [Google AI Studio](https://aistudio.google.com/)
- [Google Cloud](https://console.cloud.google.com/)

如果說 Gemini 網頁版裡的 Gemini 其實是智障，真正的聰明 Gemini 其實在這裡——AI Studio，說實話在這裡聊天才是真的舒服

你也可以在這裡調整模型的各種參數、設定 System Prompt、測試結構化輸出、嘗試多模態輸入，以及打造自己的 AI 應用

除此之外，還可以取得 Gemini API Key，將 Gemini 接入自己的程式中，不過免費方案的 Key 額度少得可憐，開通付費計費之後可用的額度會好一些

這裡也要區分一下，[Pro 在 AI Studio 的 Playground 裡有更高的模型日限額](https://discuss.ai.google.dev/t/daily-usage-limits-for-models-in-ai-studio/185935)主要是免費的額度，如果你的聊天綁定了你的API KEY，或者你自己寫了個程序，把 API Key 填進去，走的就是那個 Key 所屬項目的額度和計費了

評論裡還有朋友問到港區。我查了下，[AI Studio 和 Gemini API 的地區列表](https://ai.google.dev/gemini-api/docs/available-regions)裡目前沒有香港，雖然目前agy放開了，要是衝著 API 來的，建議先看這個，免得會員都開好了才發現想用的東西用不了

### 每個月送的 10 刀到底能不能跑模型

能，我自己在評論區都回過一句「贈金不能跑模型」，結果下面馬上有人提醒我，得看你領的是哪一筆

- Google Cloud 新用戶的 [300 刀試用贈金](https://ai.google.dev/gemini-api/docs/billing#cloud-credits)，現在不能拿來抵扣 Gemini API 和 AI Studio 的費用
- Google AI Pro 通過 **Google Developer Program 每月領的 10 刀**，可以抵扣符合條件的 Gemini API 用量，其他符合條件的 Google Cloud 服務也能用

領的時候去[開發者權益頁](https://me.developers.google.com/benefits)，選一個 Cloud Billing 結算帳號。比如你 15 號第一次激活權益，下個月就看 15 號，不用 1 號一大早爬起來看谷歌怎麼還沒發錢

按[開發者權益說明](https://developers.google.com/profile/help/benefits)，每筆錢從發放起一年內有效。勾選 `Always use this billing account` 之後，以後每個月的贈金會自動進這個結算帳號。沒勾的話就得自己去領，已經領到的不能再換帳號

### 既然是送我的，怎麼還要我先掏錢

我當時用的日區帳號，兩個選項一個要我付 800 日元，一個要 5000 日元。評論區有人只要 5 美元，也有人碰到了 50 美元。所以先別急著照著別人的金額往裡充，看看頁面上寫的是什麼

**Prepay，預付費。** 調付費的 Gemini API 得先充錢，預付餘額大於 0 時，符合條件的用量會先扣贈金。要是預付餘額為 0，就算還躺著那 10 刀也用不了。自己充進去的錢一般不能退，符合條件轉成後付費時剩餘預付款會退回。[Gemini API 計費說明](https://ai.google.dev/gemini-api/docs/billing#cloud-credits-prepay)

**Postpay，後付費。** 有些結算帳號激活時也要先付一筆驗證款，金額跟國家和幣種有關。按 [Cloud Billing 的說明](https://docs.cloud.google.com/billing/docs/how-to/payment-methods)，關掉結算帳號時沒用完的這筆驗證款可以退。別看銀行卡上寫著凍結，就當這筆錢一定會在幾天後自動退回來，之前的10$時代，我就退過一次

至於辦哪張卡，國內目前招行比較容易開visa/mastercard，最近中行也有2233免費申領，如果想要更快的拿到就只能搞U卡了，雖然這種一般都不穩定而且需要你的身份證以及護照kyc，如果有條件去香港，可以參考我的這篇文章[[first-hong-kong|香港開卡記錄]]

### 那還能不能給 AGY 續命

可以，不過先看看你的 Key 屬於哪個項目，項目綁的是不是剛才領到贈金的那個結算帳號

[AGY 支持用自己的 Gemini API Key](https://antigravity.google/docs/plans) 跑本地對話。這時按 [Gemini API 價格](https://ai.google.dev/gemini-api/docs/pricing)計費，贈金用完了就可能花到自己的錢。別把這 10 刀當成 AGY 每個月多送的一管血

第一次用我建議就發一句話，等用量和抵扣都在帳單裡看明白了，再讓 Agent 自己幹活。光設個[預算提醒](https://docs.cloud.google.com/billing/docs/how-to/budgets)，花到 10 刀的時候谷歌只會提醒你，不會自動幫你停下來

另外，評論區提到 Google Cloud 本身也能用 [gcloud](https://cloud.google.com/sdk/docs/overview) 或 API 開機器。這個走的是雲項目的帳單，跟上面 Colab 那 200 CU 分開算，有 [GPU 配額](https://docs.cloud.google.com/compute/resource-usage)也得看機房當時有沒有卡

## Google Flow && Flow Music

- [Google Flow](https://labs.google/fx/tools/flow)
- [Google Flow Music](https://www.flowmusic.app/)

### 先把圖畫對了，再花錢讓它動

評論區有個我很喜歡的用法，讓 AGY 幫你把畫面裡該有什麼、人物在幹什麼寫清楚，拿著這份提示詞去 Gemini 網頁端或者 Flow 出圖

樓裡有兩條回覆，一條說 Flow 裡生圖是免費的，另一條說自己用下來明明有每日限制

我去看了下，還真都對

[Flow 目前生圖和放大圖片都扣 0 點](https://support.google.com/flow/answer/16729550?hl=en)，但按模型限量。比如 Pro 用 Nano Banana 3，原生 1K 每天最多 150 張，原生 2K 最多 75 張。從第一次使用對應模型或共享額度組開始算 24 小時，不用等零點

影片用的是另一套[Flow 積分](https://support.google.com/flow/answer/16526234?hl=en)。每天有 50 點，Pro 每月額外 1000 點。我這次用 Veo 3.1 Lite 生成一條 720p、8 秒的動畫花了 10 點

按這個價格，每天都用完，一個月算 30 天，理論上可以生成 250 條，加起來有 33 分 20 秒！

然後我目前正在製作下一期博客動畫影片，讓6.3astra幫我寫提示詞

做整片的這一輪，餘額從 1040 變成了 850。有一條沒下載回來，拿到手的 18 條裡還包括很多中途廢棄的那條，所以用AI做好影片也不容易啊（悲

### 能不能讓 AI 自己批量生成影片

推薦 Colab MCP 的那位佬還順手推薦了 [gflow-cli](https://github.com/ffroliva/gflow-cli)，有命令行也有 MCP，可以把同一個工程裡的鏡頭排好，一個個提交，再把素材下載回來

這是社區項目，跟前面谷歌自己出的 Colab CLI 不一樣。我這邊查額度沒問題，提交影片的時候遇到了異常活動提示，就停了。後面的角色動畫是回到 Flow 網頁裡生成的

倒是音樂那邊，裝了支持 Flow Music 的版本之後，[用命令行生成配樂](https://ffroliva.github.io/gflow-cli/docs/USAGE/#gflow-audio-generate)跑通了。這個方式生成的音樂拿到連結就能聽，別把不打算給別人聽到的東西傳進去

### Flow Music 這次終於不止兩行了

Google AI Pro 包含 [Flow Music 的 Plus 套餐](https://www.flowmusic.app/pricing)，每月 10000 點音樂積分，跟剛才生成影片用的不是一筆

評論裡提到的 [Lyria 4](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/lyria-4/) 正在陸續開放，領到 Plus 積分和能選到 Lyria 4 是兩回事，先看看自己帳號的模型菜單

我第一次給試片配樂，深夜坐在電腦前寫東西一首，切到遊戲裡解謎一首，忽然想明白了再來一首。每種生成兩版，六條一共花了 30 點

單獨聽感覺都還行，放回去一看，短短幾十秒，光顧著聽我換歌了

而且提示詞裡明明白白寫了 `no vocals, no lyrics`，還是有一首給我唱起來了。可惡，連我自己的旁白都還沒錄呢

後來重做長曲，還是讓它圍著原先提示詞裡的三個音轉，D、E、A。深夜寫東西的時候讓鋼琴來彈，到了遊戲裡換成八音盒，再讓它給說話的地方多留點空

現在這版八分多鐘的粗剪一共用了三首。中間想通之前，先讓音樂停一下。到最後又回到那張桌子的時候，開頭的曲子也跟著回來了

## Gemini Notebook（NotebookLM）

- [Gemini Notebook](https://notebook.google/)

這個東西對學生來說可能比前面的很多東西能用更久（誤

簡單來說就是可以把自己的講義、PDF、網頁等資料全部丟進去，然後圍繞這些資料進行問答、生成心智圖、語音摘要之類的

Pro 支援的筆記本數量和每個筆記本能夠匯入的資料數量也更多

不過我自己目前也沒怎麼用過，正好最近要期末考複習了，或許可以拿自己的課程資料去試試，之後再來補充實際體驗

## Google One && 5TB 雲端儲存空間

- [Google One](https://one.google.com/)
- [Google Drive](https://drive.google.com/)

最後別忘了，Google AI Pro 本身也是 Google One 的訂閱

拿 5TB 這檔來說，空間可以用在 Google Drive、Google Photos 和 Gmail 上。[Google AI Pro 權益頁](https://support.google.com/googleone/answer/14534406?hl=en)現在列了 5TB 和 10TB 兩種，具體看你買的是哪個套餐

其實相比於單純拿來存照片和檔案，這 5TB 空間對有自己伺服器和各種開發專案的人來說，還有一些比較有意思的玩法

### 個人伺服器的備份

像是利用 Restic 和 Rclone 來實現自己 VPS 上的資料自動備份

- [Restic](https://restic.net/)
- [Rclone](https://rclone.org/)

Restic 可以進行加密、增量備份以及資料去重，Rclone 則可以用來連接 Google Drive

這樣就可以試著定期把自己伺服器上的資料庫、設定檔、專案資料之類的備份到 Google Drive 裡面了

當然，重要的資料還是建議在本機或其他地方也保留一份，畢竟哪天 Google 帳號出了什麼問題，自己的資料也跟著一起沒了就不好玩了

而且如果會員到期之後不續費，超出的儲存空間也不會一直免費幫你保留

### Colab + Google Drive

這兩個其實也可以組合起來用

比如需要批次處理一些影片、音訊或比較大的資料集，可以直接把素材放到 Google Drive 裡面，再透過 Colab 讀取和處理，最後將處理結果重新存回雲端硬碟

這樣就不用每次開一台新的 Colab 機器之後，又從自己的電腦重新上傳一遍素材了

像是語音合成需要用到的模型檔案、訓練資料、訓練出來的音色模型之類的，也可以考慮放在裡面

甚至可以把專案檔案放進去，再試著透過 AI Studio 匯入相關資料，讓滿血 Gemini 輔助自己開發，雖然這個我還沒試過（笑

### 其他權益

評論裡有人說 YouTube Premium Lite 也很好用。我又去看了一下，[部分付費 Pro 套餐](https://support.google.com/googleone/answer/14534406?hl=en)確實會自動附帶個人版 Lite。大部分普通影片能少看廣告，音樂、Shorts 和搜索瀏覽時還可能有廣告，也不包含 YouTube Music Premium

Google Home Premium、Google Health Premium 這些就看你所在的地區和手上有沒有對應的設備了。至於之前提到的美區 [Google Voice 免費號碼](https://support.google.com/voice/answer/9249103?hl=en)，這個單獨就有免費版，不用為了它開 Pro

[Google AI 訂閱權益比較](https://gemini.google/subscriptions/)

## 家庭群組

同一國家或地區符合條件的家庭成員，最多可以再加 5 個人。這裡我覺得最容易誤會的地方就是，六個人能用和每個人都發一份，差得可有點遠

- Google One 的存儲空間一起用，文件不會因此自動給家裡人看
- [家庭共享說明](https://support.google.com/googleone/answer/9004015?hl=en)專門點了 Flow 和 Antigravity 的名，有些用量限制是全家一起算的，別直接拿上面那 1000 點乘以六
- [Colab 的訂閱算力](https://support.google.com/googleone/answer/14534406?hl=en)給家庭組管理員。Google Developer Program 的付費權益也不共享，另外五個人不能各領 10 刀

# 最後

其實寫這篇文章的過程中，我自己也發現有不少權益是買了之後一直沒用過的（誤

不過也沒有必要為了把所有額度用完而特意給自己找事做

畢竟這些工具存在的意義，是降低我們學習、開發和創作的成本，而不是讓我們每天多一個清空額度的任務

知道自己手上有什麼資源，在真正需要的時候能夠想起來並且用上，我覺得就已經足夠了
