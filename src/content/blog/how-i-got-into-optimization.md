---
title: "How I ended up working on optimization problems as a software engineer"
description: "I joined a programming club at university for the fun of solving problems. Years later, I found myself trying to give two people a fair weekend at work."
pubDate: 2026-12-19
topic: Engineering
lang: en
tags: [competitive programming, backend, optimization, scheduling, Python, OR-Tools, CP-SAT, QUBO]
illustration: calendar
draft: false
---

*Engineering notes · 01*

Back at Universitas Gadjah Mada, I joined the competitive programming club. I’ll be honest, I wasn’t particularly good at it. I still loved the contests.

Sometimes my favourite part came after the timer ran out. I could finally look at how someone else had solved a problem I’d spent ages staring at and think, *Wait, you can do that?*

I especially liked the problems where a tiny change in how you looked at them made a huge difference. You could spend an hour trying to make your code faster, only to realise you could skip most of the work altogether.

I didn’t expect to get paid to think about anything quite like that.

## How I got from APIs to shift schedules

Early in my career, I spent a lot of time building web applications. I worked with Java and Spring Boot, and later with Python and FastAPI. If you’d asked me what kind of engineer I wanted to be, I probably would’ve just said “backend”.

Then I joined a company in Japan that works on mathematical optimization. I was still building APIs, writing queries and debugging Python. The difference was what happened between someone sending a request and getting their result.

In one project, that result was a work schedule for an entire store.

I knew how to store a shift schedule in a database and display it on a screen. How was I supposed to decide whose name went in each cell?

## Two people and a weekend

Here’s a tiny version of the kind of question I mean. Imagine a shop with two employees. One person opens the shop and the other closes it. Both work on Saturday and Sunday.

| Day | Opens at 8 am | Closes at 10 pm |
| --- | --- | --- |
| Saturday | Aki | Ren |
| Sunday | Aki | Ren |

They have the same number of shifts. Ren gets both late nights, though. If I want to split the closing shifts evenly, I can swap them on Sunday.

| Day | Opens at 8 am | Closes at 10 pm |
| --- | --- | --- |
| Saturday | Aki | Ren |
| Sunday | Ren | Aki |

Now Ren finishes at ten on Saturday night and has to be back at eight the next morning. I’ve made the schedule fairer by one measure and possibly made Ren’s weekend worse.

Say the shop requires at least eleven hours between shifts. With just these two people, whoever closes on Saturday can’t open on Sunday. That leaves the same person closing both nights.

At this point, I’d want to ask the manager a question I hadn’t thought about at the start.

*Could we balance closing shifts over two weekends instead?*

If Aki closes both nights next weekend, they each get two late shifts across the fortnight. The eleven-hour rest rule stays exactly the same. All I changed was the period over which I counted.

## The part I keep coming back to

When I use the CP-SAT solver in OR-Tools, I have to make those decisions explicit. In this little example I’d rule out any pair of shifts that leaves too little rest. Then I’d ask the solver to make the difference between Aki’s and Ren’s closing counts as small as possible over the two weekends.

In a programming contest, I could usually go back to the problem statement to check what counted as a valid answer. At work, sometimes I get to help write that part. I think that’s what I enjoy most about it.

I’m keeping the longer, more technical experiments in my [optimization portfolio](https://alamsyah10.github.io/optimization-portfolio/).

On another project, the team used a QUBO model to schedule jobs on factory machines. I worked on the backend that let users upload their data, start a job, check its status and download the finished schedule.

That left me with a familiar backend question. If a calculation takes long enough to run in the background, how do I know it’s still doing anything?

That question is a good place to start [the story of Pingmori](/notes/why-i-started-building-pingmori/).
