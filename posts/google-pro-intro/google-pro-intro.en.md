---
title: "You Bought Google AI Pro, Not Just Gemini Pro"
published: 2026-12-15
created: 2026-12-15
updated: 2026-12-15
lastEdited: 2026-12-15
updateCount: 1
description: "I bought Google AI Pro on Black Friday. Beyond Gemini and the Neon-Dragon combo, there are 200 Colab compute units a month, developer credits and Flow. I tried animating and scoring my next video on readers’ advice, and figured out how to use that $10."
image: ""
tags:
  - Google
  - Gemini
category: "Tutorials"
draft: false
alias: ""
lang: en
translationKey: posts/google-pro-intro/google-pro-intro
---
# How This Started

I hopped on a half-price annual deal for Google AI Pro on Black Friday, so I finally have some long-term peace of mind.

That said, I noticed a lot of people around me who bought Google AI Pro only ever use Gemini on the web/app for chatting, plus AGY for writing scripts. That gave me the idea to write up what Google AI Pro's actual perks are, so nobody lets them go to waste.

After all, this is *Google* we're talking about—the biggest tech giant that hasn't fallen behind from the mobile internet era all the way into the AI era. And what you bought is Google AI Pro, not Gemini Pro (jk).

Of course, at the end of the day it still comes down to whether you actually need these things. The whole point is for the perks to serve you, not for you to be held hostage by your quotas (haha).

