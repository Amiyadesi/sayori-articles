---
title: "You Bought Google AI Pro, Not Just Gemini Pro"
published: 2026-12-15
created: 2026-12-15
updated: 2026-12-15
lastEdited: 2026-12-15
updateCount: 0
description: "Scored a Black Friday deal—from the Neon-Dragon combo, free GPUs, and $10/month in API credits to having AI spin up its own cloud servers, let's see how many unused perks are still sitting inside that Black Friday Google AI Pro subscription"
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

The following is a snapshot of perks as of December 15, 2026. Plans, quotas, and pricing may vary by region, account, and subscription tier, and are subject to change—please refer to what's shown in your account and official documentation. Parts marked as personal experience, community estimates, or unverified do not represent official guarantees.
# Overview of Perks

## Gemini Web && Antigravity

Everyone already knows about these two (haha). On the web you can generate images (Nano Banana 3), generate videos, run Deep Research, and so on. On top of that, there's Flow dedicated to video generation, and Gemini Notebook (formerly NotebookLM) for organizing reference materials.

- [Gemini](https://gemini.google.com/)
- [Antigravity](https://antigravity.google/)

Let's briefly talk about quotas.

Right now, Gemini uses a quota system based on actual compute consumption, with a quota that refreshes every 5 hours alongside a weekly total limit. The allowance is actually pretty generous, which is why some people even try connecting the web interface to local tools via MCP as a backup dev setup (jk).

As for Antigravity—commonly known as AGY—it also has a 5-hour quota and a weekly quota. Besides Google's own models, you can also use other models like Claude, though the quota for those is pitifully small, basically just a freebie throw-in. Roughly converted to API usage, the weekly quota for Claude Opus comes out to around $5.

According to tests from some community users, Pro's weekly quota is roughly equivalent to 3 full 5-hour quotas. This is only an unofficial estimate—check your account page for exact limits.

In my own day-to-day usage on the CLI, it's basically the Neon-Dragon combo (jk): Gemini Neon driving GPT Sol/Astra. All you have to do is tell the AGY CLI to invoke the Codex CLI to implement something, and it'll spin it up and keep an eye on it on its own. Or you can even have it modify its own orchestrator mode so Gemini acts as the orchestrator and GPT acts as the executor, that kind of thing.

Officially, calling the unmodified Antigravity CLI through supported interfaces is allowed, but modifying or bypassing its runtime, using it as a third-party model proxy, or sharing personal benefits is not permitted. Before experimenting with orchestration, please check the [official FAQ](https://antigravity.google/docs/faq/) to avoid violating the terms of service.

Before the 6.3 era, this combo worked really well and also saved quite a bit of quota. Once Lord 6.3 came out, though, you didn't need all these roundabout tricks anymore (jk).

As for letting Neon make edits itself, its frontend code actually isn't very good. I've tried having it build game scenes, and compared to GPT's rigor, it really is more prone to little bugs.

So I still prefer using it for more divergent tasks—more as a creative and aesthetic partner.

### Ultra's Third-Party Client Perks

On a side note, Google has finally opened up a way for Ultra subscribers to use their subscription perks inside third-party clients—you can now log in directly with Google to use Gemini in supported clients like Hermes, OpenClaw, and OpenCode.

Compare that to the old reverse-proxy days, where it was super easy to get your AGY access banned. Sure, the first time you could apologize and get it restored, but a second offense meant a permanent ban.

It's great that they finally opened this up officially, and AGY itself has been getting steady improvements too. Ugh, when will they trickle this down to Pro (jk).

[Antigravity Official FAQ](https://antigravity.google/docs/faq/)

## Google Colab && Kaggle

Next up are things I feel a lot of subscribers have never touched at all.

- [Google Colab](https://colab.research.google.com/)
- [Kaggle](https://www.kaggle.com/)

Both are cloud computing platforms under Google where you can run Python code directly in the browser and tap into Google's GPU and TPU compute.

Put simply, if your own computer's graphics card isn't up to snuff, or you don't want your PC grinding away on something nonstop, you can offload the job here instead.

### Google Colab

In September 2026, Google folded Colab's paid perks into Google AI subscriptions. Here's the current monthly allowance by tier:

|Subscription|Monthly Compute Units|
|---|---|
|Google AI Plus|50 CU|
|Google AI Pro|200 CU|
|Google AI Ultra|2000 CU|

CU stands for Compute Unit. Different GPUs burn through CUs at different rates per hour, so 200 CU does not mean 200 hours.

You can check the exact hourly burn rate once you connect to a runtime.

For example, if a runtime consumes 2 CU per hour, then 200 CU works out to 100 hours of runtime.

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

So here's another trick I find really interesting: deploy the Colab CLI or connect MCP on Linux, and let your AI Agent drive Colab directly. If you're on Windows, you can also try installing it inside WSL.

- [Google Colab CLI](https://github.com/googlecolab/google-colab-cli)
- [Google Colab MCP](https://github.com/googlecolab/colab-mcp)

The official CLI already supports spinning up a runtime:

```
colab new
```

You can also specify a GPU:

```
colab new --gpu T4
```

In theory, this lets your local AGY or Codex request a cloud machine, set up the environment, run the model, pull back the results, and then tear the machine down all by itself.

It doesn't even have to be an AI task—ordinary data processing, temporary test environments, and the like can all be offloaded there too.

I haven't gotten the entire automated pipeline running end-to-end yet, but it already sounds way more fun than poking around the web UI every time (haha).

Of course, Colab is still not a VPS—don't expect to use it for long-term website hosting, proxies, or anything that needs to stay online 24/7. Runtimes have their own lifecycles, so remember to save important data promptly.

### Kaggle

This one is even more interesting, because even if you didn't buy Google AI Pro, you can still use Kaggle's free compute.

Here are the commonly available free resources right now:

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

That said, this promo was originally launched for Colab Pro and Pro+, and I haven't confirmed whether the Colab perks bundled with Google AI Pro qualify for this benefit too.

[Official Promo Announcement](https://www.kaggle.com/blog/level-up-your-compute-more-gpu-hours-on-kaggle-wit/)

If you don't want to spend money, you can totally start by tinkering with Kaggle, and only look into Colab's paid compute if you actually run out.

## Google AI Studio && Google Cloud

- [Google AI Studio](https://aistudio.google.com/)
- [Google Cloud](https://console.cloud.google.com/)

If Gemini on the web feels kind of brain-dead, the actually smart Gemini lives right here—in AI Studio. Honestly, chatting here feels *so* much better.

You can also tweak model parameters, set a System Prompt, test structured outputs, try multimodal inputs, and build your own AI apps here.

Beyond that, you can grab a Gemini API Key to hook Gemini into your own programs. The free-tier key quota is pitifully small, though—things get better once you enable paid billing.

Google AI Pro also gives you higher free usage limits for certain models and features in AI Studio—more than enough for chatting at the very least. Some people also reverse-proxy it for development, and this one is less likely to get banned.

### $10/Month in API Credits

And through the Google Developer Program perks, you can also claim $10 in credits every month.

- [Google Developer Program](https://developers.google.com/program)
- [Developer Benefits Details](https://developers.google.com/profile/help/benefits)

Just be aware that claiming the credits currently involves activating a Google Cloud billing account.

From what I've seen, different accounts may run into prepayment or payment verification requirements; my Japanese-region account showed options for 800 JPY or 5,000 JPY. Whether you're charged, whether it's refundable, and what amounts apply depend on Google's billing page and terms.

So it really comes down to your specific account and whether you're willing to pay upfront just for that $10/month credit.

Especially if you've already linked a bank card, make sure to check your billing settings—don't end up trying to score freebies only to get fleeced yourself (jk).

Google Cloud budget alerts aren't hard spending caps either, so still be careful when making API calls.

### Keeping AGY Alive

If you do claim those credits, there's actually another neat use for them.

[Official documentation](https://antigravity.google/docs/pay-as-you-go/) confirms that personal Google accounts can use their own Gemini API key in Antigravity CLI and the desktop app, billed at Gemini API rates. Whether developer credits cover a particular call depends on the billing account and applicable terms, so check your billing settings first.

Otherwise, if you're building AI apps or writing automation scripts, you can just put those credits to work directly.

$10 a month isn't huge, sure, but it's not nothing either—especially when you're using cheaper models for simple tasks.

[Gemini API Pricing](https://ai.google.dev/gemini-api/docs/pricing)

## Google Flow && Flow Music

- [Google Flow](https://labs.google/fx/tools/flow)

I haven't really used this much myself (jk), so I'll just give a quick rundown of the quotas.

Currently, Flow gives you 50 free credits per day, and Pro adds an extra 1,000 credits per month.

Taking Veo 3.1 Lite at 720p as an example, each generation costs 10 credits—that's 5 free generations per day, plus another 100 generations per month from Pro's bonus credits.

If you used them all every single day over a 30-day month, that's 250 generations. If every clip is 8 seconds long, you'd theoretically get about 33 minutes of raw footage.

Now, how much of that generated footage is actually usable—that's another story (haha).

There's also Flow Music for music generation. From what I've read, Pro includes 10,000 music credits per month, separate from video credits; I haven't verified this quota myself, so please check your account page.

I haven't really played around with either of these yet—I'll probably dig into them later when I need a game promo video or some music assets.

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

The standard Pro plan currently shown on the official site includes 5TB of cloud storage, shared across Google Drive, Google Photos, and Gmail—check your account for your exact allowance.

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

There are also a few perks I don't currently have access to, such as YouTube Premium Lite, Google Home Premium, and Google Health Premium offered in certain plans and regions, plus Gemini features inside Gmail and Google Docs, and Google Voice virtual numbers for US-region Google accounts.

I won't go into detail on those—if you're interested, you can check your own Google One benefits page, since what's claimable varies a lot by region.

[Google AI Subscription Perks Comparison](https://gemini.google/subscriptions/)

## Family Group

If you have close friends, other accounts that meet the family group requirements, or actual family members (jk), once your main account has Pro or higher, it's worth looking into family sharing.

You can share eligible subscription benefits with up to 5 other family group members.

That said, being in a family group doesn't mean everyone gets the exact same full set of perks.

A few things to keep in mind right now:

- Google One cloud storage is shared across the group
- For AGY family sharing and quota limits, please refer to the official terms and what's displayed in your account
- For whether the $10/month developer credit applies to family group members, check the actual eligibility requirements shown in each account
- Flow subscription credits have a shared family pool, separate from each account's own daily free credits
- For Gemini App and AI Studio quotas and eligibility, check each account's own page

[Google One Family Sharing Guide](https://support.google.com/googleone/answer/9004015?hl=en)

# Wrapping Up

Honestly, while writing this article, I realized there are quite a few perks I paid for and still haven't touched either (jk).

Still, there's no need to invent busywork for yourself just to burn through every single quota.

At the end of the day, these tools exist to lower the cost of learning, building, and creating—not to add a daily chore of emptying out usage bars.

Knowing what resources you have on hand, and remembering to pull them out when you actually need them—I think that's already more than enough.
