# Yaqoob's Arcade

**Play it:** https://yaqoob-samoon.github.io/Javascript-Basic-Projects-/

Small JavaScript games and tools. I first wrote them between 2021 and 2024, following YouTube tutorials while I learned the language. In 2026 I went back to them with what I know now: I fixed the bugs, wrote new features, and rebuilt every one in a single style of my own, based on Pakistani truck art.

No frameworks and no build step: each project is plain HTML, CSS and JavaScript that you can open in a browser.

![The arcade home page](docs/arcade.png)

## Games

| | What it is | What I added in the rebuild |
|---|---|---|
| [**Saanp**](games/snake/) (snake) | Snake that eats mangoes | Start and Pause buttons that work (they did nothing before), levels that speed up, a no-walls mode, a key-press queue so quick turns don't kill you, swipe and on-screen controls for phones, a game-over screen instead of `alert()`, and sounds generated in code instead of 11 MB of mp3 files |
| [**Zero Kaata**](games/zero-kaata/) (tic tac toe) | Two players, or you against the computer | Draw detection (there wasn't any), a saved score, an easy computer and an unbeatable one using **minimax**, and a winning line drawn in SVG so it lines up on any screen size |
| [**Pathar Kaghaz Qainchi**](games/rock-paper-scissors/) (rock paper scissors) | First to 3 against the computer | Written from scratch (my old folder only had empty files). The "clever" computer counts your favourite move and plays the move that beats it |

<p>
  <img src="docs/saanp.png" width="49%" alt="Saanp in play" />
  <img src="docs/zero-kaata.png" width="49%" alt="Zero Kaata after X wins" />
</p>

## Tools

| | What I changed |
|---|---|
| [Calculator](tools/calculator/) | Keyboard support, `%` and `±`, a "can't divide by 0" message, and rounding so `0.1 + 0.2` shows `0.3` |
| [Loan calculator](tools/loan-calculator/) | Was using the wrong formula. Now it uses the reducing-balance (EMI) formula banks use, in rupees with lakh grouping (Rs 15,00,000), and shows the total interest |
| [Digital clock](tools/digital-clock/) | Fixed 12 noon showing as AM. Karachi time, a 12/24-hour switch, and other cities you can add |
| [Calendar](tools/calendar/) | Was only today's date on a card. Now a full month you can move through, with the Hijri date of every day |
| [Character counter](tools/character-counter/) | Counted wrong when you pasted text. Now counts words and reading time, with limits for X, SMS and LinkedIn |
| [Tally counter](tools/tally-counter/) | Step size, a target with a progress bar, keyboard keys, and it remembers the count |
| [Colour palette](tools/colour-palette/) | Colours that go together, text that stays readable on light colours, click to copy, lock the ones you like |
| [Traffic signal](tools/traffic-light/) | A real countdown with different times per light, and a button to cross |
| [Dark mode toggle](tools/dark-mode-toggle/) | Starts from your device's setting and remembers your choice |

![Loan calculator](docs/loan-calculator.png)

## Effects

- [Typing text](effects/typing-text/): types and deletes phrases about me, and picks "a" or "an" correctly
- [Project cards](effects/project-cards/): a swipeable slider of my GitHub projects. The old version crashed on `new swiper` (lowercase); this one has no library, just CSS scroll-snap and my own JavaScript

## Things I learned doing the rebuild

- Using `requestAnimationFrame` with a time check to control a game's speed
- The minimax algorithm, and why an unbeaten tic tac toe player always ends in a draw
- `Intl.DateTimeFormat` for time zones, AM/PM and the Islamic (Umm al-Qura) calendar, with no library needed
- The EMI formula: `P × r × (1 + r)^n / ((1 + r)^n − 1)`
- Why `0.1 + 0.2 !== 0.3` in JavaScript, and how to round it for display
- Making sounds with the Web Audio API instead of loading files
- Shared CSS variables so 14 pages look like one site

## Run it locally

Open `index.html` in a browser. Or, to serve it the way GitHub Pages does:

```bash
npx serve .
```

## Folder layout

```
index.html        the arcade home page
assets/           shared theme, fonts, sound helper
games/            snake, zero-kaata, rock-paper-scissors
tools/            the 9 tools
effects/          typing-text, project-cards
ksj-website/      an older site I made for the Kutchi Soomra Jamat (archived)
```

## Credits

The first versions of Snake and Tic Tac Toe followed **CodeWithHarry**'s videos, and the calculator followed **Web Dev Simplified**. The smaller projects came from other beginner JavaScript tutorials. The 2026 rebuild, its features and its design are my own.

Fonts: Bungee and Bungee Shade (David Jonathan Ross), Rubik and Noto Nastaliq Urdu, all under the SIL Open Font License.

Made by [Yaqoob Samoon](https://github.com/Yaqoob-Samoon), Karachi.
