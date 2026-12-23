---
title: "당신이 산 건 Google AI Pro지, Gemini Pro가 아닙니다"
published: 2026-12-15
created: 2026-12-15
updated: 2026-12-23
lastEdited: 2026-12-23
updateCount: 2
description: "블랙 프라이데이에 구독한 Google AI Pro. Gemini와 네온롱 조합 말고도 매달 Colab 200 CU에 개발자 크레딧, Flow까지 있더라고요. 댓글을 보고 다음 영상의 애니메이션과 음악을 만들어 봤어요. 그 10달러를 어디에 쓰는지도 알아냈고요!"
image: ""
tags:
  - Google
  - Gemini
category: "튜토리얼"
draft: false
alias: ""
lang: ko
translationKey: posts/google-pro-intro/google-pro-intro
---
# 계기

블랙 프라이데이에 연간 결제 반값으로 Google AI Pro에 탑승하면서, 드디어 장기적인 안전망을 하나 마련하게 되었습니다.

그런데 주변에서 Google AI Pro를 구독한 사람들을 보니 대부분 Gemini 웹이나 앱으로 채팅하고 AGY로 스크립트 짜는 정도에만 쓰고 있더라고요. 그래서 Google AI Pro의 진짜 혜택들을 정리해 두면 다들 아깝게 버리는 일이 없겠다 싶었습니다.

아무래도 상대는 그 구글이잖아요. 모바일 인터넷 시대부터 지금의 AI 시대까지 단 한 번도 뒤처진 적 없는 최강 빅테크인데, 당신이 산 것도 Gemini Pro가 아니라 Google AI Pro라고요(농담).

물론 결국 본인에게 필요한지가 제일 중요하겠죠. 애초에 혜택이 나를 위해 존재해야지, 내가 할당량에 끌려다니면 안 되니까요(웃음).

