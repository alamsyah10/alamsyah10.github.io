---
title: "Who checks on Pingmori?"
description: "The optimization engine crashes. Five seconds later, the worker that’s supposed to tell me about it crashes too. What does Pingmori show me now?"
pubDate: 2026-12-24
topic: Engineering
lang: en
tags: [Pingmori, Python, FastAPI, monitoring, background jobs, worker, health checks]
illustration: computer
draft: false
---

*Engineering notes · 04*

Imagine I click **Generate schedule** at nine in the morning. I go and make a cup of coffee, come back, and the screen still says `running`.

Fair enough. Some schedules take a while.

Then I open Pingmori. It says `running` too. For a moment, I find that reassuring.

## Two workers, two very different jobs

In [my last note](/notes/healthy-api-stuck-job/), a worker stopped halfway through a CSV export. This time, let’s say I’m building an app that works out next week’s shifts for a shop.

The **optimization engine** works out who should work each shift. While it’s busy, it sends Pingmori a short message every ten seconds. That’s the job’s heartbeat.

**Pingmori’s worker** checks how long it’s been since the last heartbeat. I’ve asked it to flag the job if it goes quiet for 30 seconds.

Here’s what happens while I’m making coffee.

| Time | Optimization engine | Pingmori worker |
| --- | --- | --- |
| 09:00:00 | 🟢 Job queued | 🟢 Running |
| 09:00:04 | 🟢 Starts building the schedule | 🟢 Running |
| 09:00:14 | 🟢 Sends its last heartbeat | 🟢 Running |
| 09:00:15 | 🔴 Crashes | 🟢 Running |
| 09:00:20 | 🔴 Still down | 🔴 Finishes a check, then crashes |
| 09:00:44 | 🔴 Still down | 🔴 Still down |

At **09:00:44**, the job has been quiet for 30 seconds. On its next check, Pingmori’s worker would normally mark the job as `timed_out`.

There’s no next check.

That’s how I end up with two screens saying `running` and neither worker running.

There’s one more odd detail. If I check on Pingmori’s own worker at **09:00:44**, the API still tells me it’s ready. That answer changes six seconds later.

## Where do the extra six seconds come from?

Pingmori’s API is still up. If I call `/healthz`, it asks the database to run `SELECT 1`. The database can do that all day, even if the worker has gone home.

So I [added a second endpoint](https://github.com/alamsyah10/pingmori/pull/6), `/readyz`. Each time Pingmori’s worker finishes a round of checks, it saves the time. When I call `/readyz`, the API checks how old that result is.

I picked a default limit of 30 seconds here too. The bit that’s easy to miss is **when I start counting**.

- The engine last checked in at **09:00:14**. The job is overdue at **09:00:44**.
- Pingmori’s worker finished its last round at **09:00:20**. Its result becomes `stale` at **09:00:50**.

| Time | Age of the worker’s last result | `/healthz` | `/readyz` |
| --- | --- | --- | --- |
| 09:00:49 | 29 seconds | 200 OK | 200 OK |
| 09:00:50 | 30 seconds | 200 OK | 503 Service Unavailable |

My favourite part is that the row in the database is exactly the same both times.

I know the worker crashed because I made up the example. In practice, a few slow HTTP requests in a row could also keep it busy for 30 seconds. I’d check the logs before restarting anything.

## And who sends the email?

If I want an alert, I’ll need something outside Pingmori to check `/readyz`.

It would be quite convenient if Pingmori could just email me.

Unfortunately, I gave that job to the worker.