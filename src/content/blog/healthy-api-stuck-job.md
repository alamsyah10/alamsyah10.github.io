---
title: "My API is healthy, but my background job is dead"
description: "A report worker dies halfway through an export. The API keeps returning 200 OK. What can I actually tell from the last event the job sent?"
pubDate: 2026-12-21
topic: Engineering
lang: en
tags: [Pingmori, Python, FastAPI, background jobs, monitoring, worker, heartbeat, timeout, debugging]
illustration: signal
draft: false
---

*Engineering notes · 03*

Imagine clicking **Export CSV**, getting a job ID back, and watching a little spinner for ten minutes.

You refresh the page. Still spinning.

You open the network tab. Every request to check the job status comes back with `200 OK`. The response body is always the same.

```json
{
  "job_id": "export-42",
  "status": "running"
}
```

Somewhere around the third refresh, I’d start wondering who last updated that field.

## What happened to export-42?

Here’s the failure I have in mind. The API puts a job on a queue. A worker picks it up, saves `running` to the database and starts building the file. Halfway through the export, the worker process gets killed.

The API can still read the database perfectly well. And every time I ask, it faithfully tells me the last thing the worker wrote.

The bit that bothers me is that the status looks just as fresh on the hundredth request as it did on the first.

So let’s give the job a clock.

## The last time I heard from it

In [Pingmori](/notes/why-i-started-building-pingmori/), I can send events for a particular run. For this example, I’ll give the report worker 30 seconds to pick up a job and ask it to send a heartbeat every 10 seconds while it works. I’ll allow up to 30 seconds of silence once it’s running.

Here’s what Pingmori would see if the worker died just after its first heartbeat.

| Time | What Pingmori receives |
| --- | --- |
| 09:00:00 | `queued` for `export-42` |
| 09:00:04 | `started` |
| 09:00:14 | `heartbeat` |
| 09:00:24 | Nothing |
| 09:00:34 | Still nothing |

At **09:00:44**, 30 seconds have passed since the last heartbeat. The next time Pingmori’s monitoring worker checks, it can mark the run as `timed_out` and open an incident.

That’s 44 seconds after the job was queued. I’m measuring the silence since the last event. A two-hour export can keep checking in every ten seconds and never hit this timeout.

If the only event had been `queued`, I’d start investigating much earlier, at **09:00:30**. I’d check whether anyone was consuming the queue before spending time debugging the CSV code.

There’s a catch with that two-hour export. A separate thread could keep sending heartbeats while the export itself is stuck on row 42. If I care about progress, I’d send a heartbeat after each batch of rows and allow enough time for a slow batch.

## Did the worker actually die?

I know the worker died because I wrote that into the example. If you’d only shown me the table, I couldn’t tell you. The worker could still be running and unable to reach Pingmori. It could even have finished writing the file and lost the final `completed` event.

That distinction matters if I’m about to click **Export CSV** again. I’d check whether the file already exists first. Now imagine the button says **Send invoices**.

It’s also why Pingmori can accept a late completion for a previously running job that timed out. If the job explicitly reported `failed`, that run is finished. A retry gets a new run ID.

## A small experiment

The [demo in the repository](https://github.com/alamsyah10/pingmori/blob/main/examples/demo.py) simulates three report runs. If you already have the local Docker Compose setup running, you can try it from the project directory.

```sh
docker compose exec api python -m examples.demo
```

Look for **Report generator** on the dashboard. One run completes, one reports a failure, and the third goes quiet after `started`. The demo uses a shorter timeout of 15 seconds, so give it that long plus a little time for the next monitoring check.

One detail I find a little funny is that the worker checking for timeouts belongs to Pingmori. It’s a different process from the report worker in my example. If Pingmori’s own worker stops, who notices?

That question has earned itself [a spot on my roadmap](https://github.com/alamsyah10/pingmori/blob/main/docs/ROADMAP.md).
