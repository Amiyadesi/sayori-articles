---
title: "What Can You Get with a Chinese University Email? GitHub, JetBrains, Azure and Alibaba Cloud"
published: 2026-06-27
created: 2026-06-27
updated: 2026-12-28
lastEdited: 2026-12-28
majorUpdated: 2026-12-28
updateCount: 14
description: "What you can claim with an edu.cn address alone, what needs the GitHub Student Developer Pack, and what changed for Zed, Cursor and Copilot. I also checked swot, Apple education pricing, Unity and Tuanjie Engine in December 2026."
image: ""
tags:
  - Tutorial
  - Official Student Benefits
  - Edu Email
  - GitHub
  - Cloud Services
category: Tutorials & Guides
draft: false
alias: ""
lang: en
translationKey: posts/edumails-glados-student-benefits/edumails-glados-student-benefits
---

Quite a few people make it all the way to graduation without ever finding out their university gave them a free email address.

Here in China we log in to just about everything with a code sent to our phones. If you don't spend much time tinkering with computers, you might not even know whether you have a *regular* email address, let alone think to check your university portal. If you use QQ, you already have one: `QQ号@qq.com`. I wrote a [[email-guide|little guide to email]] about that, too.

Most universities here give students an `@xxx.edu.cn` address through the university website or campus portal. It gets you the occasional campus notice, and you can use it to verify your student status with a bunch of overseas developer and academic services.

Here's the order that saved me the most trouble: get back into your university inbox, check whether the domain's been flagged, then grab the two things I use most, the GitHub Student Developer Pack and JetBrains. When you actually need a server, cloud storage or a new Apple device, come back and look up that section.