초판은 12월 15일에 썼어요. [첫 영상](https://www.bilibili.com/video/BV11pmoz6E2A)을 올리고 나니 댓글에 이런 얘기가 있더라고요. 구글 서비스는 할당량을 다 쓰기는커녕 어디에 뭐가 있는지 다 찾지도 못할 거라고요.

아니, 저도 꽤 꼼꼼하게 찾았는데요? Flow Music까지 썼다고요!

다시 보니, 네. 두 줄 썼네요.

마침 다음 영상에 애니메이션이랑 음악이 필요해서 추천해 주신 것들을 써 봤어요. 그 후기와 댓글에 자주 올라온 질문을 여기에 덧붙였습니다.

12월 23일에 다시 내용을 보탰어요. 며칠 전 글을 [LINUX DO](https://linux.do/t/topic/3396942)에 올렸더니 몇몇 분이 글을 그대로 AI에게 주셨더라고요. 이것도 좋은 방법 같아요.

자기 AI에게도 살펴보게 하고 싶다면 [마지막 프롬프트](#我买的这些东西到底用得上几个)로 바로 가세요.

# 혜택 소개

## Gemini Web && Antigravity

이 둘은 다들 잘 아실 테죠(웃음). 웹에서는 이미지 생성(Nano Banana 3), 영상 생성, Deep Research 등을 할 수 있고, 그 외에도 영상 생성 전용인 Flow와 자료 정리용 Gemini Notebook(구 NotebookLM)이 있습니다.

- [Gemini](https://gemini.google.com/)
- [Antigravity](https://antigravity.google/)

할당량 얘기를 간단히 해보자면,

[Gemini 웹과 앱](https://support.google.com/gemini/answer/16275805?hl=zh-Hans)은 모델, 작업 난이도, 대화 길이에 따라 소모량이 달라져요. 주간 한도에 닿을 때까지 5시간마다 충전됩니다. 설정의 사용량 한도에서 확인할 수 있어요.

흔히 AGY라고 부르는 [Antigravity](https://antigravity.google/docs/plans)도 유료 Pro라면 5시간 한도와 주간 한도가 있어요. 구글 모델 외에 Claude 등도 쓸 수 있지만 Claude는 거의 덤이에요. 대략 5달러어치, Ultra 20x도 50달러어치 정도예요.

커뮤니티에서는 Pro 일주일 치가 5시간 한도를 꽉 채워 세 번쯤 쓰는 양, 금액으로는 약 120달러어치라는 추산도 봤어요.

터미널에서는 주로 Gemini Neon이 GPT Sol/Astra를 지휘하는 네온롱 조합을 써요. AGY CLI에 “이건 Codex CLI한테 구현해 달라고 해”라고만 하면 직접 실행하고 진행 상황도 지켜봐요. AGY의 기본 작업 지휘 방식 자체를 손봐서 Gemini가 계획을 짜고 GPT가 실행하게 할 수도 있고요.

6.3 시대 이전에는 이 조합이 꽤 쓸 만했고 할당량도 제법 아낄 수 있었는데, 6.3 님이 나오신 뒤로는 이런 번거로운 우회 방법을 쓸 필요가 없어졌네요(농담).

Neon에게 직접 수정하게 맡기는 건, 솔직히 프론트엔드 쪽은 영 별로더라고요. 게임 장면을 짜보게 시켜봤는데, GPT의 꼼꼼함에 비하면 확실히 자잘한 실수가 더 자주 나왔습니다.

그래서 저는 여전히 발산적인 작업, 즉 창의력과 미적 감각을 살리는 파트너로 쓰는 걸 더 좋아합니다.

### 이런 데도 Gemini가 숨어 있어요

아래에는 Pro 없이도 쓸 수 있는 기능이 있어요. 지역과 계정에 따라 달라요.

가령 게임 소개 페이지를 만들려고 해요. [구글 검색 AI 모드](https://support.google.com/websearch/answer/16011537?hl=zh-Hans)에 다른 사람들은 어떻게 만드는지 물어봅니다. 참고할 탭이 잔뜩 열려서 복사하기 귀찮아지면 비교할 탭만 골라 [Chrome의 Gemini](https://support.google.com/chrome/answer/16283624?hl=zh-Hans)에 보여 주면 돼요.

내 페이지가 어떻게 나올지 미리 보고 싶다면 Google Labs의 [Stitch](https://stitch.google.com/)를 가지고 놀아 보세요. Neon에게 처음부터 프런트엔드 코드를 맡기는 것보다 재미있겠는데요.

[Gmail, 문서, 스프레드시트, 프레젠테이션](https://support.google.com/drive/answer/13952129?hl=zh-Hans)에서도 바로 Gemini를 부를 수 있어요. 휴대폰의 [Gemini Live](https://support.google.com/gemini/answer/15274899?hl=zh-Hans)가 특히 편할 때는 이름조차 모르는 물건을 카메라로 가리키면 될 때예요.

댓글에 나온 Gemini Agent는 제 계정에는 아직 안 풀렸어요. 나중에 일을 시켜 보면 덧붙일게요.

서비스마다 한도가 따로 있다는 댓글도 있었어요. 각각의 한도는 찾았지만 어디서 뭘 쓰면 어느 쪽에서 차감되는지 한눈에 보여 주는 표는 못 찾았어요. 역시 구글은 벌여 놓은 게 많아서 여기저기 흩어져 있네요.

한 가지는 확실해요. [기존 Gemini CLI](https://github.com/google-gemini/gemini-cli/discussions/28017)는 2026년 6월 18일부터 개인 무료, Pro, Ultra 구독자의 요청을 받지 않아요. 이제 터미널에서 개인 구독을 쓰려면 Antigravity CLI를 이용하면 됩니다. 자기 API 키를 넣는 건 별개고요.

### Ultra로 외부 클라이언트 쓰기

Ultra 사용자는 Hermes, OpenClaw, OpenCode 같은 지원 클라이언트에서 Google 계정으로 로그인해 Gemini를 쓸 수 있어요. AGY 인증 정보로 리버스 프록시를 돌리는 것과는 달라요. 후자는 AGY 이용이 정지될 수 있습니다.

아, Pro에는 언제 외부 클라이언트 로그인을 열어 주려나요!

[Antigravity 공식 FAQ](https://antigravity.google/docs/faq/)

## Google Colab && Kaggle

다음은 구독을 해놓고도 아예 한 번도 안 써본 분이 많을 것 같은 혜택입니다.

- [Google Colab](https://colab.research.google.com/)
- [Kaggle](https://www.kaggle.com/)

둘 다 구글 산하의 클라우드 컴퓨팅 플랫폼으로, 웹에서 바로 Python 코드를 실행할 수 있고 구글이 제공하는 GPU와 TPU 연산 자원도 쓸 수 있습니다.

쉽게 말해 내 컴퓨터 그래픽카드가 좀 부족하거나, 내 PC를 계속 켜두고 무언가를 돌리기 싫을 때 작업을 이쪽으로 넘겨서 실행하면 됩니다.

### Google Colab

구글은 2026년 9월부터 Colab 유료 혜택을 Google AI 구독에 순차적으로 포함했어요. 매달 지급되는 양은 다음과 같습니다.

|구독|월간 컴퓨팅 단위|
|---|---|
|[Google AI Plus](https://support.google.com/googleone/answer/16882689?hl=en)|50 CU|
|[Google AI Pro](https://support.google.com/googleone/answer/14534406?hl=en)|200 CU|
|[Google AI Ultra](https://support.google.com/googleone/answer/16286513?hl=en)|요금제에 따라 1,000 또는 2,000 CU|

[71번 댓글](https://linux.do/t/topic/3396942/71)에서는 Ultra가 2,500 CU라고 하셨어요. 저도 검색이 잘못됐나 보다 하고 답한 뒤 표의 링크를 다시 눌렀는데, 구글 공식 설명은 여전히 1,000 또는 2,000이더라고요.

표는 일단 그대로 둘게요. Ultra 이용자 중 매달 새로 들어오는 양을 확인해 주실 분은 구체적인 요금제도 함께 알려 주세요. 지난달 미사용분이 잔액에 남아 있을 수도 있으니까요.

CU는 Compute Unit, 즉 컴퓨팅 단위를 뜻합니다. GPU마다 시간당 소모되는 CU가 다르기 때문에 여기서 말하는 200 CU가 곧 200시간을 의미하는 건 아닙니다.

정확한 시간당 소모 속도는 런타임에 연결한 뒤 확인할 수 있습니다.

예를 들어 어떤 런타임 환경이 시간당 2 CU를 소모한다면, 200 CU는 100시간의 실행 시간에 해당하는 셈이죠.

저는 매달 준다고 했는데 Gemini는 90일이라고 했다며 댓글로 물어보신 분이 있어요.

**매달 지급하고, 90일은 유효 기간이에요.** [Colab FAQ](https://research.google.com/colaboratory/faq.html)를 보면 혜택이 시작된 날짜를 기준으로 매달 들어와요. 만료 기한은 [요금제 페이지](https://colab.research.google.com/signup)에 따로 나옵니다. 지난달 받은 걸 이번 달 말까지 억지로 소진할 필요도, 다음 지급까지 석 달을 기다릴 필요도 없어요.

Pro인데도 0 CU라면 Colab 오른쪽 위 계정과 설정 → 구독부터 확인해 보세요. Google One 무료 체험은 제외되고, 가족 그룹은 관리자 계정으로 봐야 해요. Colab 유료 서비스가 지원되는 지역이어야 하고요. Gemini가 된다고 Colab 혜택까지 꼭 들어오는 건 아니더라고요.

이걸로 뭘 할 수 있느냐면, 활용법이 정말 많습니다.

- 로컬 PC에서는 버거운 오픈소스 모델 실행
- LoRA 학습
- Whisper를 이용한 음성 인식 및 자막 생성
- Qwen-TTS를 이용한 음성 합성
- RVC 음색 모델 학습
- MinerU를 이용한 복잡한 PDF 문서 파싱
- ComfyUI를 이용한 클라우드 이미지 생성
- 머신러닝 관련 실험

저도 요즘 TTS랑 RVC 쪽을 만지작거리고 있어서 이 연산 자원이 꽤 쏠쏠하게 쓰이고 있습니다.

예를 들어 Qwen-TTS로 원하는 음색을 합성한 뒤 RVC로 음색 모델을 학습시키고, 마지막으로 음성 변환을 거쳐 말투와 리듬을 더 세밀하게 제어하는 방식을 요즘 시도해 보고 있어요.

게다가 가끔씩만 GPU 연산이 필요한 사람 입장에서는 따로 서버를 빌리거나 그래픽카드를 업그레이드하는 것보다 구독에 포함된 연산 자원을 바로 쓰는 게 훨씬 편하죠.

### AI에게 Colab 조종 맡기기

물론 매번 직접 웹페이지 열고 코드 짜고 환경 세팅하고 결과물 다운로드하는 건 솔직히 좀 귀찮습니다.

[Colab CLI](https://github.com/googlecolab/google-colab-cli)도 있는데 로컬 에이전트한테 직접 머신을 받아 오라고 하면 되잖아요? 공식 CLI는 Linux와 macOS를 지원해요. 저는 Windows에서 WSL로 씁니다.

설치하고 `colab usage`로 남은 CU와 시간당 소모량을 확인하세요. 실제로 돌릴 게 생기면 머신을 요청합니다.

```bash
colab new -s demo --gpu T4
colab status -s demo
```

T4는 신청한 기종이라 여유가 있어야 배정돼요. 끝나면 결과부터 내려받고 `colab stop -s demo`로 머신을 반납하세요.

댓글로 [커뮤니티판 Colab MCP](https://github.com/amgallego8/Colab-MCP)를 추천받았어요. 노트북에서 AI와 셀 하나씩 고치려면 [공식판](https://github.com/googlecolab/colab-mcp)도 좋아요. 저는 로컬에서 스크립트를 짜서 저쪽에 보내 돌리고 파일을 가져오고 싶었거든요. 커뮤니티판은 위의 CLI를 바로 호출해서 딱 맞았어요.

애니메이션에서 제가 그린 선이 손 뒤로 가려지도록 펜을 쥔 손만 따로 따낼 생각이었어요. MCP도 연결하고 잔액도 봤는데, 다른 테이크로 바꾸니 그럴 필요가 없어졌어요.

그래서 이번에 AI가 Colab에 접속해 한 일은요, 남은 연산량 확인이 전부예요. GPU는 한 대도 안 켰습니다.

그 뒤 [댓글의 한 분](https://linux.do/t/topic/3396942/73)이 이미 A100을 확보해서 Qwen을 돌리고 계신 걸 봤어요.

물론 Colab은 어디까지나 VPS가 아니기 때문에 웹사이트 호스팅이나 프록시, 24시간 돌아가야 하는 서비스 용도로 쓰려 해서는 안 됩니다. 런타임 자체에 수명이 있으니 중요한 데이터는 제때 저장해 두세요.

### Kaggle

이쪽은 더 재미있습니다. Google AI Pro를 구독하지 않았더라도 Kaggle이 제공하는 무료 연산 자원을 쓸 수 있거든요.

예전에 Kaggle에서 자주 보이던 사양이에요. 지금 뭘 쓸 수 있는지는 본인 노트북의 Accelerator 목록을 보세요.

|하드웨어|사양|
|---|---|
|NVIDIA Tesla T4 × 2|카드당 16GB VRAM|
|NVIDIA Tesla P100|16GB VRAM|
|TPU v3-8|TPU 가속기|

GPU 무료 할당량은 보통 주당 30시간이고, TPU도 별도의 무료 할당량이 있으며 자원 상황에 따라 조정됩니다.

즉, 돈을 한 푼도 쓰지 않아도 한 달에 약 120시간 정도 GPU 연산 자원을 써볼 수 있다는 뜻이죠.

다만 듀얼 T4의 총 32GB VRAM이 단일 32GB VRAM 그래픽카드와 똑같은 건 아니어서, 프로그램 자체가 멀티 GPU 실행을 지원해야 합니다.

이 밖에도 Kaggle에는 흥미로운 연동 혜택이 하나 더 있습니다.

|구독|주당 추가 GPU 시간|
|---|---|
|Colab Pro|15시간|
|Colab Pro+|30시간|

Kaggle Notebook에서 File → Link to Colab을 통해 자신의 Colab 구독을 연동할 수 있으며, 추가로 제공되는 시간은 Colab의 CU를 소모하지 않습니다.

Kaggle에 로그인할 때 Google AI Pro 구독이 인식되면 주당 GPU 시간이 30시간에서 45시간으로 늘어난다는 댓글이 있었어요.

추가 15시간은 딱 맞아떨어져요. 하지만 [Kaggle 공지](https://www.kaggle.com/blog/level-up-your-compute-more-gpu-hours-on-kaggle-wit)는 별도 구독인 Colab Pro와 Pro+를 명시합니다. 저는 Google AI Pro만 구매해서 가족 관리자 계정으로 확인했는데, 제 경우에는 15시간이 늘지 않았어요. 아래가 제 할당량입니다.
![[Pasted image 20261219165753.png]]
돈을 쓰고 싶지 않은 분들은 먼저 Kaggle부터 실컷 써보고, 정말 부족할 때 Colab 유료 연산 자원을 고민해도 충분합니다.

## Google AI Studio && Google Cloud

- [Google AI Studio](https://aistudio.google.com/)
- [Google Cloud](https://console.cloud.google.com/)

Gemini 웹 버전의 Gemini가 사실 좀 멍청이라면, 진짜 똑똑한 Gemini는 여기, AI Studio에 있습니다. 솔직히 여기서 채팅하는 게 진짜 쾌적해요.

모델의 각종 파라미터를 조절하거나 System Prompt를 설정하고, 구조화된 출력을 테스트하거나 멀티모달 입력을 시도하고, 나만의 AI 앱을 만들 수도 있습니다.

그뿐만 아니라 Gemini API Key를 발급받아 내 프로그램에 Gemini를 연동할 수도 있는데, 무료 티어 Key는 할당량이 너무 적어서 유료 결제를 활성화해야 쓸 만한 할당량이 나옵니다.

[AI Studio Playground에서 Pro의 모델별 일일 한도가 높아지는 것](https://discuss.ai.google.dev/t/daily-usage-limits-for-models-in-ai-studio/185935)은 주로 무료 사용량 얘기예요. 채팅에 API 키를 연결하거나 직접 짠 프로그램에 키를 넣으면 그 키가 속한 프로젝트의 할당량과 과금 기준을 따라요.

### 홍콩에서는 쓸 수 있을까?

저는 이전에 [AI Studio와 Gemini API 지원 지역 목록](https://ai.google.dev/gemini-api/docs/available-regions)에 홍콩이 없다고 적었어요.

그런데 [59번 댓글](https://linux.do/t/topic/3396942/59)에서 홍콩 계정으로 AI Studio와 API를 모두 썼고 100홍콩달러도 선불 충전했다고 알려 주셨어요. 다만 비교적 일찍 만든 계정이라고 합니다.

생각해 보니 저도 홍콩 부계정으로 GCP 크레딧을 받은 적이 있더라고요.

홍콩 계정으로 GCP 크레딧을 받을 수 있다는 건 제가 직접 확인한 셈이네요.

다만 당시 제 홍콩 크레딧으로 Gemini 4는 실행하지 못하고 3.8 Flash만 쓸 수 있었어요. 지역 제한인 것 같아요.

구글이 홍콩에 AGY를 열기 전의 경험이라 지금은 달라졌을지도 모르겠습니다.

### 매달 주는 10달러로 모델을 돌릴 수 있을까?

됩니다. 저도 댓글에 “크레딧으로는 모델 못 돌려요”라고 썼다가 바로 답글이 달렸어요. 어떤 크레딧이냐에 따라 다르다고요!

- 2026년 3월 2일 이후 개설된 결제 계정은 Google Cloud의 [300달러 무료 체험 크레딧](https://ai.google.dev/gemini-api/docs/billing#cloud-credits)을 Gemini API와 AI Studio 요금에 쓸 수 없습니다.
- Google AI Pro로 **Google Developer Program에서 매달 받는 10달러**는 해당되는 Gemini API 사용료와 다른 Google Cloud 서비스에 쓸 수 있어요.

[개발자 혜택 페이지](https://me.developers.google.com/benefits)에서 Cloud Billing 결제 계정을 골라요. 처음 활성화한 날이 15일이면 다음 달도 15일에 확인하세요. 매달 1일 새벽부터 구글이 돈을 줬나 보러 갈 필요 없어요.

[혜택 안내](https://developers.google.com/profile/help/benefits)에 따르면 지급일부터 1년 동안 유효해요. `Always use this billing account`를 체크하면 다음 달부터 같은 결제 계정으로 자동 적용돼요. 아니면 매달 직접 받아야 해요. 이미 받은 건 다른 계정으로 옮길 수 없고요.

### 준다면서 왜 먼저 돈을 내라는 거지?

제 일본 계정에는 800엔과 5,000엔 두 가지가 떴어요. 댓글에는 5달러인 분도, 50달러인 분도 있었습니다.

**Prepay, 선불**

직접 충전하는 돈은 [Gemini API 선불 잔액](https://ai.google.dev/gemini-api/docs/billing#cloud-credits-prepay)이에요. 잔액이 0보다 크면 적격 사용량은 증정 크레딧부터 차감됩니다. 잔액이 0이면 10달러가 남아 있어도 쓸 수 없어요.

충전금은 보통 환불되지 않고 선불 계정을 닫으면 잔액도 사라집니다. 예외적으로 조건을 충족해 Prepay에서 Postpay로 전환하면 남은 선불금이 원래 결제 수단으로 환불돼요.

**Postpay, 후불**

일부 계정은 활성화할 때 확인용 금액을 먼저 내야 해요. 액수는 지역, 통화, 결제 수단, 위험 심사에 따라 달라집니다. 이 돈은 이후 청구액에 쓸 수 있고, 미사용분은 환불을 신청하거나 결제 계정을 닫을 때 돌려받을 수 있어요. 저도 10달러였던 시절에 환불받았습니다.

다만 활성화 직후 환불하지는 마세요. [구글 설명](https://docs.cloud.google.com/billing/docs/how-to/payment-methods)에 따르면 실제 납부액이 아직 확인 요건에 못 미칠 때 환불하면 계정이 다시 활성화 조건을 충족하지 못해 제한되거나 닫힐 수 있어요.

### 중국 본토 카드도 연결될까?

가능해요. 적어도 저는 블랙프라이데이 구매와 선불 충전에 중국은행 2233 Mastercard를 썼습니다. [다른 분](https://linux.do/t/topic/3396942/45)은 중국초상은행 Mastercard를 몇 번 시도한 끝에 쓰셨고요.

전에 Visa나 Mastercard면 된다고 답했는데 너무 단정적이었어요. 제 카드가 된다고 여러분 카드도 된다는 뜻은 아니니, 먼저 가진 카드를 시험해 보세요. 10달러 때문에 일부러 홍콩까지 갈 필요는 없어요(웃음).

원래 갈 계획이 있다면 [[first-hong-kong|홍콩 카드 발급 기록]]도 참고해 주세요.

### 그럼 AGY 수명도 연장할 수 있나?

네. 먼저 키가 어느 프로젝트 소속인지, 그 프로젝트가 앞에서 크레딧을 받은 결제 계정과 연결됐는지 확인하세요.

[AGY에서 본인의 Gemini API 키](https://antigravity.google/docs/plans)로 로컬 대화를 할 수 있어요. [Gemini API 요금](https://ai.google.dev/gemini-api/docs/pricing)으로 계산되니 크레딧을 다 쓰면 내 돈이 나갈 수 있어요. 10달러가 매달 AGY 체력 바를 하나 더 주는 건 아니에요.

처음엔 한마디만 보내 보고, 청구서에서 사용량과 차감액을 확인한 뒤 에이전트에게 일을 맡기세요. [예산 알림](https://docs.cloud.google.com/billing/docs/how-to/budgets)만 설정하면 10달러에서 알림만 오고 자동으로 멈추진 않아요.

댓글에 나온 것처럼 Google Cloud 자체에서도 [gcloud](https://cloud.google.com/sdk/docs/overview)나 API로 머신을 띄울 수 있어요. Colab 200 CU와 별도로 클라우드 프로젝트에 청구됩니다. [GPU 할당량](https://docs.cloud.google.com/compute/resource-usage)이 있어도 데이터 센터에 남는 카드가 있어야 하고요.

### VPS도 하나 준다고?

[56번 댓글](https://linux.do/t/topic/3396942/56)을 보고 생각났어요. 구글 저장소로 제 서버를 백업하는 법까지 써 놓고 구글의 작은 서버는 빼먹었네요.

Kaggle처럼 Pro 없이도 볼 수 있는 [Google Cloud 무료 등급](https://cloud.google.com/free/docs/free-cloud-features)이고, 사용 가능한 결제 계정이 필요합니다.

Compute Engine에서 일반 `e2-micro`를 고르고 리전은 오리건 `us-west1`, 아이오와 `us-central1`, 사우스캐롤라이나 `us-east1` 중 하나를 선택하세요. 세 리전의 무료 시간을 합하면 한 대를 한 달 내내 돌릴 수 있어요.

합산입니다. 세 곳에 한 대씩 켜면 안 돼요(웃음).

표준 영구 디스크도 매달 30GB·월이 제공돼요. 대략 30GB 표준 디스크 한 개를 한 달 쓰는 양이니 디스크 종류를 확인하세요. 북미에서 나가는 트래픽은 매달 1GB만 무료이며 중국과 호주로 가는 트래픽은 제외됩니다.

그런데 한 대만 켜고 아무것도 안 돌린 채 한 달 뒀는데 왜 3달러 넘게 청구될까요?

[공인 IPv4](https://cloud.google.com/vpc/network-pricing)를 붙였을 수 있어요. 일반 VM의 주소는 시간당 0.005달러이고 계정당 매월 한 시간만 무료입니다. 30일이면 IP만 약 3.60달러예요.

작은 프로젝트를 올릴 곳으로는 괜찮지만 모델을 돌리고 싶다면 위의 Colab을 보세요. 이 서버에는 GPU가 없습니다.

## Google Flow && Flow Music

- [Google Flow](https://labs.google/fx/tools/flow)
- [Google Flow Music](https://www.flowmusic.app/)

### 그림을 먼저 제대로 뽑고, 움직일 때 돈 쓰기

제가 쓰는 방법은 AGY에게 화면에 무엇이 있고 인물이 뭘 하는지 구체적으로 쓰게 한 다음, 그 프롬프트를 Gemini 웹이나 Flow에 가져가 그림을 뽑는 거예요.

한 분은 Flow 이미지 생성이 무료라고 하고, 다른 분은 써 보니 분명 일일 한도가 있다고 하더라고요.

찾아보니 둘 다 맞았어요.

[현재 Flow는 이미지 생성과 확대에 0포인트](https://support.google.com/flow/answer/16729550?hl=en)가 들지만 모델별 한도가 있어요. Pro에서 Nano Banana 3는 하루에 기본 1K 최대 150장, 기본 2K 최대 75장입니다. 해당 모델이나 공유 한도에서 처음 생성한 시점부터 24시간이라 자정까지 기다릴 필요가 없어요.

영상은 별도의 [Flow 크레딧](https://support.google.com/flow/answer/16526234?hl=en)을 씁니다. 매일 50포인트에 Pro는 매달 1,000포인트 추가. 이번에 Veo 3.1 Lite로 720p 8초짜리 애니메이션 한 편에 10포인트를 썼어요.

이 가격에 매일 다 쓴다고 치면 30일에 250편, 합쳐서 33분 20초예요!

이번에 다음 블로그 애니메이션을 만들면서 6.3 Astra에게 프롬프트 작성을 도와달라고 했어요.

본편을 만드는 이번 작업에서 잔액은 1,040에서 850으로 줄었습니다. 영상 하나는 다운로드하지 못했고, 받은 18개 중에서도 최종적으로 쓰지 않은 게 여럿이었어요.

그래서 33분 20초는 참고만 하세요. 실제 편집할 때는 그 몇 초에서도 쓸 부분을 골라야 하니까요(슬픔).

### AI가 영상을 한꺼번에 만들어 줄 수 있을까?

Colab MCP를 추천해 주신 분이 [gflow-cli](https://github.com/ffroliva/gflow-cli)도 알려 주셨어요. CLI와 MCP를 제공해서 같은 프로젝트의 컷들을 줄 세워 하나씩 제출하고 결과물을 내려받을 수 있어요.

구글이 직접 만든 Colab CLI와 달리 커뮤니티 프로젝트예요. 잔액 조회는 됐지만 영상 제출 때 비정상 활동 경고가 떠서 중단했어요. 그 뒤 캐릭터 애니메이션은 Flow 웹에서 만들었습니다.

음악은 Flow Music 지원 버전을 설치하니 [명령줄에서 배경 음악 생성](https://ffroliva.github.io/gflow-cli/docs/USAGE/#gflow-audio-generate)이 됐어요. 이렇게 만든 곡은 링크만 있으면 들을 수 있습니다.

### Flow Music

Google AI Pro에는 [Flow Music Plus](https://www.flowmusic.app/pricing)가 포함돼요. 매달 음악용 10,000포인트가 들어오고, 영상 포인트와는 별개입니다.

첫 테스트 영상엔 밤늦게 컴퓨터 앞에서 작업할 때 한 곡, 게임 퍼즐 풀 때 한 곡, 딱 감이 왔을 때 또 한 곡. 두 버전씩 여섯 곡에 30포인트가 들었어요.

따로 들으면 괜찮았는데 영상에 넣어 보니 몇십 초 동안 음악 바뀌는 것만 귀에 들어오더라고요.

프롬프트에 분명히 `no vocals, no lyrics`라고 썼는데 한 곡은 노래까지 불렀어요. 아니, 제 내레이션도 아직 녹음 안 했는데요!

## Gemini Notebook(NotebookLM)

- [Gemini Notebook](https://notebook.google/)

이건 학생분들이라면 앞에 나온 많은 기능들보다 훨씬 오래 쓰게 될지도 모릅니다(농담).

간단히 말해 강의 자료, PDF, 웹페이지 같은 자료를 죄다 집어넣고, 그 자료들을 바탕으로 질의응답을 하거나 마인드맵, 오디오 오버뷰 등을 생성할 수 있는 도구입니다.

Pro에서는 생성할 수 있는 노트북 개수와 노트북당 넣을 수 있는 자료 수도 더 많습니다.

앞서 10달러를 받느라 고생하신 분이 [다시 댓글](https://linux.do/t/topic/3396942/50)을 남겼어요. Gemini가 최근 영어를 공부하는 걸 알고 이 도구를 추천해 줬고, 학습 자료로 영어 오디오 개요를 만들어 보니 꽤 괜찮았다고 합니다.

저도 아직 별로 써보진 않았는데, 마침 곧 기말고사 기간이라 제 수업 자료를 넣어서 한번 써볼까 합니다. 실제 후기는 나중에 추가해 볼게요.

## Google One && 5TB 클라우드 스토리지

- [Google One](https://one.google.com/)
- [Google Drive](https://drive.google.com/)

마지막으로 잊지 마세요. Google AI Pro 자체가 Google One 구독이기도 합니다.

5TB 요금제라면 Google Drive, Google 포토, Gmail에서 나눠 써요. 현재 [Google AI Pro 혜택 페이지](https://support.google.com/googleone/answer/14534406?hl=en)에는 5TB와 10TB 두 가지가 있으니 가입한 요금제를 확인하세요.

사실 단순히 사진이나 파일만 저장하는 것보다, 개인 서버를 운영하거나 여러 개발 프로젝트를 돌리는 사람에게는 이 5TB 공간을 꽤 재미있게 활용할 방법이 있습니다.

### 개인 서버 백업

예를 들어 Restic과 Rclone을 활용해 본인 VPS의 데이터를 자동 백업하는 방식입니다.

- [Restic](https://restic.net/)
- [Rclone](https://rclone.org/)

Restic은 암호화, 증분 백업, 데이터 중복 제거를 해주고, Rclone은 Google Drive 연결에 쓸 수 있습니다.

이렇게 하면 서버의 데이터베이스, 설정 파일, 프로젝트 데이터 같은 걸 주기적으로 Google Drive에 백업해 둘 수 있겠죠.

물론 중요한 데이터는 로컬이나 다른 곳에도 사본을 하나 더 두는 걸 권장합니다. 어느 날 갑자기 구글 계정에 무슨 문제가 생겨서 내 데이터까지 같이 날아가면 정말 난감하니까요.

게다가 구독이 만료된 뒤 갱신하지 않으면 초과된 저장 공간을 계속 무료로 유지해 주지도 않습니다.

### Colab + Google Drive

이 둘을 조합해서 쓰는 것도 가능합니다.

예를 들어 영상이나 오디오, 혹은 꽤 큰 데이터셋을 일괄 처리해야 할 때 소스를 Google Drive에 올려두고 Colab에서 불러와 처리한 뒤, 결과물을 다시 드라이브에 저장하는 식이죠.

그러면 새 Colab 머신을 띄울 때마다 내 컴퓨터에서 소스를 다시 업로드할 필요가 없어집니다.

음성 합성에 필요한 모델 파일이나 학습 데이터, 학습이 끝난 음색 모델 같은 것도 여기에 넣어두기 좋습니다.

심지어 프로젝트 파일을 넣어두고 AI Studio에서 관련 자료를 불러와 풀스펙 Gemini의 도움을 받으며 개발하는 것도 시도해 볼 수 있겠네요. 물론 이건 저도 아직 안 해봤습니다(웃음).

### 기타 혜택

Google Home Premium과 Google Health Premium은 지역과 기기에 따라 달라요. 앞서 언급한 미국 [Google Voice 무료 번호](https://support.google.com/voice/answer/9249103?hl=en)는 별도 무료 버전이 있어서 그걸 위해 Pro를 구독할 필요는 없어요.

[Google AI 구독 혜택 비교](https://gemini.google/subscriptions/)

## 가족 그룹

같은 국가나 지역에 사는 자격을 갖춘 가족을 다섯 명까지 추가할 수 있어요. 여섯 명이 쓸 수 있는 것과 여섯 명분을 받는 건 꽤 달라요.

- Google One 저장 공간은 함께 쓰지만 파일이 가족에게 자동으로 공개되지는 않아요.
- [가족 공유 안내](https://support.google.com/googleone/answer/9004015?hl=en)에 Flow와 Antigravity가 콕 집어 나와요. 일부 한도는 가족 전체가 공유하니 위의 1,000포인트에 6을 곱하면 안 돼요.
- [Colab 연산 단위](https://support.google.com/googleone/answer/14534406?hl=en)는 가족 관리자에게 지급돼요. Google Developer Program 유료 혜택도 공유되지 않으니 나머지 다섯 명이 각자 10달러씩 받을 수는 없어요.

<a id="我买的这些东西到底用得上几个"></a>

# 내가 산 혜택 중 실제로 쓸 만한 건 몇 개일까?

이제야 [41번 댓글의 그분](https://linux.do/t/topic/3396942/41)이 쓰신 방법을 소개할 수 있겠네요.

제 글을 그대로 Antigravity에 넣고 자신의 작업 공간과 예전 대화를 바탕으로 각 혜택이 현재 프로젝트에 어떻게 도움이 될지 Gemini에게 물어보셨대요.

그 후 앞의 10달러 크레딧을 활성화하고, Notebook의 오디오 개요를 영어 공부에 활용할 수 있다는 것도 발견하셨고요.

재미있는 건 여러분이 지금 제게 Google AI Pro로 뭘 하면 좋냐고 물으면

저는 GPU로 음성 모델을 학습하는 법을 추천하고 있을지도 모르는데, Gemini는 이미 여러분이 영어를 공부 중인 걸 안다는 거예요.

그래서 이 아이디어로 프롬프트를 써 봤어요. 평소 가장 많이 대화하는 AI에게 주세요. 구글 제품이라고 꼭 Gemini가 추천해야 하는 건 아니니까요(웃음).

<details>
<summary><strong>클릭해서 Google AI Pro 활용법 살펴보기</strong></summary>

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

# 마무리

사실 이 글을 쓰면서 저 스스로도 결제만 해놓고 한 번도 안 써본 혜택이 꽤 많다는 걸 깨달았습니다(농담).

그렇다고 할당량을 다 채우겠다고 일부러 할 일을 만들어낼 필요는 없겠죠.

어차피 이런 도구들이 존재하는 이유는 우리의 학습, 개발, 창작 비용을 줄여주기 위해서지, 매일 할당량 비우기 숙제를 하나 더 떠안기 위해서가 아니니까요.

내 손에 어떤 자원이 있는지 알아두고, 진짜 필요할 때 떠올려서 꺼내 쓸 수 있다면 그걸로 충분하다고 생각합니다.
