---
title: "你買的是 Google AI Pro，又不是 Gemini Pro"
published: 2026-12-15
created: 2026-12-15
updated: 2026-12-15
lastEdited: 2026-12-15
updateCount: 0
description: "黑五圓滿上車，從氖龍組合、免費 GPU、每月 10 美元 API 贈金，到讓 AI 自己申請雲端伺服器，看看黑五買下來的 Google AI Pro 究竟還有多少沒用過的權益"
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

以下是 2026 年 12 月 15 日的權益快照。不同地區、帳號和訂閱方案可能不同，額度和價格也會變動，請以帳號內顯示的資訊與官方說明為準。文中標註為個人體驗、社群估算或尚未驗證的部分，不代表官方承諾。
# 權益介紹

## Gemini Web && Antigravity

這兩個想必就是眾所皆知的了（笑，網頁版可以生圖（Nano Banana 3）、生成影片、做 Deep Research 等等，除此之外還有專門用於影片生成的 Flow，以及用於資料整理的 Gemini Notebook（原 NotebookLM）

- [Gemini](https://gemini.google.com/)
- [Antigravity](https://antigravity.google/)

簡單講講額度吧

目前 Gemini 採用的是基於實際運算消耗的額度機制，有每 5 小時重新整理的額度，同時也有每週的總額度限制，這個額度其實還挺多的，所以也有人嘗試透過 MCP 和本機工具連接網頁版，拿來當備用開發工具（誤

至於 Antigravity，也就是大家常說的 AGY，同樣有 5 小時額度和每週額度，除了 Google 自家的模型之外，還可以使用 Claude 等其他模型，不過額度少得可憐，基本上算是附贈的點綴了，Claude Opus 的每週額度按照 API 消耗粗略換算，大約也就 5 美元左右

根據部分社群使用者的實測，Pro 的每週額度大概相當於 3 次完整的 5 小時額度；這只是非官方估算，具體限制請以帳號頁面為準。

我自己實際用下來，CLI 上基本上是氖龍組合（誤，Gemini Neon 操縱 GPT Sol/Astra，只要跟 AGY CLI 說呼叫 Codex CLI 來實作，它就會自己開啟、自己盯著跑了，或者也可以讓它自己修改自己的編排器模式，實現編排者 Gemini、執行者 GPT 之類的配置

官方允許透過支援的介面呼叫未經修改的 Antigravity CLI，但不允許修改或繞過其執行環境、把它當作第三方模型代理，也不允許共享個人權益。嘗試編排時請先查看[官方 FAQ](https://antigravity.google/docs/faq/)，避免違反使用條款。

在 6.3 時代之前，這套組合還是很好用的，而且也比較省額度，6.3 大人出來後就不需要這些彎彎繞繞了（誤

至於讓 Neon 自己來改，其實它寫的前端並不怎麼行喔，試過讓它寫遊戲場景，相比於 GPT 的嚴謹度，確實也更容易出現一些小錯誤

所以還是更喜歡拿它來實現一些發散性的東西，當作創意和審美的搭檔了

### Ultra 的第三方用戶端權益

順帶一提，目前 Google 也終於給 Ultra 使用者開放了第三方用戶端呼叫訂閱權益的途徑，可以在 Hermes、OpenClaw、OpenCode 之類的受支援用戶端裡面直接登入 Google 使用 Gemini 了

相比以前用反向代理很容易被封鎖 AGY 使用權限——當然第一次可以透過認錯來恢復，第二次再犯就是永久封鎖了

這次官方終於開放了還是很不錯的，而且 AGY 本身也一直在優化，可惡，什麼時候能下放到 Pro 啊（誤

[Antigravity 官方 FAQ](https://antigravity.google/docs/faq/)

## Google Colab && Kaggle

接下來就是我覺得很多人可能買了會員卻完全沒用過的東西了

- [Google Colab](https://colab.research.google.com/)
- [Kaggle](https://www.kaggle.com/)

這兩個都是 Google 旗下的雲端運算平台，可以在網頁端直接執行 Python 程式碼，並且使用 Google 提供的 GPU 和 TPU 算力

簡單來說就是，如果你的電腦顯卡不太行，或者不想讓自己的電腦一直跑某個東西，就可以考慮把任務丟到這裡來跑

### Google Colab

Google 在 2026 年 9 月將 Colab 的付費權益整合進了 Google AI 訂閱中，目前各檔位的額度如下

|訂閱|每月運算單元|
|---|---|
|Google AI Plus|50 CU|
|Google AI Pro|200 CU|
|Google AI Ultra|2000 CU|

CU 即 Compute Unit，也就是運算單元，不同的 GPU 每小時消耗的 CU 不同，所以這裡的 200 CU 並不代表 200 小時

具體可以在連接執行階段之後查看每小時的消耗速度

比方說假設某個執行環境每小時消耗 2 CU，那麼 200 CU 就相當於 100 小時的執行時間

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

所以這裡還有一個我覺得很有意思的玩法，就是在 Linux 上部署 Colab CLI 或連接 MCP，讓自己的 AI Agent 去操縱 Colab，如果是 Windows 的話，也可以試著在自己的 WSL 裡面下載

- [Google Colab CLI](https://github.com/googlecolab/google-colab-cli)
- [Google Colab MCP](https://github.com/googlecolab/colab-mcp)

目前官方 CLI 已經支援建立執行環境了

```
colab new
```

也可以指定 GPU

```
colab new --gpu T4
```

這樣理論上你就可以讓本機的 AGY 或 Codex 自己申請雲端機器、設定環境、執行模型、取回結果，然後釋放機器了

甚至不一定非得是 AI 相關的任務，一般的資料處理、臨時測試環境之類的也可以考慮丟過去

這套完整的自動化流程我還沒全部跑通，不過感覺比自己每次去網頁上折騰有趣多了（笑

當然，Colab 終究不是 VPS，別指望拿它來長期託管網站、代理或各種需要 24 小時在線的服務，執行環境本身也是有生命週期的，重要資料記得及時保存

### Kaggle

這個就更有意思了，因為就算你沒有購買 Google AI Pro，也可以使用 Kaggle 提供的免費算力

目前常見的免費資源如下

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

不過這是之前針對 Colab Pro 和 Pro+ 推出的活動，現在 Google AI Pro 附帶的 Colab 權益是否也能享有這個福利，我還沒有確認

[官方活動介紹](https://www.kaggle.com/blog/level-up-your-compute-more-gpu-hours-on-kaggle-wit/)

對於不想花錢的朋友來說，其實完全可以先去折騰 Kaggle，實在不夠用了再考慮 Colab 的付費算力

## Google AI Studio && Google Cloud

- [Google AI Studio](https://aistudio.google.com/)
- [Google Cloud](https://console.cloud.google.com/)

如果說 Gemini 網頁版裡的 Gemini 其實是智障，真正的聰明 Gemini 其實在這裡——AI Studio，說實話在這裡聊天才是真的舒服

你也可以在這裡調整模型的各種參數、設定 System Prompt、測試結構化輸出、嘗試多模態輸入，以及打造自己的 AI 應用

除此之外，還可以取得 Gemini API Key，將 Gemini 接入自己的程式中，不過免費方案的 Key 額度少得可憐，開通付費計費之後可用的額度會好一些

而 Google AI Pro 也提供了 AI Studio 中部分模型和功能的更高免費使用額度，最起碼用來聊天綽綽有餘，也會有些人拿去反向代理用來開發，而且這個不容易被封鎖

### 每個月 10 美元的 API 贈金

並且透過 Google Developer Program 的權益，還可以領取每個月 10 美元的贈金

- [Google Developer Program](https://developers.google.com/program)
- [開發者權益說明](https://developers.google.com/profile/help/benefits)

不過要注意，目前領取贈金還涉及開通 Google Cloud 的計費帳戶

我了解到的情況是，不同帳號可能會遇到預付款或付款驗證要求；我的日區帳號顯示了 800 日圓或 5000 日圓的選項。是否收費、退款及適用金額應以 Google 的結算頁面和條款為準。

所以具體就看自己的帳號，以及願不願意為了這每個月 10 美元的贈金先掏錢了

尤其是已經綁定信用卡或金融卡的朋友，記得看看自己的計費方式，不要最後為了薅羊毛反而被羊薅了（誤

Google Cloud 的預算提醒也不等於硬性的消費上限，呼叫 API 的時候還是需要注意的

### 幫 AGY 續命

如果你領取了這份贈金，其實還有一個挺有意思的用途

[官方文件](https://antigravity.google/docs/pay-as-you-go/)確認，個人 Google 帳號可以在 Antigravity CLI 和桌面版應用程式中使用自己的 Gemini API Key，並依 Gemini API 價格計費。開發者贈金能否抵扣特定呼叫，仍要依實際帳單帳戶和適用條款而定，使用前記得檢查帳單設定。

除此之外，如果自己有開發 AI 應用、寫一些自動化腳本之類的需求，也可以考慮直接用這份贈金

每個月 10 美元說多不多，說少其實也不少了，特別是使用比較便宜的模型來做一些簡單任務的時候

[Gemini API 定價](https://ai.google.dev/gemini-api/docs/pricing)

## Google Flow && Flow Music

- [Google Flow](https://labs.google/fx/tools/flow)

這個我其實沒怎麼用過（誤，所以就簡單介紹一下額度好了

目前 Flow 每天有 50 點免費額度，Pro 還有每個月 1000 點的額外額度

以 Veo 3.1 Lite 的 720p 影片為例，一次生成消耗 10 點，也就是每天可以免費生成 5 次，Pro 每個月額外的點數還能生成 100 次

如果每天都用完，按照一個月 30 天來算，就是 250 次，全部生成 8 秒的影片的話，理論上能有 33 分鐘左右的原始素材

至於生成出來的東西究竟有多少能用，那就是另一個故事了（笑

另外還有用於音樂生成的 Flow Music，文中看到的說法是 Pro 每月有 10000 點音樂點數，且與影片點數分開；我還沒有核實這項額度，請以帳號頁面為準

我自己目前還沒有怎麼嘗試這兩個東西，之後有製作遊戲宣傳影片或音樂素材的需求再去折騰看看吧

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

目前官網展示的標準 Pro 方案包含 5TB 的雲端儲存空間，這些空間可以用於 Google Drive、Google Photos 和 Gmail，具體還是以自己帳號顯示的容量為準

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

此外還有一些我暫時沒有的權益，例如部分方案和地區提供的 YouTube Premium Lite、Google Home Premium、Google Health Premium，以及 Gmail 和 Google Docs 裡面的 Gemini 功能，還有美區 Google 帳號的 Google Voice 虛擬門號

這些就不展開講了，有需求的朋友可以自己去 Google One 的權益頁面看看，畢竟不同地區能領取的東西也不太一樣

[Google AI 訂閱權益比較](https://gemini.google/subscriptions/)

## 家庭群組

如果你有好朋友、符合家庭群組條件的其他帳號，或者真正的家人（誤，你的主帳號開啟了 Pro 及以上的會員後，可以看看家庭共享功能

最多可以和另外 5 名家庭群組成員共享符合條件的訂閱權益

不過家庭群組並不代表其他人享受的也是完整權益

目前需要注意的幾個地方：

- Google One 的雲端儲存空間是共享的
- AGY 的家庭共享與額度限制請以官方條款及帳號顯示為準
- 每月 10 美元開發者贈金的家庭群組適用範圍請以帳號中的實際領取條件為準
- Flow 的訂閱點數存在家庭共享池，帳號自己的每日免費點數需要另外區分
- Gemini App 和 AI Studio 的使用額度及適用範圍請以各帳號頁面為準

[Google One 家庭共享說明](https://support.google.com/googleone/answer/9004015?hl=en)

# 最後

其實寫這篇文章的過程中，我自己也發現有不少權益是買了之後一直沒用過的（誤

不過也沒有必要為了把所有額度用完而特意給自己找事做

畢竟這些工具存在的意義，是降低我們學習、開發和創作的成本，而不是讓我們每天多一個清空額度的任務

知道自己手上有什麼資源，在真正需要的時候能夠想起來並且用上，我覺得就已經足夠了