For a longer list, someone else has put together [a directory of student email perks](https://nav.edumails.cn). My post mixes two things: notes on offers I've claimed and used myself, and a more recent check of what the official sites say.

I wrote the original on June 27, 2026, and went back through it on **December 25, 2026**. Student offers change fast. That's the date I can vouch for. When you go to claim something, check the current terms and the checkout page.

I've left my old notes on claiming GLaDOS below. I can't promise they're still offering the same plan. I've also noted what's been discontinued or scaled back for Zed, Cursor and Copilot Student Pro.

This is the overview. I wrote up the fiddly bits separately:

- **AI credits and configuration**: [[anyrouter-sharedchat-cc-switch-student-guide|Official AI credits, AnyRouter, SharedChat and cc-switch for students]]
- **Azure in Japan**: [[azure-students-100-credit-guide|Claim $100 and spin up a VPS in Japan using the web portal or PowerShell]]
- **Alibaba Cloud**: [[aliyun-student-300-voucher-guide|What can you actually buy with a 300 RMB student voucher?]]
- **Cloudflare's free tools**: [[cloudflare-free-tier-developer-guide|What developers can do on the free tier]]
- **Free domains, including Student Pack offers**: [[free-domain-and-web-community|Give your new blog a free domain and meet other site owners]]

## Before You Start: Recover Your Email and Check If Your School's Domain Is Flagged

Getting your email is pretty straightforward. Just log into your school's information portal or campus network, search for 'student email', and activate it using your student ID. While you're at it, download both the Chinese and English academic registration reports from CHSI (Xuexin) and save them on your computer. Overseas sites have caught on; simply receiving a verification email is often not enough, and they'll frequently reject you outright and ask for extra proof.

Once you get your email, though, don't rush to sign up for everything just yet. Go to GitHub first and check the [JetBrains/swot](https://github.com/JetBrains/swot) repository. Search if your school's domain suffix is listed in the [Directory of Domestic Universities edu.cn (lib/domains/cn/edu)](https://github.com/JetBrains/swot/tree/master/lib/domains/cn/edu), then take a peek at the [Abuse Blacklist (abused.txt)](https://github.com/JetBrains/swot/blob/master/lib/domains/abused.txt) and [Stop List (stoplist.txt)](https://github.com/JetBrains/swot/blob/master/lib/domains/stoplist.txt). A ton of overseas student discounts use this repository directly as their school whitelist.

If your school's email was hit too hard in the past by upperclassmen or account sellers and got blacklisted, the stuff you can get through pure automated email verification will shrink by a huge margin. Getting hit with this is indeed a total vibe killer (sadly...).

Even if it is blacklisted, there are still ways around it. Both JetBrains and GitHub Education offer manual verification channels. Just upload your CHSI report along with a clear photo of your student ID, wait a couple of days, and you'll get the authorization anyway. If you suspect your school was mistakenly flagged, you can also submit a PR to the `swot` repository or email their support.

## These Benefits Have Already Changed as of Late 2026—Don't Waste Your Time Following Old Guides

Just a quick heads-up: a lot of those guides from one or two years ago are completely useless now. I went through things myself in late 2026, and several former benefits have either shut down or been heavily nerfed. For instance, I managed to score a year of Zed's student plan earlier, which gave me $10/month in Agent credits plus unlimited completions. But after they got cleaned out by fake students, the team directly suspended new applications (see [zed.dev/education](https://zed.dev/education) for details). Fortunately, the editor itself is free, so you can still use your own API keys or local agents to code.

Cursor met the exact same fate. Their campaign to get a free year of Pro via SheerID closed at the end of June 2026, and now you can only hope to snag campus event promo codes. Also, Copilot Student Pro is long gone—it was renamed to GitHub Copilot Student. While code completion is still plenty, they no longer let you switch to the top-tier chat models at will like before; instead, it's auto-allocated with limited quotas. Canva Pro is also gone from the Student Pack, and DigitalOcean's credits have changed as well. When you actually go to claim them, it's best to rely on the current pages (lol).

## Grab the GitHub Student Pack and JetBrains First

[GitHub Student Developer Pack](https://education.github.com/pack) is still at the top of the list.

It gives you GitHub Pro, but more importantly, a ton of useful partner benefits are tied to it. You literally can't claim them without passing this step first. However, domestic `.edu.cn` reviews have gotten stricter lately. I suggest aligning your English CHSI academic certificate, real name, and location info perfectly before submitting, and try to get it approved in one go.

[JetBrains Student License](https://www.jetbrains.com/community/education/#students) suite (IDEA, PyCharm, WebStorm, CLion, Rider, GoLand, etc.) remains completely free as long as you're a student. If your email isn't blacklisted by `swot`, it takes just a few minutes to pass. If the domain is indeed dead, you can directly click to authorize via your GitHub account linkage, or go through 'Official Document' to upload your CHSI certificate, bypassing the domain altogether.

## Distinguish: Which Can Be Applied for Directly with `.edu.cn`, and Which Absolutely Require the GitHub Student Pack

Azure for Students and the JetBrains suite are great because you can apply directly with your school email, or go through the Student Pack.

Notion Plus, Autodesk, Figma, and Shapr3D can also basically be applied for directly on their official websites using your school email plus an academic certificate. You can even get a flat 10% off buying a Surface at the Microsoft China Store.

But Termius Pro is a completely different story—it is absolutely impossible to get directly. You must pass the GitHub Student Pack first, then link and log in through the pack to get it for free.

It's the same for Heroku, MongoDB, Codespaces, Camber, Namecheap's free first-year `.me` domain, 1Password, and those partner online courses. They are all bundled inside the Student Pack, so clearing the GitHub hurdle first is the most hassle-free way.

Here is a quick reference table I've put together based on the verification paths. Just glance over it before claiming to see which route to take:

| Program / Tool                                                     | Direct Apply via Domestic `.edu.cn`   | GitHub Student Pack   | CHSI / Campus Identity       | Current Actual Status                     |
| ------------------------------------------------------ | ----------------- | ------------ | ---------------- | --------------------------- |
| Azure for Students ($100/year)                           | Yes                | Yes           | —                | 18 or older, no credit card required, works via both channels           |
| JetBrains Suite                                          | Yes, if domain not blacklisted by `swot` | Interoperable         | Manual audit available           | Most reliable; upload CHSI report if all else fails               |
| Notion Education (Plus Tier)                               | Yes                | Yes           | —                | Upgrade personal account to Plus using student email, unlimited uploads        |
| Autodesk Education Community (Maya/CAD/Fusion)                         | Yes                | —            | Accompanied by CHSI report          | Renew annually, free to use throughout your studies              |
| Figma Education / Shapr3D Education                                | Yes                | —            | Supplemented by student ID or academic certificate       | Figma reviews in China are quite strict recently; take clear photos of your documents       |
| Microsoft China Store / Microsoft 365                                 | Depends on school's contract           | —            | —                | 10% off year-round on things like Surface with a student email at Microsoft China Store |
| Termius Pro & Team                                     | No                | **Must use Pack** | —                | Great cross-platform SSH client, but won't accept standalone student email       |
| Heroku / MongoDB / Codespaces / Camber                 | No                | **Must use Pack** | —                | All bundled inside the Pack page               |
| Namecheap `.me` / Name.com / 1Password / Sentry / Partner Courses | No                | **Must use Pack** | —                | All are Student Pack partner benefits                   |
| Alibaba Cloud 300 RMB Student Voucher                                           | Supported via some entry points            | —            | Alipay CHSI verification         | Whether it offsets costs depends entirely on the checkout page                  |
| CAS OSCA Union Cloud 1TB                                       | Yes                | —            | CARSI login supported      | S3-compatible, can be mounted as a Windows drive letter       |
| Apple Student Discount & Apple Music                               | —                 | —            | UNiDAYS / Alipay CHSI | Apple's year-round student pricing, extra gifts during Back to School season          |

## Read Cloud Service Credits Carefully: Which Are Cash Credits and Which Are Monthly Quotas

The following items were checked against their official pages in October 2026. For Azure and Alibaba Cloud, just go verify them yourself; Heroku, MongoDB, Codespaces, and Camber are all part of the GitHub Student Pack.

| Program / Tool                                                                                                                            | How to Claim          | What's Included                                        | Validity & Renewal                 | Read Carefully Before Claiming                   |
| ----------------------------------------------------------------------------------------------------------------------------- | ------------- | ------------------------------------------ | ---------------------- | ------------------------ |
| Azure for Students                                                                                                            | Direct apply with school email or Student Pack    | $100 Azure service credit                          | 12 months, renewable while studying           | 18+ years old, full-time higher education; no credit card required       |
| [Alibaba Cloud "Yungong Kaiwu"](https://university.aliyun.com/course/promotion25-activity?clubTaskBiz=subTask..12655012..10273..&userCode=gv5jbukv) | CHSI / University email    | 300 RMB student-exclusive voucher                                 | One voucher every 12 months during student status, valid for 1 year | Only offsets specific products; check checkout page in shopping cart        |
| Heroku                                                                                                                        | GitHub Student Pack only | $13/month platform credit                               | 24 consecutive months, expires at month's end if unused       | Requires valid credit/debit card, directly charges if exceeded       |
| MongoDB Atlas                                                                                                                 | GitHub Student Pack only | $50 Atlas credit, plus certification benefits                      | Valid for 90 days after coupon code generation         | Requires credit card or PayPal, not $200 in cash |
| GitHub Codespaces                                                                                                             | GitHub Student Pack only | Pro tier 180 core-hours/month + 20 GB-month storage            | Resets monthly                   | A 2-core machine runs for about 90 hours, storage calculated separately     |
| Camber Student                                                                                                                | GitHub Student Pack only | 40 CPU-hours, 5 GPU-hours, 50 GB storage, 50 agent messages per month | Available while studying, check console display          | Does not guarantee specific GPU models             |

These are all service offsets, meaning they can't be cashed out, and you have to re-verify your status yourself to renew them when they expire. They won't just auto-renew while you lie back.

### Azure: $100/Year, Most Hassle-Free with No Card Binding

[Azure for Students](https://azure.microsoft.com/en-us/free/students/) benefit is the one I think you should grab first. No credit card required, and $100 can offset most Azure services over a span of 12 months.

The often-heard "$100 every year" is, to be exact, a subscription that you can re-verify and renew annually as long as you're a student. It doesn't mean they'll automatically deposit the next batch of cash when it expires.

According to the [official terms](https://azure.microsoft.com/en-us/pricing/offers/ms-azr-0170p/), you must be at least 18 years old, enrolled in a full-time university, and pass school email or Student Pack verification. Be careful not to accidentally click on Azure for Students Starter—that's a completely different thing and doesn't come with the $100.

It's quite enough for running small APIs, turning in course projects, or practicing cloud deployment. However, regions and quotas are limited, so don't assume you can spin up any GPU or paid model from the Marketplace at will. Once your credits are used up, the subscription will automatically stop, unless you actively shoot yourself in the foot by upgrading to pay-as-you-go.

I have written a separate guide on exactly how to claim it, which free specs to avoid stepping on, and how to open a Japan region VM: [[azure-students-100-credit-guide|Azure Student Server Tutorial]]. It covers both the Web portal and PowerShell approaches.

## Worthwhile Things to Grab from the GitHub Student Pack While You're At It

The items below are all tied to the [GitHub Student Developer Pack](https://education.github.com/pack). Once you clear the Student Pack verification, just go to the partner page and activate them one by one.

### 1. Termius Pro and Other Handy Tools

- **Termius Pro & Team**: The SSH client I use most often to connect to my Alibaba Cloud and Azure VPS "little chickens". Clean interface, plus encrypted syncing of host configs and keys across multiple devices. A quick heads-up: **you can't apply for this directly on their website using `.edu.cn`; you must log in via your linked GitHub Student Developer Pack**.
- **GitHub Copilot Student**: As mentioned earlier, the old Pro version is gone. What's left now is unlimited code completion plus a small chat quota for automated models. It's still pretty handy for writing homework and scaffolding.
- **Namecheap / Name.com Free Domain for the First Year**: You can grab a free `.me` or designated TLD domain for the first year, plus a free SSL certificate. Renewal prices return to normal in the second year. If you don't want to worry about renewal costs, free second-level domains are also a solid option (more on this later).
- **Sentry & 1Password**: If you're building websites or apps and want to track production errors, go ahead and grab Sentry; 1Password also gives you a one- or two-year personal plan with SSH key management. Just keep an eye on the auto-renewal settings when claiming it.
- **Interactive Course Providers**: FrontendMasters (6-month frontend courses), Educative (6 months of 70+ hands-on courses), DataCamp (3 months of data science and Python), and Boot.dev (3 months of backend and DevOps). Only activate them when you actually have time to study—don't activate all of them on day one of the semester just to let them expire.

### 2. Heroku: $13/month, not a lump sum of $312

[Heroku Student Access and FAQ](https://www.heroku.com/github-students) requires passing the student pack verification and being at least 18 years old.

The credit is $13 per month for 24 months, totaling up to $312. Any unused portion at the end of the month is instantly cleared—it doesn't roll over to the next month, and you cannot reapply. The credits start counting from the 1st day of the approval month, so it's more cost-effective to apply at the beginning of a month.

This can cover Heroku's own Eco / Basic dynos, Postgres, and Key-Value Store; third-party paid add-ons are excluded. You need to link a valid credit/debit card, and exceeding the limit will result in real charges. It's suitable for running a lightweight backend, but definitely not something you should claim and immediately forget about.

### 3. MongoDB: $50 database credit, don't mistake it for a $200 balance

[MongoDB Student Access](https://www.mongodb.com/students) also goes through the GitHub Student Developer Pack. The $50 is Atlas database credit, not a cloud server VPS.

The page says it's worth $200, but in reality, it's a $50 Atlas credit plus a certification exam voucher valued at $150. Besides, you have to complete the corresponding learning path before you can take the certification; they don't just hand you the certificate. Redeeming requires linking a card or PayPal, and the generated promo code must be applied to an organization within 90 days. For daily homework, see if the free M0 cluster is enough; if it is, don't rush to switch to paid clusters.

### 4. Codespaces and Camber: Cloud environments billed by usage

The Pro tier in [Codespaces pricing](https://docs.github.com/en/billing/concepts/product-billing/github-codespaces) offers 180 core-hours and 20 GB-month of storage, which is directly unlocked with the student pack.

Note that core-hours are not raw hours: running a 2-core environment for 1 hour counts as 2 core-hours (giving you roughly 90 hours of uptime), a 4-core environment gives you 45 hours, and an 8-core one gives you 22.5 hours. Turning it off stops the compute charges, but inactive environments still occupy storage space. Remember to `git push` your code first, then delete any unused environments. If you haven't linked a card, exceeding the limit will automatically stop the service rather than charge you randomly.

[Camber's Student Benefits](https://education.github.com/pack#cambercloud) are geared towards data analysis and AI experiments, offering 40 CPU hours, 5 GPU hours, 50 GB storage, and 50 agent messages per month. GPU specs and conversion rates are subject to [Camber Documentation](https://docs.cambercloud.com/) and real-time console displays.

## Apple Education Discount, plus a few honorable mentions

When it comes to hardware, major domestic manufacturers rarely offer year-round, fixed student discounts in China. The Apple Education Store is a rare exception, with Apple itself maintaining this long-term discount system.

On the official website, you can verify via UNiDAYS or CHSI through Alipay. You can also bring your student ID to an offline Apple Store. Buying a Mac or iPad can save you hundreds to over a thousand yuan year-round, and AppleCare+ is also discounted. If you happen to catch the Back to School season from July to September, you'll often get a free pair of AirPods or an Apple Pencil. By the way, Apple Music Student is only about 6 yuan a month with the same library as the individual plan, which is a great deal if you listen to a lot of music.

As for CARSI, your school's genuine software library, and 12306 student train tickets, these are pretty common knowledge, so I'll just mention them in passing. When you're home for the holidays downloading papers, searching CARSI saves you from hooking up to the school VPN; check if your school provides official licenses before installing Office or MATLAB; and remember to verify your student status on 12306 via CHSI every year.

## Don't activate all these credits at once—use them for small projects

Don't redeem all those limited-time vouchers on the same day just because they are "worth hundreds of dollars." It's best to set a small goal first and claim only what you need:

- **Building a personal blog or portfolio**: Follow the [[astro-mizuki-blog-from-zero|Simple Blog Tutorial]] to host it on Cloudflare Pages, and hook it up to a [[free-domain-and-web-community|Free Domain]] (by the way, DNSHE, which was commonly used before, has recently tightened limits on new accounts and added an optional paid lifetime upgrade. If you want to mess around completely for free, you can also check out DigitalPlat's `dpdns.org`, is-a.dev, or ClouDNS—I've updated all the details in that free domains post)
- **Your computer can't handle it, or you're coding on a temporary device**: Spin up a 2-core GitHub Codespaces machine, and stop it as soon as you're done.
- **Course assignments needing a lightweight backend and database**: Use MongoDB Atlas free M0 or the $50 credit for the database, and run the backend on Azure (which doesn't require a card link) or Heroku (keeping it under $13/month).
- **Want to run self-hosted small services 24/7**: Spin up a VPS using the [[aliyun-student-300-voucher-guide|Alibaba Cloud 300 RMB Student Voucher]] or [[azure-students-100-credit-guide|Azure Student Credit]]. You can browse the [[2c2g-server-service-index|Small Server Service List]] to see what you can run.

## Network and Servers

[GLaDOS](https://glados.space/register)'s [Education Portal](https://glados.one/console/education)

GLaDOS Education offers:
1. If you are a student or teacher from high school to university (China), you can get GLaDOS's 360 Days Education Plan for free
2. If you are a student or teacher in a medical school (China), you can get GLaDOS's Pro Plan 360 Days for free
3. If you are a student outside mainland China, you can get GLaDOS's 14 Days Education Plan for free (edu.kg works too)
4. This is a one-time offer
5. Supports 3 active devices, up to 100GB of monthly traffic, on economic servers (not optimized for streaming media) with no Netflix unlocking and no advanced features supported

You can use this invitation code to register: `JZELF-GSULR-G5LFS-BD1S4`

If you actually want to pay, you can enter my discount code `AMIYADESI` at checkout for a 10% discount when paying with Alipay

The 300 RMB voucher from [Alibaba Cloud Student Portal](https://university.aliyun.com/course/promotion25-activity?clubTaskBiz=subTask..12655012..10273..&userCode=gv5jbukv) is not cash, nor can it be applied to all products

If you want to buy ECS, lightweight servers, Bailian API, or Wuying cloud computers, add them to your cart first and check the checkout page

I wrote about my actual trial-and-error experience and some alternative options in [[aliyun-student-300-voucher-guide|What to Buy with Alibaba Cloud Student 300 RMB Voucher]]

If your web page is just for course projects, documentation, or portfolios, use [GitHub Pages](https://pages.github.com/) or [Cloudflare Pages](https://pages.cloudflare.com/) first—only touch servers once those are no longer enough.

## OSCA Federated Cloud: Cloud Storage for Universities and Research Institutes

Besides the student pack, you can also check out [OSCA Federated Cloud](https://user-ocloud.ihep.ac.cn/). This is a public welfare cloud storage project by the Open Science Computing Alliance, operated and maintained by the Computing Center of the Institute of High Energy Physics, Chinese Academy of Sciences. It provides cross-site data storage and access for universities and research institutes. It is S3-compatible, allowing file management via a web interface or connection through S3 tools, making it ideal for course projects and scientific research data storage needs.

Register and submit for review at the [User Portal](https://user-ocloud.ihep.ac.cn/). If your school supports CARSI unified authentication, you can also log in via CARSI. Once approved, you can view and use the resources allocated to your account. For registration, login, and usage demonstrations, refer to the [Official Quick Start](https://ocloud.ihep.ac.cn/docs?slug=%2Fdocs%2Fosca-oss%2Fquick-start%2Fquick-start.html); the available capacity and specific terms of use are subject to the information published on your account and the platform.

### How to Use 1 TB: Split It into Two 512 GB Buckets

In my case, I actually got a **1 TB total quota**. Each bucket is allocated 512 GB, so creating two buckets lets me separate the space. To do this, go to "Bucket List" in the web console, click "Create Bucket," enter a bucket name, set the quota to 512 GB, and repeat the same process to create the second bucket.

Once a bucket is created, its name cannot be modified. Names can only consist of lowercase letters, numbers, and hyphens, and the system will also append your user ID as a prefix. When mounting later, remember to copy the **full bucket name** displayed in the console.

I mounted the two buckets as Windows `X:` and `Y:` drives respectively, and they show up in "This PC" as two separate drives:

![OSCA's two 512 GB buckets mounted as Windows X and Y drives](osca-windows-drives.png)

These two drives correspond to the two buckets in the cloud; they don't actually expand your computer's local hard drive. Your account's total quota and assignable capacity can be viewed in the console.

### Mounting to Windows: Accessing It Like a Local Drive

I use OSCA's command-line client, JCli, paired with WinFsp for mounting. Here is an example using two free drive letters, `X:` and `Y:`:

1. First install [WinFsp](https://winfsp.dev/rel/), then download the Windows version suitable for your computer from [JCli Official Download Instructions](https://ocloud.ihep.ac.cn/docs?slug=%2Fdocs%2Fosca-oss%2Fclient%2Fjcli%2Finstall.html), and put `jcli.exe` in an easy-to-find place.
2. Log in to the OSCA console, check your Access Key (AK) and Secret Key (SK) under "Key Management," and find the S3 gateway address under "Gateway List." These keys are your account credentials; keep them safe and do not share them with others.
3. Open PowerShell in the directory containing `jcli.exe`, run the following command, and fill in the AK, SK, gateway address, and bucket name as prompted to complete authentication:

```powershell
.\jcli.exe auth
```

4. Using the two full bucket names from your console, execute the following commands respectively to mount them to two **unused** drive letters. Replace `第一个桶的完整名称` and `第二个桶的完整名称` with your own bucket names:

```powershell
.\jcli.exe mount -bucket "第一个桶的完整名称" -f X:
.\jcli.exe mount -bucket "第二个桶的完整名称" -f Y:
```

Once completed, open "This PC," and you can browse and manage files in the two buckets just like accessing local disks. For more parameters and instructions on other operating systems, check [JCli Official Mount Instructions](https://ocloud.ihep.ac.cn/docs?slug=%2Fdocs%2Fosca-oss%2Fclient%2Fjcli%2Fmount.html)

Reading and writing to mounted drives relies on network connectivity, and JCli also uses local caching to write back in the background. After copying important files, it's wise to double-check the web console to ensure they've finished uploading and keep a separate local backup. There is still a difference between this and a real local hard drive, as it uploads continuously. Unless you are on Wi-Fi, it's best to connect and disconnect on demand—I just wrote a quick desktop script to handle connecting and disconnecting.
