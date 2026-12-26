---
title: "How much will we have left by payday?"
description: "Why I started building Kanemori for my wife and me, and why the same purchase looks a lot more reasonable the day before my credit card bill comes out."
pubDate: 2026-12-26
topic: Life
lang: en
tags: [Kanemori, everyday-life, money, budgeting, life in Japan]
illustration: wallet
draft: false
---

I find it much easier to talk myself into buying something the day before my credit card bill comes out than the day after.

Which is a little odd, considering I already know how much the bill is going to be.

## Let me check my other account

Lately, I’ve been having a hard time keeping track of my own money.

I have more than one bank account. I use PayPay quite a bit, and I still pay for some things in cash. So if you ask me how much money I have right now, give me a minute. I need to open a few apps and find my wallet.

Then there’s the slightly more difficult question. How much of that money can I actually spend?

Say I open my banking app and see ¥50,000. There’s something I’ve been thinking about buying for ¥5,000. That seems reasonable enough.

Now suppose my credit card company is going to take ¥40,000 out of that account tomorrow.

Suddenly I’m spending half of what’s left.

I’d like to say I always do that little calculation before buying anything. Judging by how little I sometimes have left to put into savings at the end of the month, I probably don’t.

## The day before payday

The bank balance I’m most interested in is the one I’ll see the day before my next salary comes in.

I’d quite like to see it a month early.

So I started putting my bills into an Excel file. For each one, I wanted to know how much I had to pay, when the money would come out and which account it would come out of.

That last detail matters quite a bit. I can have enough money to pay the electricity bill and still need to make a trip to the ATM because some of it is in my wallet.

Once I’ve accounted for the bills, I can put aside what I expect us to spend on groceries, transport and the occasional meal out. If we stick roughly to that plan, how much should we have left to save by the time I get paid again?

That was the number I kept opening the spreadsheet to see.

## A spreadsheet for two

Excel worked reasonably well for me. I just got a little tired of going through the file every month to work out what I needed to carry over and what I needed to change.

Now that I’m married and my wife and I are trying to keep track of our money together, I’ve realised how much of the information in my spreadsheet is actually in my head.

Take something as ordinary as buying groceries. If my wife pays for them in cash and I pay for them with PayPay the next time, we’ve both spent part of the same grocery budget. I’d like either of us to be able to check how much we have left while we’re still at the supermarket.

Preferably without having to ask the other person to open Excel.

So I started building a little app for the two of us. I called it [**Kanemori**](https://kanemori.pages.dev/).

[![Kanemori shows ¥45,000 left in the food budget and ¥180,710 free to spend until payday.](/images/kanemori-dashboard-alokasi.jpg)](https://kanemori.pages.dev/)

*Kanemori with sample data. You can try it yourself under Pengaturan → Buka data contoh.*

The first number I look at is *Dana bebas*, roughly “money I’m free to spend”. In this example, there’s ¥348,010 across two bank accounts and PayPay. Of that, ¥79,300 will go towards bills and ¥43,000 is set aside for savings.

Then there’s the ¥45,000 under *Alokasi dana*. That’s our food budget for the next 30 days, or about ¥1,500 a day. It’s still sitting in the account, which is precisely why I’m so good at forgetting I’ve already made plans for it.

That leaves ¥180,710 until payday.

So at the supermarket, the number I’d want to check is the ¥45,000. If I’m looking at a ¥5,000 keyboard on the way home, it’s the ¥180,710.

I decided to use Cloudflare and Google Drive. It seemed a little silly to start paying for a server and a database just so I could add those two bills to Kanemori every month.

I almost put this post under Engineering. I’ll probably write about how the Google Drive part works another time. For now, the bit I’m interested in is what happens the next time I see something I’d like to buy for ¥5,000.

I might still buy it.

I’d just like to make that decision with tomorrow’s bank balance in front of me.
