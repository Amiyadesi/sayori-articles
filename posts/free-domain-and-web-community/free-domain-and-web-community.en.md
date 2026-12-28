---
title: "Get a Free Domain for Your Newly Built Blog and Show Your Face in Webmaster Communities"
published: 2026-06-22
created: 2026-06-22
updated: 2026-12-28
lastEdited: 2026-12-28
updateCount: 11
description: "From free subdomain alternatives (DNSHE status, DigitalPlat DPDNS, is-a.dev, ClouDNS, dynv6) and Cloudflare DNS, to comment systems, Travellings, Moe-ICP, and the 10-Year Promise. Give your newly built blog a domain, some interaction, and a little chance to be seen."
image: ""
tags:
  - Tutorial
  - Website & Cloudflare
  - Independent Blog
  - Official Student Benefits
category: Tutorials & Guides
draft: false
alias: ""
lang: en
translationKey: posts/free-domain-and-web-community/free-domain-and-web-community
---

In the previous post [[astro-mizuki-blog-from-zero|Build a Minimalist Blog with Sayori Lite]], I wrote about GitHub, Cloudflare Pages, and the optional Obsidian writing workflow.

Once you've set it up, the default address looks something like this:

```text
https://你的项目名.pages.dev
```

It works, but it still feels like something is missing.

Now that the blog is up, the next natural step is to get a decent-looking domain and show your face in a few webmaster communities. Not to instantly harvest massive traffic, but to turn this site from "a project on my computer" into "a tiny place with a name on the internet."

## A Free Domain Is Good Enough to Start (Updated December 2026)

If you don't want to buy a domain right now, you can practice with a free subdomain first.

I used to use DNSHE quite a lot:

