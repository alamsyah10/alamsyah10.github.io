---
title: "Why I started building Pingmori"
description: "If tonight’s backup never starts, which line of code is going to tell me about it?"
pubDate: 2026-12-20
topic: Engineering
lang: en
tags: [Pingmori, side project, Python, FastAPI, monitoring, cron, heartbeats, background jobs]
illustration: computer
draft: false
---

*Engineering notes · 02*

If I write a Python script to back up a database every night, I can wrap the interesting part in a `try` block and send myself a message if something goes wrong.

```python
try:
    create_backup()
except Exception as exc:
    notify_me(exc)
    raise
```

There’s a problem with this plan. Who sends me a message if the script never starts?

I like this example because I can spend all afternoon improving the error handling and still wake up tomorrow with no backup and no messages.

## A small project I’d actually use

A lot of my work involves APIs that hand off a calculation to a background worker. I’ve written both sides of that handoff. It’s made me quite interested in what happens during the long stretches when an application has nothing to say.

I also wanted to build something of my own. Something small enough that I could get a first version working in my spare time and useful enough that I’d want to keep working on it afterwards.

That’s how I ended up building [Pingmori](https://github.com/alamsyah10/pingmori).

For the backup example, I wanted to be able to tell another process, “You should hear from this script once a day. If it’s late, give it a little extra time. Then let me know.”

Once I’ve set up a heartbeat monitor and initialised the Python SDK as `pulse`, I only need two lines in the script.

```python
create_backup()
pulse.heartbeat()
```

I put the heartbeat **after** the backup on purpose. Move it up one line and I’ve told Pingmori that the script started. I could still end up with an empty backup folder.

Even here I’m making an assumption. If `create_backup()` just submits a request to another service and returns, I’ve made the same mistake one step further down the line.

## What I wanted to see on one screen

When I open Pingmori, I want to be able to answer three questions without digging through logs first.

- Can I reach the API right now?
- When did the nightly backup last check in?
- What happened to the particular job I submitted ten minutes ago?

That last question is why I added job tracking. If I submit three jobs and two finish, the latest successful run can look very reassuring. It might also be completely unrelated to the one I’m waiting for.

## Keeping it small

For now, Pingmori is a local MVP. I’m using FastAPI, SQLAlchemy, a separate monitoring worker and a small Python SDK. I can run it with SQLite while I’m developing or use PostgreSQL with Docker Compose.

One decision I’m still thinking about is what the SDK should do if Pingmori itself is unavailable. Right now, if sending an event fails with an HTTP error, the SDK logs a warning and lets the application carry on.

I’m happy for a backup to finish even if my monitoring tool is having a bad day. The awkward part is that I might get an alert about a missed heartbeat while a perfectly good backup is sitting right there on disk.

That’s the kind of detail that keeps me coming back to this project. Two lines of Python and I’m already wondering what I can honestly tell someone when a signal goes missing.

[Next up — My API is healthy, but my background job is dead](/notes/healthy-api-stuck-job/)
