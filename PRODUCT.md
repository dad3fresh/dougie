# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

People who have just met Dougie, usually on a phone, often while travelling and often not native English speakers. They arrive by scanning his QR code or typing the address, to find the selfie they took together or add theirs. Second: people who follow @dug3fresh and want to see who he has been meeting. Dougie himself runs the site from his phone.

## Product Purpose

A running wall of selfies with the people Dougie meets, wherever he is. It is not tied to a trip and has no end date. Success is a visitor following @dug3fresh on Instagram. Adding their own photo comes second.

## Positioning

Every photo is a real moment with a real person, and the people in them can add their own.

## Operating Context

- Dougie posts selfies at `/post`, checks in at `/checkin` or with an iOS shortcut, and approves visitors' photos at `/moderate`. Each action commits a JSON file to `main`, and the site redeploys.
- He shows the QR code to people on the street, so it has to be one tap away.
- He hands out die-cut stickers to people he meets.

## Capabilities and Constraints

- Static page, no build step or framework. Vercel functions in `api/`, images in Vercel Blob.
- `location.json` keeps its shape: `{ city, live, updated, liveLabel?, offLabel? }`. The phone shortcut rewrites the whole file and sends only the first three.
- Check-ins can be months apart, so the page must never present an old location as current.
- Visitors' photos appear only after approval.
- Copy carries no trip lengths, dates or destinations that expire.
- Photos of family and children stay in the feed as posted and are never featured in the opening section or the share image.

## Brand Commitments

- Name: Dougie Was Here. Handle: @dug3fresh.
- Voice: first person, raw, warm, talks like a friend. No slogans, no creator-speak. "Single dad", never "solo dad". Vietnamese diacritics are always kept.
- Separate from thefresh.life, which tells the story of the move to Đà Nẵng and has the email list. The two sites must not duplicate each other or look alike.

## Evidence on Hand

- Dougie's own selfies in `feed.json`, approved visitor photos in `wall.json`.
- No follower counts, testimonials or press. Do not invent any, or stories about the photos.

## Product Principles

1. The people in the photos are the content. Everything else stays out of their way.
2. It has to stay true when nobody updates it.
3. Phone first, one hand, on the street.
4. Dougie decides what gets featured. Nothing is promoted automatically.