I wrote the first version on December 15. After [my first video](https://www.bilibili.com/video/BV11pmoz6E2A) went up, someone in the comments said that with all the stuff Google bundles in, you'd never use up your quotas. You might not even *find* them all.

I was about to say I'd done a pretty thorough job. I'd even covered Flow Music!

Then I went back and looked. Right. Two lines.

I needed animation and music for the next video anyway, so I tried a few of your suggestions. I've folded what I found, along with a few questions that kept coming up, into this post.

# Overview of Perks

## Gemini Web && Antigravity

Everyone already knows about these two (haha). On the web you can generate images (Nano Banana 3), generate videos, run Deep Research, and so on. On top of that, there's Flow dedicated to video generation, and Gemini Notebook (formerly NotebookLM) for organizing reference materials.

- [Gemini](https://gemini.google.com/)
- [Antigravity](https://antigravity.google/)

Let's briefly talk about quotas.

On [Gemini's website and in the app](https://support.google.com/gemini/answer/16275805?hl=zh-Hans), usage depends on the model, the complexity of the task and how long the conversation gets. Your allowance refreshes every five hours until you hit the weekly limit. Check Settings → Usage limits for details.

The paid Pro plan for [Antigravity](https://antigravity.google/docs/plans), or AGY, also has five-hour and weekly limits. You get Claude and a few other models alongside Google's own, but the Claude allowance is tiny. I'd put it at about $5 worth. Even Ultra 20x gets you only about $50.

I've seen people in the community estimate that a week's worth of Pro is roughly three full five-hour allowances, or about $120.

In the terminal, I usually go with the Neon-Dragon combo: Gemini Neon directing GPT Sol/Astra. I just tell AGY CLI, “Have Codex CLI implement this,” and it starts Codex and keeps an eye on it. Or I can have it tweak AGY's own orchestration mode so Gemini plans and GPT does the work.

Before the 6.3 era, this combo worked really well and also saved quite a bit of quota. Once Lord 6.3 came out, though, you didn't need all these roundabout tricks anymore (jk).

As for letting Neon make edits itself, its frontend code actually isn't very good. I've tried having it build game scenes, and compared to GPT's rigor, it really is more prone to little bugs.

So I still prefer using it for more divergent tasks—more as a creative and aesthetic partner.

### Where Else Is Gemini Hiding?

You can use some of these without Pro, too. What you actually get depends on your region and account.

Say I'm putting together a landing page for a game. I can ask [AI Mode in Google Search](https://support.google.com/websearch/answer/16011537?hl=zh-Hans) how other people do it. Once I've got a ridiculous number of tabs open, I can pick a few for [Gemini in Chrome](https://support.google.com/chrome/answer/16283624?hl=zh-Hans) to compare instead of copying them over one by one.

To see what my own page might look like, I can play with [Stitch](https://stitch.google.com/) from Google Labs. That sounds a lot more fun than asking Neon to go straight to writing the frontend.

You can also bring up Gemini right inside [Gmail, Docs, Sheets and Slides](https://support.google.com/drive/answer/13952129?hl=zh-Hans). My favorite thing about [Gemini Live](https://support.google.com/gemini/answer/15274899?hl=zh-Hans) on a phone is that when you don't even know what something's called, you can just turn on the camera and point.

Someone also mentioned Gemini Agent. It hasn't rolled out to me yet. I'll come back to it when I can put it to work.

One commenter reckoned each of these has its own quota. I found usage limits for individual products, but no table showing exactly what draws from what. Google really does have enough stuff to scatter it all over the place.

One thing I could pin down: the [old Gemini CLI](https://github.com/google-gemini/gemini-cli/discussions/28017) stopped serving individual free, Pro and Ultra accounts on June 18, 2026. To use a personal subscription in the terminal now, use Antigravity CLI. Bringing your own API key is a different story.

### Third-Party Apps on Ultra

Ultra subscribers can sign in with Google to use Gemini in supported clients like Hermes, OpenClaw and OpenCode. That's different from putting AGY credentials into a reverse proxy, which can get your AGY access suspended.

Come on, Google. When do we get third-party sign-in on Pro?

[Antigravity Official FAQ](https://antigravity.google/docs/faq/)

## Google Colab && Kaggle

Next up are things I feel a lot of subscribers have never touched at all.

- [Google Colab](https://colab.research.google.com/)
- [Kaggle](https://www.kaggle.com/)

Both are cloud computing platforms under Google where you can run Python code directly in the browser and tap into Google's GPU and TPU compute.

Put simply, if your own computer's graphics card isn't up to snuff, or you don't want your PC grinding away on something nonstop, you can offload the job here instead.

### Google Colab

In September 2026, Google started rolling out paid Colab benefits to Google AI subscribers. Here's the monthly allowance for each tier:

|Subscription|Monthly Compute Units|
|---|---|
|[Google AI Plus](https://support.google.com/googleone/answer/16882689?hl=en)|50 CU|
|[Google AI Pro](https://support.google.com/googleone/answer/14534406?hl=en)|200 CU|
|[Google AI Ultra](https://support.google.com/googleone/answer/16286513?hl=en)|1,000 or 2,000 CU, depending on the plan|

CU stands for Compute Unit. Different GPUs burn through CUs at different rates per hour, so 200 CU does not mean 200 hours.

You can check the exact hourly burn rate once you connect to a runtime.

For example, if a runtime consumes 2 CU per hour, then 200 CU works out to 100 hours of runtime.

Someone asked why I said you get more units every month when Gemini told them it was 90 days.

**You get a new batch every month. The 90 days are how long the units last.** [Colab's FAQ](https://research.google.com/colaboratory/faq.html) ties the monthly grant to when your benefit started. The [pricing page](https://colab.research.google.com/signup) lists the expiration period separately. No need to burn through last month's units before the end of this month, or wait three months for the next batch.

A few Pro subscribers saw 0 CU. Check which account you're signed into in the top right of Colab, then look under Settings → Subscription. Google One free trials don't include these units. In a family group, check the manager's account. Paid Colab also has to be available in your region. Being able to use Gemini doesn't settle that one.

As for what you can do with it, there are tons of fun uses:

- Run open-source models that your local PC can't handle
- Train LoRAs
- Run Whisper for speech recognition and subtitle generation
- Use Qwen-TTS for speech synthesis
- Train RVC voice models
- Use MinerU to parse complex PDF documents
- Run ComfyUI for cloud image generation
- Run machine learning experiments

I've been tinkering with TTS and RVC stuff lately myself, so this compute has actually been pretty handy for me.

For instance, synthesizing a target voice with Qwen-TTS, then training a voice model with RVC, and finally using voice conversion to get much more controllable tone and pacing—that's a workflow I've been experimenting with recently.

And for people who only need GPU compute occasionally, using the compute bundled into your subscription is obviously way more convenient than renting a dedicated server or upgrading your graphics card.

### Letting AI Control Colab for You

Of course, opening the web page, writing code, setting up the environment, and downloading results by hand every single time is still pretty tedious.

So I thought, if there's already a [Colab CLI](https://github.com/googlecolab/google-colab-cli), why not have my local agent spin up the machine? The official CLI supports Linux and macOS. I use WSL on Windows.

Once it's installed, run `colab usage` to check your balance and hourly burn rate. When you actually have something to run, request a machine:

```bash
colab new -s demo --gpu T4
colab status -s demo
```

You're requesting a T4 here. Whether you get one depends on availability. Download your results first, then run `colab stop -s demo` to release the machine.

A reader recommended the [community Colab MCP server](https://github.com/amgallego8/Colab-MCP). If you want to work through a notebook cell by cell with AI, try the [official one](https://github.com/googlecolab/colab-mcp). I wanted to write a script locally, send it off to run and bring the files back. The community server uses that same CLI, which suited me perfectly.

For the animation, I'd planned to mask out the hand holding a pen so the line I added would pass behind it. I had MCP connected and the balance checked. Then I swapped in a different take and didn't need the mask anymore.

So here's what I got my AI to do on Colab this time: look at how much compute I had left. We didn't fire up a single GPU.

Of course, Colab is still not a VPS—don't expect to use it for long-term website hosting, proxies, or anything that needs to stay online 24/7. Runtimes have their own lifecycles, so remember to save important data promptly.

### Kaggle

This one is even more interesting, because even if you didn't buy Google AI Pro, you can still use Kaggle's free compute.

These are some options I've seen on Kaggle. Check the Accelerator list in your own notebook to see what's available.

|Hardware|Specs|
|---|---|
|NVIDIA Tesla T4 × 2|16GB VRAM per card|
|NVIDIA Tesla P100|16GB VRAM|
|TPU v3-8|TPU accelerator|

The free GPU quota is usually 30 hours per week, and TPUs have a separate free quota as well, though exact amounts can shift depending on resource availability.

That means even without spending a dime, you can potentially get around 120 hours of GPU compute a month.

Keep in mind, though, that 32GB of combined VRAM across dual T4s is not the same as a single 32GB GPU—your code needs to actually support multi-GPU execution.

On top of that, Kaggle also has a pretty neat crossover perk:

|Subscription|Extra Weekly GPU Hours|
|---|---|
|Colab Pro|15 hours|
|Colab Pro+|30 hours|

You can link your Colab subscription inside a Kaggle Notebook via File → Link to Colab, and the bonus hours don't consume your Colab CUs either.

Someone in the comments said Kaggle might bump the weekly GPU allowance from 30 to 45 hours once it recognizes your Google AI Pro membership.

The extra 15 hours match up, but [Kaggle's announcement](https://www.kaggle.com/blog/level-up-your-compute-more-gpu-hours-on-kaggle-wit) specifically names standalone Colab Pro and Pro+ subscriptions. I tried it with Google AI Pro alone and got no increase. Here's the quota I saw when I signed in with my plan manager account:
![[Pasted image 20261219165753.png]]
If you don't want to spend money, you can totally start by tinkering with Kaggle, and only look into Colab's paid compute if you actually run out.

## Google AI Studio && Google Cloud

- [Google AI Studio](https://aistudio.google.com/)
- [Google Cloud](https://console.cloud.google.com/)

If Gemini on the web feels kind of brain-dead, the actually smart Gemini lives right here—in AI Studio. Honestly, chatting here feels *so* much better.

You can also tweak model parameters, set a System Prompt, test structured outputs, try multimodal inputs, and build your own AI apps here.

Beyond that, you can grab a Gemini API Key to hook Gemini into your own programs. The free-tier key quota is pitifully small, though—things get better once you enable paid billing.

The [higher daily model limits for Pro in AI Studio's Playground](https://discuss.ai.google.dev/t/daily-usage-limits-for-models-in-ai-studio/185935) are mainly for free usage. If you link an API key to your chat or put one in a program you wrote, the quota and billing come from the project that owns the key.

Someone asked about Hong Kong. It's still missing from the [AI Studio and Gemini API availability list](https://ai.google.dev/gemini-api/docs/available-regions), even though AGY has opened up there. If the API is what you're after, check the list before paying for a subscription.

### Can I Actually Use That $10 a Month to Run Models?

Yes. I even replied to someone saying the credits couldn't be used for models, and got an immediate reminder: which credits?

- The [$300 Google Cloud free trial](https://ai.google.dev/gemini-api/docs/billing#cloud-credits) for new users no longer covers Gemini API or AI Studio charges.
- The **$10 a month from the Google Developer Program** with Google AI Pro can cover eligible Gemini API usage and other qualifying Google Cloud services.

Go to [your developer benefits](https://me.developers.google.com/benefits) and pick a Cloud Billing account. If you first activated the benefit on the 15th, check again on the 15th next month. No need to get up early on the 1st to see why Google hasn't paid up.

According to the [benefits FAQ](https://developers.google.com/profile/help/benefits), each grant lasts a year. Check `Always use this billing account` to have future credits applied automatically. Otherwise, claim them manually each month. Once applied, they can't be moved to another account.

### If It's a Freebie, Why Am I Paying Up Front?

My Japanese account gave me two options: ¥800 or ¥5,000. Some people in the comments saw $5, others $50. Before putting money in based on someone else's experience, check what your screen is actually asking for.

**Prepay.** For paid Gemini API calls, you have to add funds first. With a positive prepaid balance, eligible usage draws on your promotional credits first. At zero, even that $10 sitting there won't help. Prepayments are generally nonrefundable, though if you qualify for and switch to Postpay, the remaining prepaid balance is refunded. [Gemini API billing](https://ai.google.dev/gemini-api/docs/billing#cloud-credits-prepay)

**Postpay.** Some accounts still require an upfront payment for verification. The amount varies by country and currency. [Cloud Billing says](https://docs.cloud.google.com/billing/docs/how-to/payment-methods) any unused part of that verification payment is refundable when you close the billing account. A hold on your card doesn't mean the money will automatically come back in a few days. I got a refund once back when it was $10.

As for cards, Visa and Mastercard are relatively easy to apply for at China Merchants Bank these days, and Bank of China has had a free application offer for its 2233 card. A crypto card may be quicker, but those can be unreliable and typically require identity verification with your ID and passport. If you can visit Hong Kong, here's [[first-hong-kong|my account of getting cards there]].

### Can I Still Use It to Keep AGY Going?

Yes, but check which project owns your key and whether it's linked to the billing account that got the credits.

[AGY lets you use your own Gemini API key](https://antigravity.google/docs/plans) for local conversations. Those are billed at [Gemini API rates](https://ai.google.dev/gemini-api/docs/pricing), so once the credit runs out, you could be spending your own money. That $10 isn't another bar of AGY health every month.

I'd send one short message first and wait until I could see both usage and credits on the bill before letting an agent loose. A [budget alert](https://docs.cloud.google.com/billing/docs/how-to/budgets) on its own will tell you when you've spent $10. It won't stop you.

As someone pointed out, you can also use [gcloud](https://cloud.google.com/sdk/docs/overview) or an API to spin up machines on Google Cloud. That goes on your cloud project's bill, separate from those 200 Colab units. Even with a [GPU quota](https://docs.cloud.google.com/compute/resource-usage), the data center needs to have a card available.

## Google Flow && Flow Music

- [Google Flow](https://labs.google/fx/tools/flow)
- [Google Flow Music](https://www.flowmusic.app/)

### Get the Still Right Before You Pay to Make It Move

One idea from the comments that I really liked: ask AGY to spell out what's in the frame and what the character is doing, then take that prompt to Gemini on the web or to Flow to generate the image.

One reply said images in Flow were free. Another said they'd definitely hit a daily limit.

I looked it up. They're both right.

[Generating and upscaling images in Flow currently costs zero credits](https://support.google.com/flow/answer/16729550?hl=en), but each model has limits. On Pro, Nano Banana 3 allows up to 150 native 1K images or 75 native 2K images per day. The 24-hour clock starts with your first generation on that model or shared pool. Don't wait up for midnight.

Video uses [Flow credits](https://support.google.com/flow/answer/16526234?hl=en). You get 50 a day, plus another 1,000 a month with Pro. I paid 10 credits for an eight-second 720p animation with Veo 3.1 Lite.

At that rate, using every credit over a 30-day month would get you 250 clips. That's 33 minutes and 20 seconds!

I'm making the next animated blog episode now, with 6.3 Astra helping me write the prompts.

In this round for the full video, my balance went from 1,040 to 850. One clip never made it back to my computer, and I ended up scrapping a bunch of the 18 I did get. So much for how easy it is to make a good video with AI.

### Can I Have AI Generate a Batch of Clips?

The same person who recommended Colab MCP also pointed me to [gflow-cli](https://github.com/ffroliva/gflow-cli). It has a CLI and an MCP server. You can queue shots for one project, submit them one at a time and download the results.

Unlike Google's own Colab CLI, this is a community project. Checking my balance worked, but I stopped when I got an unusual activity warning while submitting a video. I went back to the Flow website to generate the character animation.

Music worked, though. Once I had a version with Flow Music support, I could [generate a score from the command line](https://ffroliva.github.io/gflow-cli/docs/USAGE/#gflow-audio-generate). Anyone with the link can listen to tracks generated this way, so don't upload anything you'd rather keep private.

### Flow Music Finally Gets More Than Two Lines

Google AI Pro includes [Flow Music Plus](https://www.flowmusic.app/pricing), with 10,000 music credits a month. Those are separate from the video credits.

[Lyria 4](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/lyria-4/), which came up in the comments, is rolling out too. Getting Plus credits and being able to pick Lyria 4 are two different things. Check your model menu first.

For my first attempt at scoring the test clip, I wanted one cue for working late at the computer, one for solving a puzzle in the game and another for the moment it all clicks. Two versions each. Six tracks, 30 credits.

They sounded fine on their own. When I put them back under the animation, all I could hear was how often I was changing the music. The whole thing was barely half a minute long.

And even though the prompt literally said `no vocals, no lyrics`, one of the tracks started singing at me. Hey, I haven't even recorded my own lines yet!

When I went back for longer pieces, I kept the three notes from the original prompt: D, E, A. Piano for the late-night writing, a music box in the game and a little more room for dialogue.

The current cut runs a little over eight minutes and uses three tracks in all. Right before the penny drops, the music stops for a moment. And when we come back to that desk at the very end, the opening theme comes back with us.

## Gemini Notebook (NotebookLM)

- [Gemini Notebook](https://notebook.google/)

For students, this might actually stay useful longer than a lot of the stuff above (jk).

In short, you can dump all your lecture slides, PDFs, web pages, and other study materials into it, and then ask questions grounded in those sources, generate mind maps, create audio overviews, and so on.

Pro also raises the limits on how many notebooks you can create and how many sources you can import into each notebook.

I haven't used it much myself yet either, though finals review is coming up soon—maybe I'll throw my course materials in and give it a shot, and add my real-world impressions later.

## Google One && 5TB Cloud Storage

- [Google One](https://one.google.com/)
- [Google Drive](https://drive.google.com/)

Lastly, don't forget that Google AI Pro is itself a Google One subscription.

On the 5 TB plan, the space covers Google Drive, Google Photos and Gmail. The [Google AI Pro benefits page](https://support.google.com/googleone/answer/14534406?hl=en) now lists both 5 TB and 10 TB, so check which plan you bought.

Compared to just storing photos and random files, 5TB actually opens up some pretty fun use cases if you run your own servers or juggle lots of dev projects.

### Backing Up Your Personal Server

For example, you can use Restic and Rclone to set up automated backups for your VPS.

- [Restic](https://restic.net/)
- [Rclone](https://rclone.org/)

Restic handles encryption, incremental backups, and deduplication, while Rclone connects to Google Drive.

That way, you can periodically back up your server's databases, config files, project data, and so on straight into Google Drive.

Of course, you should still keep a copy of anything critical locally or somewhere else—if something ever happens to your Google account, losing all your data along with it wouldn't be fun.

And if you don't renew when your subscription expires, they won't keep storing the excess data for free forever either.

### Colab + Google Drive

You can also pair these two together.

For instance, if you need to batch-process videos, audio files, or large datasets, you can just put the source files in Google Drive, read and process them in Colab, and save the outputs right back to Drive.

That saves you from re-uploading everything from your PC every single time you spin up a new Colab instance.

Things like speech synthesis model weights, training data, and trained voice models are also great candidates to keep there.

You could even drop project files in there and try importing them into AI Studio so full-strength Gemini can help you code—though I haven't actually tried that yet (haha).

### Other Perks

Someone spoke highly of YouTube Premium Lite, so I checked again. [Certain paid Pro plans](https://support.google.com/googleone/answer/14534406?hl=en) automatically include an individual Lite membership. You get fewer ads on most regular videos, but you may still see them on music, Shorts, and while searching or browsing. YouTube Music Premium isn't included.

Google Home Premium and Google Health Premium depend on your region and devices. As for that [free US Google Voice number](https://support.google.com/voice/answer/9249103?hl=en) I mentioned before, Voice has a free version of its own. You don't need Pro for that.

[Google AI Subscription Perks Comparison](https://gemini.google/subscriptions/)

## Family Group

You can add up to five eligible family members living in the same country or region. There's a big difference between “six people can use it” and “everyone gets their own allowance.”

- You share Google One storage, but your family doesn't automatically get to see your files.
- The [family sharing guide](https://support.google.com/googleone/answer/9004015?hl=en) specifically mentions Flow and Antigravity. Some limits apply to the whole family, so don't multiply those 1,000 credits by six.
- The family manager gets the [Colab compute allowance](https://support.google.com/googleone/answer/14534406?hl=en). The paid Google Developer Program benefit isn't shared either. The other five people don't each get $10.

# Wrapping Up

Honestly, while writing this article, I realized there are quite a few perks I paid for and still haven't touched either (jk).

Still, there's no need to invent busywork for yourself just to burn through every single quota.

At the end of the day, these tools exist to lower the cost of learning, building, and creating—not to add a daily chore of emptying out usage bars.

Knowing what resources you have on hand, and remembering to pull them out when you actually need them—I think that's already more than enough.
