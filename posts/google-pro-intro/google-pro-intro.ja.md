---
title: "あなたが買ったのは Google AI Pro であって、Gemini Pro ではない"
published: 2026-12-15
created: 2026-12-15
updated: 2026-12-15
lastEdited: 2026-12-15
updateCount: 1
description: "ブラックフライデーに契約した Google AI Pro。Gemini とネオン＆ドラゴンコンビのほかに、Colab が毎月 200 CU、開発者向けクレジット、それに Flow。コメントを参考に次の動画のアニメと音楽を作ってみました。例の 10 ドルの使い道もようやく判明！"
image: ""
tags:
  - Google
  - Gemini
category: "チュートリアル"
draft: false
alias: ""
lang: ja
translationKey: posts/google-pro-intro/google-pro-intro
---
# きっかけ

ブラックフライデーで年払い半額の Google AI Pro に無事飛び乗ることができて、ようやく長期的な安心感を手に入れました

ただ、周りで Google AI Pro を買った人を見ていると、Gemini の Web 版やアプリ版でチャットしたり、AGY でスクリプトを書いたりするだけというケースがとても多いんですよね。それなら Google AI Pro の本当の特典をまとめておけば、みんな無駄にせずに済むんじゃないかと思ったわけです

なにせ相手はあの Google ですからね。モバイルインターネット時代から今の AI 時代に至るまで一度も遅れをとっていない最大手の巨人なわけですし、あなたが買ったのも Gemini Pro ではなく Google AI Pro なんですから（すっとぼけ

もちろん、最終的には自分が本当に必要としているかどうか次第です。せっかくの特典は自分が使いこなすためのものであって、利用枠に振り回されるのが目的ではないですからね（笑）