[https://my.dnshe.com/](https://my.dnshe.com/)

![[Pasted image 20260623151351.png]]

However, checking back in December 2026, things have changed a bit on DNSHE: the basic free channel is still there, but the free quota for new users has been tightened to about 3 domains, plus a 180-day manual renewal reclamation rule. Also, the backend now features an optional "pay to upgrade to lifetime" and some premium paid suffixes. It's still fine for practicing, just don't expect it to be the "set-and-forget, lifetime free lunch" it used to be.

If you find DNSHE's rules too annoying or just want to find some alternatives, here are some other reliable options in the community right now:

- **DigitalPlat (`dpdns.org` etc.)**: A pretty popular free subdomain project over the past two years. The suffix is already in the Public Suffix List (PSL), so you can change the NS to host it directly on Cloudflare for your blog. The previously popular `.us.kg` has tightened up due to abuse, so switching to their `dpdns.org` is much easier now. Registration is done simply via GitHub authorization.
- **is-a.dev (`你的名字.is-a.dev`)**: An open-source free domain aimed at developers. You apply and change DNS records by submitting Pull Requests on GitHub. It's perfect for hosting technical blogs and personal homepages, with a very geeky vibe.
- **ClouDNS (free suffixes like `cloudns.net`)**: An old-school DNS provider. The free plan comes with free subdomains and full DNS records. Its main selling point is stability—it's highly unlikely to shut down overnight. The suffixes are a bit long, making them good for backup resolution and self-hosted services.
- **dynv6 (`*.dynv6.net`)**: A veteran free DDNS service. If you're running a home router, NAS, or small services with a dynamic IP, this is a great go-to.

Personally, I still prioritize suffixes where I can directly change the NS to connect to Cloudflare (such as `dpdns.org` or `cc.cd`).

![[Pasted image 20260622231201.png]]

Free domains are great for:

- Binding a custom domain to your Cloudflare Pages blog
- Learning DNS resolution
- Learning Cloudflare hosting
- Setting up subdomains for future self-hosted services

They are NOT suitable for:

- Long-term commercial projects
- Primary domains for important email addresses
- Critical brand portals you can't afford to lose
- Projects where you are absolutely unwilling to risk policy changes

## DNSHE Referral Codes

DNSHE has a referral system where users can boost each other to get longer-lasting subdomains.

I'll leave a few referral codes here and add more later if needed:

```text
VJC8UQYTPK
GHGMEUGWXA
VVN9QFPEUL
UUJ22RXYDC
G4HPCNW7R4
```

If you're just testing a blog temporarily, you don't have to aim for a permanent domain. Getting a working, resolvable domain to run through the process is much more important.

## Official Free Domains in the GitHub Student Pack

If you have a university student email and are verified for the [GitHub Student Developer Pack](https://education.github.com/pack), you can also grab two official top-level domain benefits for the first year:

- **Namecheap**: Offers one free `.me` top-level domain registration for the first year and a one-year SSL certificate.
- **Name.com**: Offers a free domain for the first year from select suffixes, with specific options and renewal prices shown at checkout.

Keep in mind that TLDs in the student pack are only free for the first year, and renewals return to the original price in the second year. If you don't want to link a card or worry about renewal costs, sticking to DNSHE mentioned above is a very comfortable option.

## Connect to Cloudflare

The usage of DNS, Pages, and Tunnels is covered in the [[cloudflare-free-tier-developer-guide|Cloudflare Free Tier Tutorial]]. For now, let's just get the domain linked up.

Once you have your domain, the next step is connecting it to Cloudflare.

The most common workflow is:

1. Add a site in Cloudflare.
2. Change your domain's NS (Nameservers) to Cloudflare as prompted.
3. Wait for the DNS to propagate.
4. Go to your Cloudflare Pages project and add a custom domain.
5. Add the CNAME record based on the Pages prompts, or let Cloudflare automatically configure it.

If you are using a free subdomain, make sure to check whether it supports changing Nameservers. If it doesn't, you'll have to add DNS records on the original platform, or switch to a suffix that's more suitable for Cloudflare.

Don't rush here; DNS propagation can take a while. First, make sure you know exactly where the root domain and `www` / subdomains are supposed to point, so you don't get lost in the middle of editing.

## Reserve Subdomains for Self-Hosted Services

If you get a 2C2G student server later, you can plan your subdomains in advance:

```text
vault.example.cc.cd  -> Vaultwarden
notes.example.cc.cd  -> Fast Note Sync
ntfy.example.cc.cd   -> ntfy
status.example.cc.cd -> Gatus
```

Don't cram all your services under the root domain.

Domains are like house numbers. If they are clean and organized, things like moving servers, migrations, reverse proxies, and shutting down services will be much easier down the road.

For server services, you can check this master list:

[[2c2g-server-service-index|What Can a 2C2G Student Server Run: Don't Bloat the Small Machine Just Yet]]

## How to Choose Between Free and Paid Domains

Here is how I break it down:

Free domains are perfect for:

- Just starting a blog
- Learning DNS
- Making tutorials
- Testing Cloudflare Pages
- Trying out self-hosted services

Paid domains are better for:

- Blogs maintained for the long haul
- Setting up professional email addresses
- Printing the address on avatars, business cards, or video descriptions

It's not that free domains are second-class. It's just that for long-term projects, the biggest pain is "migration hassle down the line."

If you are sure you'll keep writing on this blog for a long time, buying a domain you genuinely love is absolutely worth it. Personal projects deserve a little self-indulgence—if you like the name, you'll be much more motivated to maintain it.

# Getting in Touch with Webmaster Communities

Once your domain is set up, you might want to check out some webmaster communities.

Not to spam ads, but to immerse yourself in an environment where people are actually still blogging. The biggest risk with indie blogging is that it can slowly turn into a single-player diary. Occasionally seeing how others write, design, and link to each other will give you a lot of motivation.

## Travellings (开往)

Travellings (开往) is a blogroll relay project:

[https://www.travellings.cn/](https://www.travellings.cn/)

The concept is really cute. You put a "Travellings" button on your site, and when visitors click it, they get randomly redirected to another indie blog that joined the project.

Join instructions:

[https://www.travellings.cn/docs/join.html](https://www.travellings.cn/docs/join.html)

This is best for blogs that already have some content.

Don't apply right after creating a blank homepage. Write a few posts first, so people actually have something to read when they land on your site.

## Moe-ICP (萌备)

Moe-ICP is the "Moe-nation ICP filing":

[https://icp.gov.moe/](https://icp.gov.moe/)

Application page:

[https://icp.gov.moe/join.php](https://icp.gov.moe/join.php)

To be clear, this is not an official MIIT filing in China. It's more of a fun badge and community portal shared among anime/personal websites.

The official application page has content requirements, such as being non-commercial, non-shady, not a hollow shell, having HTTPS enabled, and being accessible in the long run.

If your site fits the style, you can apply for a Moe-ICP ID and put it in the footer. There's no practical necessity for it, but it adds a lovely indie-site flavor.

## The 10-Year Promise (十年之约)

The 10-Year Promise:

[https://www.foreverblog.cn/](https://www.foreverblog.cn/)

Its core is a pact: starting from the day you join, you promise not to shut down your blog for ten years or more, keeping it updated and active.

It sounds a bit chuunibyou, but I honestly really like the idea.

However, it requires your site to have been running for at least a year before you can apply, so we'll have to wait for now. Though, if your site is already a year old, you should definitely give it a shot, haha!

## Jiu Chan (揪蝉)

Jiu Chan:

[https://hi.jiuchan.org/docs](https://hi.jiuchan.org/docs)

It's a directory and random-access platform for personal websites. It works somewhat like putting indie sites into a "random discovery" portal.

If your blog already has a few readable posts, you might want to check out its submission guidelines. For a new site, the point of platforms like this isn't to bring massive traffic instantly, but to give people a chance to hop from one site to another and slowly discover you.

# BlogFinder

[BlogFinder - Discover Outstanding Personal Blogs](https://bf.zzxworld.com/)

## Chinese Indie Blog List

GitHub: [https://github.com/timqian/chinese-independent-blogs](https://github.com/timqian/chinese-independent-blogs)

This repository aggregates Chinese indie blogs. It functions as a long-term maintained blog index, containing blog addresses, RSS feeds, descriptions, and tags.

Who is it for:

- People with stable blogs
- People who have RSS feeds
- People whose content is mostly self-written
- People who are willing to be publicly indexed

These days, many people no longer actively subscribe to blogs, as information gets hijacked by platforms and queued up for algorithmic feeds. The Chinese Indie Blog List preserves at least one old but gold way of doing things: subscribing to whoever you like.

If you want to submit your own site, make sure you fill these out first:

```text
站名
站点 URL
RSS URL
一句话介绍
主题标签
```


# Other Ways to Get Free Domains

DNSHE is not the only choice. Here are a few others I've come across:

[Collection of currently registerable free domains that can be hosted on CF](https://www.nodeloc.com/t/topic/70964?u=amiya_desi)

[https://domain.stackryze.com/](https://domain.stackryze.com/) Friendly tip: you can register four domains, but currently only .in and .cc can be hosted on CF.

A little treasure post on nodeloc, which compiles quite a lot of options.

### GitHub Pages Default Domains

If you don't feel like messing with any domain services for now, GitHub Pages gives you one by default:

```text
你的用户名.github.io
```

Cloudflare Pages does too:

```text
你的项目名.pages.dev
```

Technically, these aren't "your own domains," but they're more than enough for writing blogs and showcasing projects. You can always buy an official domain once you've made up your mind.

## Adding a Comment System to Your Blog

In the last post, I promised to talk about comment systems, so here it is.

A blog can survive without a comment section, but if you write tutorials, experiences, or troubleshooting guides, occasionally getting a message like "this helped me!" or "I ran into a different issue at step 3" can spark great conversations and help you learn. Plus, having a comment section makes it way easier to get feedback compared to having people email you.

Here are the comment systems I find most suitable for personal static blogs right now:

### Twikoo

[https://twikoo.js.org/](https://twikoo.js.org/)

GitHub: [https://github.com/twikoojs/twikoo](https://github.com/twikoojs/twikoo)

Twikoo is a highly popular comment system in the Chinese indie blogging community. It supports anonymous comments, email notifications, emojis, and an admin dashboard.

There are many deployment options: Vercel, Netlify, Cloud Functions, or self-hosted Docker. For students, deploying on Vercel for free is the easiest path.

Pros:

- Chinese ecosystem with friendly documentation
- Deployment cost can be absolutely zero
- Admin panel allows moderation, deletion, and replies
- Supports email and WeChat notifications

Cons:

- You have to pick a database backend (MongoDB Atlas free tier, Vercel KV, or self-hosted)
- If you use a third-party free database, the data is not entirely in your hands

### Giscus

[https://giscus.app/](https://giscus.app/)

GitHub: [https://github.com/giscus/giscus](https://github.com/giscus/giscus)

Giscus uses GitHub Discussions as its comment backend. Visitors must log in with their GitHub account to leave comments.

Pros:

- Data is stored in your own GitHub repository
- No extra deployment needed
- Perfect for tech blogs, as readers are highly likely to have a GitHub account
- Native support for Markdown formatting and code syntax highlighting

Cons:

- Requires a GitHub login
- Non-technical readers might be reluctant to sign up for GitHub just to comment
- Comments are locked to your repository, meaning you'll need to migrate if you change repositories

### Artalk

[https://artalk.js.org/](https://artalk.js.org/)

GitHub: [https://github.com/ArtalkJS/Artalk](https://github.com/ArtalkJS/Artalk)

Artalk is a self-hosted comment system that requires running a backend service. If you already have a 2C2G server, you can run it easily via Docker.

Pros:

- Total control over your own data
- Supports multi-site management
- Rich features: email notifications, Telegram alerts, CAPTCHAs, and an admin panel

Cons:

- You need a server
- Yet another service to maintain, back up, and update
- Running another service on a 2C2G instance means you have to keep an eye on memory usage

### How I Would Choose

If you just built your blog and don't have a server, I recommend starting with Giscus or Twikoo (deployed via Vercel).

If you already have a server and your audience isn't purely programmers, look into Artalk.

If you don't want to mess around with comments right now, that's completely fine too. Focus on writing good posts first; you can always add comments once you have readers. The comment system is not the heart of a blog—the content is.

## Where Else Can You Place Links?

- Friends page (blogroll): Exchange links with bloggers writing about similar topics.
- GitHub Profile: Put your blog on your GitHub homepage.
- Video bios (Bilibili / YouTube / Xiaohongshu): Pair tutorial videos with your blog post links.
- Forum signatures (Linux DO, V2EX, etc.): Keep to community rules, don't spam.
- Open-source READMEs: If the project relates to your blog, include a link to the documentation.

By opening up more gateways to your site, more people will naturally find their way to it.

## Blog Analytics: Knowing If Anyone Has Visited

Once you've hooked up your domain and community portals, you might start wondering: is anyone actually reading my blog?

A few lightweight alternatives:

- **Umami**: [https://umami.is/](https://umami.is/). Can be self-hosted or used via the official free cloud version. Clean interface, and you control your data.
- **Cloudflare Web Analytics**: If you are already using Cloudflare, its built-in Web Analytics is free and requires no extra code—just view it directly in the dashboard.
- **Plausible**: [https://plausible.io/](https://plausible.io/). Primarily paid, but can be self-hosted.
- **No analytics at all**: That's fine too. A personal blog is not a commercial website—it can survive perfectly well without traffic charts.

My recommendation for now is to just use Cloudflare Web Analytics (since you're highly likely already connected to Cloudflare), and consider Umami down the road if you ever feel it's not enough.

Don't stare at the numbers every day. Writing things is infinitely more useful than watching stats.

## Finally

Don't rush to make a newly built blog perfect.

Use a free domain if it works, get Cloudflare resolution running first, apply to communities at your own pace, and add a comment system later when you feel like it.

What really matters is to keep writing.

Domains, ICP badges, blogrolls, "Travellings" buttons, and comment boxes are all just little decorations to make a blog look more like a "website." It's the posts that truly make it stand.
