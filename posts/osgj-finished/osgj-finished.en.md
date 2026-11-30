---
title: "I Made a Puzzle Game Where You Peek into the Future and Rewrite the Outcome: Watchkeeper Is Playable Now"
published: 2026-11-30
created: 2026-11-30
updated: 2026-11-30
lastEdited: 2026-11-30
updateCount: 0
description: A retrospective and wrap-up on Watchkeeper. The game is finished and playable on GodotHub and itch.io.
image: ""
tags:
  - Game Dev
  - gamejam
category: Personal Log
draft: false
lang: en
translationKey: "posts/osgj-finished/osgj-finished"
alias: ""
---
Finally! Yours truly has finished another game!

It's really only been a few days since I wrote *[Watchkeeper Devlog 01: Keep the Present, Watch the Future](https://blog.sayori.org/posts/osgj-log-1/)*, though I certainly tinkered with quite a lot in the meantime, haha.

*Watchkeeper* (《守望》) is now officially out on GodotHub and itch.io!

If you're curious, feel free to give it a spin first. It's free and playable right in the browser.

- [GodotHub](https://godothub.com/zh/1535975/watchkeeper)
- [itch.io](https://amiya-desi.itch.io/watchkeeper)

So this time, let me introduce how *Watchkeeper* finally turned out, and do a bit of a retrospective and wrap-up on this Game Jam while I'm at it!

# The Final *Watchkeeper*

In its final form, *Watchkeeper* is a 2D side-scrolling pixel-art time-puzzle game.

You play as a girl carrying a lantern, exploring an ancient observatory and traveling back and forth between the sunset of the present and the moonlit night of the future.

You have two abilities: "Keep" (守) and "Watch" (望).

With "Watch," you can glimpse the future as it would naturally unfold from the present situation; with "Keep," you can preserve the current state of an object and carry it straight into the future.

Of course, ordinary actions you take in the present will also affect how the future plays out.

The whole game is centered around the Astral Clock in the main hall, which connects three major areas: the Water Vein, the Light Vein, and the Gear Vein.

You gradually figure out how time affects different things and use those rules to solve puzzles, ultimately getting the stalled Astral Clock running again.

As for why the Astral Clock needs to run again, and the story tucked away inside the game...

I'll leave that for players to discover on their own, hehe.

# Some Scrapped Ideas

If you read the previous devlog, you probably already know *Watchkeeper* went through quite a few twists and turns during development.

Aside from shifting from 3D to 2D, though, there were also a few mechanics we brainstormed early on that didn't make the final cut.

Right at the beginning, for instance, Qixian and I talked about an item called a "Time Anchor."

Normally, moving an object in the future won't change where it sits in the present.

A Time Anchor, however, would act as a special item that transmits physical interactions from the future back into the present.

Even if you changed the present so that the original future could no longer happen, the effect left behind by the Time Anchor would still remain.

A future that no longer exists, yet still exerts an influence on the present.

When we were discussing it back then, I actually liked the idea quite a lot.

In the end, though, we didn't put it in the game (lol).

Given the limited dev time, just getting the two core mechanics—"Keep" and "Watch"—into solid shape already took plenty of effort.

Besides, there seems to be a pretty long road between having an interesting mechanic and having an interesting game.

Maybe one day I'll dig these unused ideas back out and build something new with them.

# Making a Game with AI Again

For me personally, this Game Jam was also a test and a challenge.

Specifically: at the current level of AI technology, if I brainstorm, design, and build a game together with AI, just how far can we take it?

This time I mainly used ChatGPT (Qixian), Devin, and Codex to help with development.

From the initial concept to mechanic design, level planning, art assets, programming, and testing, AI had a hand in every stage.

And compared to my earlier attempts, the workflow this time felt much closer to an actual division of labor.

Still, even though today's AI can handle quite a lot, there were plenty of things I had to step in and deal with myself.

For example, with certain scene details, AI might go through several rounds of tweaks and still not quite match what I had in mind—sometimes it was much faster to just open Godot and adjust things myself.

I also had to constantly clarify what kind of result I was actually looking for.

A lot of the time, until I saw something running on screen, I didn't even know what I wanted myself. Only after building it and playing through it could I tell what felt off.

And then it was back to tweaking, playing, and tweaking some more (lol).

The character sprites and some environment assets in this game were also generated with AI image tools, then processed via scripts for pixelation, palette adjustments, alignment, and animation framing, while other contraptions and assets were drawn procedurally in code.

All the details on AI usage and asset sources are documented in the project itself.

Overall, I'm pretty happy with how making a game alongside AI turned out this time.

At the very least, we ended up with a complete, playable game instead of leaving yet another half-finished project behind.

# Thoughts on the Final Game

If I had to rate *Watchkeeper* myself...

I think it's a neat little game.

It came out fairly polished overall, and while the gameplay doesn't go super deep, it holds together nicely from start to finish.

For a Game Jam entry, I think it turned out pretty well.

Of course, with a longer dev cycle, we probably could've designed more interesting contraption combos, along with cleverer puzzles and exploration.

Some of the ideas we sketched out earlier might have actually made it in, too.

That said, if I have any major regret, it probably doesn't have much to do with *Watchkeeper* itself.

# A Style of My Own

I've realized that even now, I still haven't really developed a game-making style I can call my own.

Whenever I browse forums or check out work from other indie devs, I notice that the rising stars and veterans I admire almost always have a distinct personal touch.

With some of them, you only need a single glance at a screenshot to have a pretty good guess who made it.

The games I've made so far don't seem to have reached that point yet.

Maybe that also has something to do with my lack of art skills.

I can come up with mechanics I find interesting, and I can lean on AI to bring some of the visuals in my head to life.

When you put all those pieces together, though, they don't really coalesce into a style where someone can take one look and say, "Yep, the site admin made this."

Thinking about it carefully, though, quite a few of my past games have revolved around time, and I've always loved puzzles that subvert player expectations, along with all kinds of exploration and hidden secrets.

Maybe I already have fairly clear creative preferences—I just haven't found the right way to express them yet.

As for how a personal style actually takes shape, I don't have a clear answer right now.

Does it emerge naturally if you just keep making things? Or is it something you have to consciously study and cultivate?

That question is probably more than just a lingering regret from this Game Jam.

It's something I'll need to think long and hard about as I keep making games down the road.

# Closing Thoughts

In any case, that wraps up this Game Jam for me!

Going from an initial spark of an idea, to repeatedly scrapping earlier designs, to actually finishing a game and putting it out there for people to play is still a pretty rewarding feeling.

If you're interested, please do give *Watchkeeper* a try, and let me know if you have any thoughts or feedback!

Next up, it's time to move on to other projects—after all, yours truly still has a Steam game of my own to develop (lol).

So that's all for the *Watchkeeper* devlogs!

See you next time ❤