初稿を書いたのは 12 月 15 日。[最初の動画](https://www.bilibili.com/video/BV11pmoz6E2A)を出したら、コメント欄で「Google のサービス一式、枠を使い切るどころか、全部見つけられるかも怪しい」と言われました。

いやいや、かなり調べたつもりですよ。Flow Music まで書いたんですよ！

と思って見直したら、うん、2 行でした。

ちょうど次の動画にアニメも劇伴も必要だったので、皆さんのおすすめを試してみました。その結果と、コメントでよく聞かれたことをここに追記しておきます。

# 特典紹介

## Gemini Web && Antigravity

この 2 つはさすがにみんなご存じですよね（笑）。Web 版では画像生成（Nano Banana 3）、動画生成、Deep Research などが使えますし、ほかにも動画生成に特化した Flow や、資料整理に使える Gemini Notebook（旧 NotebookLM）もあります

- [Gemini](https://gemini.google.com/)
- [Antigravity](https://antigravity.google/)

利用枠についても簡単に触れておきましょう

[Gemini のウェブ版とアプリ](https://support.google.com/gemini/answer/16275805?hl=zh-Hans)はモデル、作業の複雑さ、会話の長さで消費量が変わります。週間上限に達するまでは 5 時間ごとに回復。詳しくは設定の「使用量の上限」で確認できます。

[Antigravity](https://antigravity.google/docs/plans)、通称 AGY の有料 Pro にも 5 時間枠と週間枠があります。Google 純正モデル以外に Claude なども使えるんですが、Claude は本当におまけ程度。ざっくり 5 ドル分、Ultra 20x でも 50 ドル分くらいです。

コミュニティでは、Pro の週間枠は満タンの 5 時間枠およそ 3 回分、120 ドル相当という試算を見かけました。

私がターミナルでよく使うのは、Gemini Neon が GPT Sol/Astra を動かすネオン＆ドラゴンコンビです。AGY CLI に「これ、Codex CLI に実装してもらって」と言うだけで、起動から進捗確認までやってくれます。AGY 標準の指揮の仕方自体を変えて、Gemini が段取りを決め、GPT が手を動かすようにしてもいいですね。

6.3 時代より前は、この組み合わせがかなり使いやすくて枠の節約にもなっていたんですが、6.3 様が登場してからはそんな遠回りをする必要もなくなりました（すっとぼけ

ちなみに Neon 自身にコードを書かせてみると、フロントエンドは正直そこまで得意じゃないんですよね。ゲームのシーンを書かせてみたこともあるんですが、GPT の厳密さと比べると、ちょっとしたミスが出やすい印象でした

なので、発散的なアイデア出しや、クリエイティブ・デザイン面の相棒として使うほうが好みです

### こんなところにも Gemini

以下には Pro なしで使えるものもあります。使える機能は地域やアカウント次第です。

例えばゲームの紹介ページを作るなら、まず [Google 検索の AI モード](https://support.google.com/websearch/answer/16011537?hl=zh-Hans)でほかの人の作例を調べます。参考ページのタブが増えすぎて、いちいちコピペするのが面倒になったら、比べたいタブを選んで [Chrome の Gemini](https://support.google.com/chrome/answer/16283624?hl=zh-Hans) に見せればいいんです。

自分のページの仕上がりを先に見たいなら、Google Labs の [Stitch](https://stitch.google.com/) で遊んでみるのもあり。いきなり Neon にフロントエンドを書かせるより面白そうです。

[Gmail、ドキュメント、スプレッドシート、スライド](https://support.google.com/drive/answer/13952129?hl=zh-Hans)からも直接 Gemini を呼べます。スマホの [Gemini Live](https://support.google.com/gemini/answer/15274899?hl=zh-Hans) で一番便利なのは、名前すら分からないものをカメラで指し示せるところですね。

コメントにあった Gemini Agent はまだ私のところには来ていません。実際に働いてもらえるようになったら追記します。

それぞれ枠が別だというコメントもありました。各サービスの上限は調べられたんですが、どこで何をするとどの枠が減るのか、一覧表は見つからず。さすが Google、手広すぎてあちこちに散らばってますね。

一つ確かなのは、[従来の Gemini CLI](https://github.com/google-gemini/gemini-cli/discussions/28017) は 2026 年 6 月 18 日に個人の無料版、Pro、Ultra でのリクエスト受付を終了したこと。今、個人のサブスクでターミナルから使うなら Antigravity CLI です。自分で API キーを入れる場合は別の話ですよ。

### Ultra でサードパーティーのクライアントを使う

Ultra なら Hermes、OpenClaw、OpenCode などの対応クライアントで Google ログインして Gemini を使えます。AGY の認証情報でリバースプロキシを立てるのとは別です。後者は AGY の利用停止につながることもあります。

くうっ、Pro でも早く外部クライアントにログインさせてほしい！

[Antigravity 公式 FAQ](https://antigravity.google/docs/faq/)

## Google Colab && Kaggle

ここからは、会員になったのにまったく使ったことがない人が多そうだと思う特典です

- [Google Colab](https://colab.research.google.com/)
- [Kaggle](https://www.kaggle.com/)

どちらも Google 傘下のクラウド計算プラットフォームで、ブラウザ上から直接 Python コードを実行でき、Google が提供する GPU や TPU の計算資源を利用できます

簡単に言うと、自分の PC のグラフィックボードがあまり強くないときや、自分の PC でずっと処理を回しっぱなしにしたくないときに、タスクをこっちへ投げて動かせるというわけです

### Google Colab

2026 年 9 月、Google は Colab の有料特典を Google AI のサブスクに順次追加しました。月ごとの配布量はこちら。

|サブスクリプション|月間コンピューティングユニット|
|---|---|
|[Google AI Plus](https://support.google.com/googleone/answer/16882689?hl=en)|50 CU|
|[Google AI Pro](https://support.google.com/googleone/answer/14534406?hl=en)|200 CU|
|[Google AI Ultra](https://support.google.com/googleone/answer/16286513?hl=en)|プランにより 1,000 または 2,000 CU|

CU とは Compute Unit、つまりコンピューティングユニットのことです。使用する GPU によって 1 時間あたりの CU 消費量が異なるため、ここでの 200 CU は 200 時間を意味するわけではありません

具体的な消費ペースは、ランタイムに接続したあとに 1 時間あたりの消費量を確認できます

たとえば、ある実行環境が 1 時間あたり 2 CU 消費するなら、200 CU で 100 時間動かせる計算になります

「毎月もらえるって書いてあるのに、Gemini に聞いたら 90 日って言われたんだけど？」とコメントが来ました。

**配布は毎月、90 日は有効期限です。** [Colab の FAQ](https://research.google.com/colaboratory/faq.html)によると、特典が有効になった日を基準に毎月付与されます。[料金ページ](https://colab.research.google.com/signup)の期限はまた別。先月分を今月末までに無理に使い切る必要も、次の配布を 3 か月待つ必要もありません。

Pro に入ったのに 0 CU という方は、まず Colab 右上のアカウントと「設定 → 定期購入」を確認してみてください。Google One の無料体験は対象外。ファミリーなら管理者のアカウントで確認を。Colab の有料版が提供されている地域かどうかも重要で、Gemini が使えても Colab の特典が付くとは限りません。

何に使うかというと、遊び方は本当にいろいろあります

- ローカル PC では動かせないオープンソースモデルを動かす
- LoRA の学習をする
- Whisper を動かして音声認識や字幕生成をする
- Qwen-TTS で音声合成をする
- RVC の声質モデルを学習する
- MinerU で複雑な PDF ドキュメントを解析する
- ComfyUI でクラウド画像生成をする
- 機械学習まわりの実験をする

私も最近 TTS や RVC 関連をいじっているので、この計算資源はかなり重宝しています

たとえば Qwen-TTS で狙った声質を合成してから、RVC で声質モデルを学習し、最終的に音声変換でよりコントロールしやすい口調やリズムを実現する、というのが最近試しているやり方です

それに、たまにしか GPU パワーが必要にならない人にとっては、わざわざサーバーを借りたり自分のグラボを買い替えたりするより、サブスクに付いてくる計算資源をそのまま使うほうがずっと手軽ですよね

### AI に Colab を操作させる

とはいえ、毎回自分でブラウザを開いて、コードを書いて、環境を構築して、結果をダウンロードするのは正直かなり面倒です

せっかく [Colab CLI](https://github.com/googlecolab/google-colab-cli) があるんだから、手元のエージェントにマシンの確保まで任せたらいいのでは？ 公式 CLI は Linux と macOS に対応していて、私は Windows の WSL で使っています。

導入したらまず `colab usage` で残りの CU と 1 時間あたりの消費量を確認。実際に動かすものができたらマシンをリクエストします。

```bash
colab new -s demo --gpu T4
colab status -s demo
```

T4 はあくまで希望の機種で、確保できるかは空き次第です。終わったら先に結果をダウンロードして、`colab stop -s demo` でマシンを解放しましょう。

コメントで[コミュニティ版 Colab MCP](https://github.com/amgallego8/Colab-MCP)を教えてもらいました。ノートブックで AI と一緒にセルごとに直すなら[公式版](https://github.com/googlecolab/colab-mcp)もあります。私がやりたいのはローカルでスクリプトを書いて、向こうで実行して、ファイルを持ち帰ること。コミュニティ版はさっきの CLI を直接使うのでぴったりです。

今回のアニメでは、描き足した線が手の下に隠れるように、ペンを持つ手だけを切り抜く予定でした。MCP もつないで残高も確認して、別テイクに差し替えたら、切り抜き自体がいらなくなりました。

というわけで今回 AI に Colab でやってもらったのは、残りの計算量の確認。GPU は 1 台も起動してません。

もちろん、Colab はあくまで VPS ではないので、Web サイトの長期ホスティングやプロキシ、24 時間稼働が必要な各種サービスには使えません。実行環境自体にライフサイクルがあるので、大事なデータはこまめに保存しておくのを忘れずに

### Kaggle

こちらはさらに面白くて、Google AI Pro を買っていなくても Kaggle が提供する無料計算資源を使えます

以前 Kaggle でよく見かけたのはこちら。今選べる機種は自分のノートブックの Accelerator 欄を見てください。

|ハードウェア|スペック|
|---|---|
|NVIDIA Tesla T4 × 2|1 枚あたり 16GB VRAM|
|NVIDIA Tesla P100|16GB VRAM|
|TPU v3-8|TPU アクセラレータ|

GPU の無料枠は通常 1 週間あたり 30 時間で、TPU にも別途無料枠があり、リソース状況に応じて調整されます

つまり、1 円も払わなくても 1 か月に約 120 時間ほど GPU 計算資源を使えるチャンスがあるということです

ただし、T4 デュアルの合計 32GB VRAM は 32GB VRAM のシングル GPU とまったく同じというわけではなく、プログラム側がマルチ GPU に対応している必要があります

さらに Kaggle にはもう 1 つ面白い連携特典があります

|サブスクリプション|週間追加 GPU 時間|
|---|---|
|Colab Pro|15 時間|
|Colab Pro+|30 時間|

Kaggle Notebook の「File → Link to Colab」から自分の Colab サブスクリプションを紐づけることができ、追加でもらえる利用時間は Colab の CU を消費しません

Google AI Pro 会員だと認識されれば、Kaggle にログインしたら GPU 枠が週 30 時間から 45 時間になるらしい、というコメントがありました。

差の 15 時間は確かにぴったり。ただし [Kaggle の案内](https://www.kaggle.com/blog/level-up-your-compute-more-gpu-hours-on-kaggle-wit)で名指しされているのは単独契約の Colab Pro と Pro+ です。私が Google AI Pro だけで試しても増えませんでした。こちらがプラン管理者のアカウントでログインしたときの枠です。
![[Pasted image 20261219165753.png]]
お金をかけたくない方は、まず Kaggle を触ってみて、本当に足りなくなってから Colab の有料計算資源を検討するのでもまったく問題ないと思います

## Google AI Studio && Google Cloud

- [Google AI Studio](https://aistudio.google.com/)
- [Google Cloud](https://console.cloud.google.com/)

Gemini の Web 版にいる Gemini がポンコツだとしたら、本当に賢い Gemini はこちら、AI Studio にいます。正直、ここでチャットするのが一番快適です

モデルの各種パラメータ調整、System Prompt の設定、構造化出力のテスト、マルチモーダル入力の検証、自分の AI アプリ構築などもここで行えます

さらに Gemini API Key を発行して自分のプログラムに組み込むこともできます。もっとも無料枠の Key は利用枠が雀の涙ほどしかないので、有料請求を有効にしたほうが使える枠はだいぶマシになります

[Pro で AI Studio の Playground の 1 日の利用枠が増える](https://discuss.ai.google.dev/t/daily-usage-limits-for-models-in-ai-studio/185935)のは主に無料分です。チャットに自分の API キーを紐づけたり、自作プログラムにキーを入れたりすると、そのキーが属するプロジェクトの割り当てと課金が適用されます。

香港についても質問がありました。AGY は使えるようになりましたが、[AI Studio と Gemini API の対象地域一覧](https://ai.google.dev/gemini-api/docs/available-regions)には今のところ香港がありません。API が目当てなら、契約前にこちらを確認しておくのがおすすめです。

### 毎月の 10 ドルでモデルは使えるの？

使えます。私もコメント欄で「クレジットではモデルを動かせない」と返しちゃったんですが、すぐに「どのクレジットかによるよ」と教えてもらいました。

- Google Cloud 新規ユーザー向けの [300 ドルの無料トライアル](https://ai.google.dev/gemini-api/docs/billing#cloud-credits)は、現在 Gemini API と AI Studio の料金には充当できません。
- Google AI Pro で **Google Developer Program から毎月もらえる 10 ドル**は、対象の Gemini API や Google Cloud のサービスに使えます。

[開発者特典ページ](https://me.developers.google.com/benefits)で Cloud Billing の請求先アカウントを選びます。初回の有効化が 15 日なら次も翌月 15 日。毎月 1 日の早朝に起きて「Google、まだ振り込んでないの？」と確認しなくて大丈夫です。

[特典の説明](https://developers.google.com/profile/help/benefits)によると付与から 1 年間有効です。`Always use this billing account` にチェックを入れると、次回以降は同じ請求先に自動で適用されます。チェックしなければ毎月手動で受け取ります。適用済みの分は別の請求先には移せません。

### もらえるはずなのに、なんで先に払うの？

私の日本アカウントでは 800 円と 5,000 円の二択でした。コメント欄には 5 ドルの人も 50 ドルの人も。人の金額を真似して入金する前に、自分の画面を確認してくださいね。

**Prepay は前払い。** 有料の Gemini API を使うには先に入金が必要です。前払残高がプラスなら、対象の利用分には特典が先に使われます。残高がゼロだと、例の 10 ドルが残っていても使えません。入金額は原則返金不可ですが、条件を満たして後払いへ切り替えた場合は残額が返金されます。[Gemini API の課金について](https://ai.google.dev/gemini-api/docs/billing#cloud-credits-prepay)

**Postpay は後払い。** 開通時に確認のための前払いが必要なアカウントもあり、金額は国や通貨によります。[Cloud Billing の説明](https://docs.cloud.google.com/billing/docs/how-to/payment-methods)では、請求先アカウント閉鎖時にその未使用分は返金されます。カードの表示が保留中だからといって数日で自動的に戻るとは限りません。私も昔、10 ドルだった頃に一度返金してもらいました。

カードなら、中国本土では今は招商銀行の Visa や Mastercard が比較的作りやすく、中国銀行では最近 2233 カードの無料申込もありました。急ぐなら暗号資産カードという手もありますが、安定しない上に本人確認で身分証とパスポートを求められがちです。香港に行けるなら[[first-hong-kong|香港で口座を開いた記録]]もどうぞ。

### じゃあ AGY の延命にも使える？

使えます。まずキーがどのプロジェクトのものか、そのプロジェクトがさっき特典を受け取った請求先に紐づいているかを確認してください。

[AGY では自分の Gemini API キー](https://antigravity.google/docs/plans)でローカルの会話を動かせます。このときは [Gemini API の料金](https://ai.google.dev/gemini-api/docs/pricing)で計算されるので、特典が尽きたら自腹になることも。AGY の体力ゲージが毎月もう 1 本増えるわけじゃありません。

最初は一言だけ送って、請求明細で利用分と相殺額を確認できてからエージェントに任せるのがおすすめです。[予算アラート](https://docs.cloud.google.com/billing/docs/how-to/budgets)だけでは 10 ドルに達しても通知が来るだけで、自動停止はしません。

Google Cloud 自体も [gcloud](https://cloud.google.com/sdk/docs/overview) や API でマシンを立ち上げられるとコメントで教えてもらいました。これは Colab の 200 CU とは別のクラウドプロジェクトの請求です。[GPU の割り当て](https://docs.cloud.google.com/compute/resource-usage)があっても、データセンターに空きが必要です。

## Google Flow && Flow Music

- [Google Flow](https://labs.google/fx/tools/flow)
- [Google Flow Music](https://www.flowmusic.app/)

### 絵を決めてから、お金をかけて動かす

コメントで気に入ったのが、画面に何があって人物が何をしているかを AGY にきちんと書いてもらい、そのプロンプトでウェブ版 Gemini や Flow に絵を描かせる方法です。

そのやり取りで片方は「Flow の画像生成は無料」、もう片方は「使ってみたら 1 日の上限があった」と言っていました。

調べてみたら、どっちも正解でした。

[Flow の画像生成と拡大は現在 0 ポイント](https://support.google.com/flow/answer/16729550?hl=en)ですが、モデルごとに上限があります。Pro の Nano Banana 3 ならネイティブ 1K は 1 日最大 150 枚、2K は 75 枚。モデルまたは共通枠で最初に生成してから 24 時間なので、午前 0 時を待つ必要はありません。

動画には別の [Flow クレジット](https://support.google.com/flow/answer/16526234?hl=en)を使います。毎日 50 ポイント、Pro なら毎月さらに 1,000 ポイント。今回 Veo 3.1 Lite で 720p、8 秒のアニメを 1 本作るのに 10 ポイントかかりました。

この単価で毎日使い切ると、30 日で理論上は 250 本、合計 33 分 20 秒！

今ちょうど次のブログアニメを制作中で、6.3 Astra にプロンプトを書いてもらっています。

本編用の今回の生成で残高は 1,040 から 850 に。1 本はダウンロードできず、持ち帰った 18 本にも途中でボツにしたものが結構あります。AI でも良い動画を作るのは楽じゃないですね。

### AI に動画をまとめて作ってもらえる？

Colab MCP を教えてくれた方が [gflow-cli](https://github.com/ffroliva/gflow-cli) も紹介してくれました。CLI と MCP があり、同じプロジェクトのカットを並べて順番に送信し、素材をダウンロードできます。

Google 公式の Colab CLI と違ってコミュニティ製です。残高の確認はできましたが、動画の送信時に不審なアクティビティの警告が出たので中止。その後のキャラクターアニメは Flow のウェブ版で生成しました。

音楽のほうは Flow Music 対応版を入れたら、[コマンドラインからの劇伴生成](https://ffroliva.github.io/gflow-cli/docs/USAGE/#gflow-audio-generate)に成功しました。この方法で作った曲はリンクさえあれば聴けるので、人に聴かれたくないものはアップロードしないように。

### やっと 2 行を超えた Flow Music

Google AI Pro には [Flow Music の Plus プラン](https://www.flowmusic.app/pricing)がついてきます。毎月 10,000 音楽ポイントで、動画の分とは別です。

コメントにあった [Lyria 4](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/lyria-4/) も順次開放中です。Plus のポイントがもらえることと Lyria 4 を選べることは別なので、自分のモデル一覧を見てください。

最初の試作では夜中にパソコンに向かう場面に 1 曲、ゲームの謎解きに 1 曲、ひらめいたところでもう 1 曲。各 2 パターンで計 6 曲、30 ポイントでした。

単独で聴けば悪くないのに、映像に戻したら、ほんの数十秒の間に曲が替わることばかり気になっちゃって。

しかもプロンプトにはっきり `no vocals, no lyrics` って書いたのに、1 曲は歌い始めました。こっちのナレーションもまだ録ってないんですけど！

長い曲に作り直すときも、元のプロンプトにあったレ、ミ、ラの 3 音を軸にしました。夜中の作業中はピアノ、ゲームではオルゴール。セリフが入るところには少し余白を残してもらいます。

今の仮編集は 8 分ちょっとで全部で 3 曲。ひらめく直前に一度音楽を止めて、最後にあの机に戻ると、冒頭の曲も一緒に帰ってきます。

## Gemini Notebook（NotebookLM）

- [Gemini Notebook](https://notebook.google/)

これは学生にとっては、これまで紹介した多くの機能よりずっと長く使えるかもしれません（すっとぼけ

簡単に言うと、自分の講義スライド、PDF、Web ページなどの資料を丸ごと放り込んで、その資料をもとに質疑応答したり、マインドマップや音声概要を生成したりできるツールです

Pro では作成できるノートブックの数も、1 つのノートブックに取り込めるソース数も多くなっています

もっとも私自身はまだあまり使えていないんですが、ちょうどそろそろ期末試験の復習シーズンなので、自分の授業資料を入れて試してみようかなと思っています。実際の使用感はまたあとで追記しますね

## Google One && 5TB クラウドストレージ

- [Google One](https://one.google.com/)
- [Google Drive](https://drive.google.com/)

最後に忘れちゃいけないのが、Google AI Pro はそれ自体が Google One のサブスクリプションでもあるということです

5 TB のプランなら Google ドライブ、Google フォト、Gmail で共有できます。[Google AI Pro の特典ページ](https://support.google.com/googleone/answer/14534406?hl=en)には今 5 TB と 10 TB の両方が載っているので、自分のプランを確認してください。

ただ、写真やファイルを保存するだけじゃなく、自分のサーバーや各種開発プロジェクトを抱えている人にとっては、この 5TB にはほかにも面白い使い道があります

### 個人サーバーのバックアップ

たとえば、Restic と Rclone を使って自分の VPS 上のデータを自動バックアップする構成です

- [Restic](https://restic.net/)
- [Rclone](https://rclone.org/)

Restic で暗号化・増分バックアップ・重複排除を行い、Rclone で Google Drive に接続します

こうすれば、自分のサーバー上のデータベース、設定ファイル、プロジェクトデータなどを定期的に Google Drive へバックアップできます

もちろん、重要なデータはローカルや別の場所にも 1 つ控えを残しておくのがおすすめです。万が一 Google アカウントに何かトラブルがあったとき、自分のデータまで一緒に道連れになったら笑えませんからね

それに、サブスクリプションの期限が切れて更新しなかった場合、超過分のストレージがずっと無料で維持されるわけでもありません

### Colab + Google Drive

この 2 つを組み合わせて使うこともできます

たとえば動画や音声、大きめのデータセットを一括処理したいとき、素材をそのまま Google Drive に置いておいて、Colab から読み込んで処理し、処理結果をまた Drive に保存し直すことができます

これなら新しい Colab マシンを立ち上げるたびに、自分の PC から素材をアップロードし直す手間が省けます

音声合成で使うモデルファイルや学習データ、学習済みの声質モデルなんかも入れておくと便利そうです

さらにプロジェクトファイルを放り込んで、AI Studio から関連資料を読み込ませてフルスペックの Gemini に開発を手伝わせる、なんてこともできそうですが、まあこれはまだ試していません（笑）

### その他の特典

コメントで YouTube Premium Lite も好評でした。見直すと、[一部の有料 Pro プラン](https://support.google.com/googleone/answer/14534406?hl=en)には個人版 Lite が自動でついてきます。普通の動画の広告は減りますが、音楽、ショート、検索や閲覧中には出ることも。YouTube Music Premium は含まれません。

Google Home Premium や Google Health Premium は地域や機器次第です。以前触れた米国の [Google Voice の無料番号](https://support.google.com/voice/answer/9249103?hl=en)は単独の無料版があるので、そのために Pro に入る必要はありません。

[Google AI サブスクリプション特典比較](https://gemini.google/subscriptions/)

## ファミリーグループ

同じ国や地域に住む対象の家族をあと 5 人まで追加できます。6 人で使えるのと、6 人に 1 人分ずつ配られるのとでは、ずいぶん違いますよ。

- Google One の容量は共有しますが、ファイルまで勝手に家族に見えるわけではありません。
- [ファミリー共有の説明](https://support.google.com/googleone/answer/9004015?hl=en)に Flow と Antigravity が名指しされています。一部の上限は家族全体で共通なので、さっきの 1,000 ポイントを 6 倍しないように。
- [Colab の計算ユニット](https://support.google.com/googleone/answer/14534406?hl=en)はファミリーの管理者に付与されます。Google Developer Program の有料特典も共有されないので、残りの 5 人が 10 ドルずつ受け取ることはできません。

# おわりに

実はこの記事を書いている途中で、私自身も「買ってから一度も使っていない特典、けっこうあるな」と気づきました（すっとぼけ

とはいえ、すべての利用枠を使い切るためにわざわざ用事を作り出す必要はありません

結局のところ、こうしたツールは私たちの学習・開発・創作のコストを下げるためにあるものであって、「毎日利用枠を消化するタスク」を 1 つ増やすためのものではないですからね

自分がどんなリソースを手元に持っているのか知っていて、本当に必要なときに思い出してパッと使えれば、それだけでもう十分だと思います
