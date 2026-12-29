---
name: Dougie Was Here
description: Selfies stuck up like die-cut stickers on a painted green wall
colors:
  wall: "#12b873"
  ink: "#07150e"
  paper: "#ffffff"
  yellow: "#ffe11f"
  blue: "#1f35e0"
  pink: "#ff5cab"
  meta: "#2c5a43"
typography:
  display:
    fontFamily: "Dela Gothic One, Arial Black, sans-serif"
    fontSize: "clamp(40px, 13.6vw, 82px)"
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Dela Gothic One, Arial Black, sans-serif"
    fontSize: "clamp(32px, 8.4vw, 62px)"
    fontWeight: 400
    lineHeight: 1.06
    letterSpacing: "-0.015em"
  marker:
    fontFamily: "Sedgwick Ave Display, Comic Sans MS, cursive"
    fontSize: "30px"
    fontWeight: 400
    lineHeight: 1.1
  caption:
    fontFamily: "Sedgwick Ave, Comic Sans MS, cursive"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.25
  body:
    fontFamily: "Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 500
    lineHeight: 1.5
rounded:
  photo: "7px"
  sticker: "12px"
  button: "18px"
  dialog: "22px"
components:
  button-follow:
    backgroundColor: "{colors.yellow}"
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    padding: "12px 24px"
    height: "58px"
  button-add:
    backgroundColor: "{colors.pink}"
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    padding: "12px 24px"
    height: "58px"
  photo-sticker:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sticker}"
    padding: "7px 7px 0"
---

# Design System: Dougie Was Here

Covers the main page. The private pages (`/checkin`, `/post`, `/moderate`) still use their own black, pink and cyan interface.

## Overview
**Creative North Star: "The Sticker Wall"**

The page is a painted wall that Dougie's selfies get slapped on. It takes its form from the die-cut stickers he hands out: white edge, black lettering, slightly crooked, pressed flat. The wall is one loud flat colour so faces stand out against it.

**Key Characteristics:**
- One saturated green wall; cobalt marks the visitors' part
- White die-cut edge on every object
- Small tilts, soft contact shadows
- Marker handwriting for people and places only

## Colors
Flat vinyl colours on one painted ground. All text on green, yellow and pink is ink; text on cobalt is white.
### Primary
- **Tram Green** (#12b873): the wall, page ground, browser chrome colour.
- **Sticker Yellow** (#ffe11f): the follow button and the live dot.
### Secondary
- **Cobalt** (#1f35e0): the location sticker, the Wall of Fame section, form focus.
- **Hoodie Pink** (#ff5cab): add a photo, more photos, the QR sticker.
### Neutral
- **Ink** (#07150e): text and lettering. **Paper** (#ffffff): sticker edges and dialogs. **Meta Green** (#2c5a43): place and date on a photo sticker.
### Named Rules
**The One Yellow Rule.** Yellow is for following on Instagram, plus the live dot. Nothing else gets it.

## Typography
**Display:** Dela Gothic One. **Marker:** Sedgwick Ave Display for the city and short notes, Sedgwick Ave for captions. **Body:** Be Vietnam Pro. All include Vietnamese.
### Hierarchy
- **Display** (400, clamp(40px, 13.6vw, 82px); clamp(66px, 7.9vw, 108px) from 900px): the site name, with a 0.3em white contour behind it.
- **Headline** (400, clamp(32px, 8.4vw, 62px)): section headings.
- **Marker** (400, 30px; 44px on desktop; 24px and 30px when the city is over 18 characters).
- **Caption** (400, 18px; 21px from 700px): photo captions.
- **Body** (500 and 700, 17 to 20px): everything else.
### Named Rules
**The Handwriting Rule.** Marker faces are for what a person would write by hand: names, places, captions, short sticker notes. Never instructions or body text.

## Layout
Content is capped at 1320px with clamp(18px, 5vw, 64px) gutters. The photo grid is 2 columns, 3 from 700px and 4 from 1050px, with every second sticker dropped 22px. The opening splits into two overlapping columns at 900px, the Wall of Fame at 1000px.

## Elevation & Depth
Stickers lie almost flat on the wall.
**Shadow Vocabulary**
- **Stuck** (`0 1px 1px rgba(3,42,24,.4), 0 7px 16px rgba(3,42,24,.26)`): every sticker and button.
- **Lifted** (`0 2px 2px rgba(3,42,24,.3), 0 14px 26px rgba(3,42,24,.32)`): button hover.
### Named Rules
**The Die-Cut Rule.** Anything stuck to the wall has a white edge, a small tilt and a soft contact shadow. Text and links sit straight on the wall.

## Shapes
Rounded vinyl corners: 7px photos inside 12px stickers (9px and 15px on larger screens), 18px buttons, 22px dialogs, a full circle for QR only. A 3px dashed outline means an empty place for a photo.

## Components
- **Buttons:** 58px tall vinyl with a 5px white edge. Hover straightens and lifts; active presses flat; disabled fades to 60%. Focus is a 3px ink outline, yellow on cobalt.
- **Photo sticker:** 3:4 photo, handwritten caption, then place and date. Hover straightens it.
- **Location sticker:** a cobalt name tag. Top line says "Right now I'm in", "On the move from" or "Last seen in"; the city is handwritten on white; an optional note or date sits below.
- **QR sticker:** pink circle beside the follow button, floating bottom right once that scrolls away.
- **Inputs:** white, 2px outline, 12px corners, visible label above, cobalt focus.
- **Motion:** headline stickers are slapped on in sequence at load (0.5s, 85ms apart, `cubic-bezier(.16,1,.3,1)`). Off with reduced motion.

## Do's and Don'ts
### Do:
- **Do** keep stickers between 0.7 and 3 degrees of tilt in the photo grid and up to 8 degrees around the headline.
- **Do** use pink for adding a photo, opening more, and the QR sticker.
- **Do** pick headline photos by hand in `content.js`.
- **Do** test new faces with Đà Nẵng before using them.
### Don't:
- **Don't** use cream with black and red; that is thefresh.life.
- **Don't** bring back neon on black, glows or radar rings on the main page.
- **Don't** enlarge or feature a photo automatically.
- **Don't** cover faces with the headline or the location sticker.
