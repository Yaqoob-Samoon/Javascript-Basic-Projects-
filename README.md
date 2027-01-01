# Yaqoob’s Arcade

[Open the Arcade](https://yaqoob-samoon.github.io/Javascript-Basic-Projects-/) · [Play Saanp](https://yaqoob-samoon.github.io/Javascript-Basic-Projects-/games/snake/) · [Play Zero Kaata](https://yaqoob-samoon.github.io/Javascript-Basic-Projects-/games/zero-kaata/) · [Play Pathar Kaghaz Qainchi](https://yaqoob-samoon.github.io/Javascript-Basic-Projects-/games/rock-paper-scissors/)

I made these projects between 2021 and 2024 while learning JavaScript from YouTube. When I came back to my Snake game in 2026, the Start and Pause buttons were still there. Neither worked.

I fixed both, added swipe controls and gave the snake mangoes to eat. Then I went through the rest of the folder. It now has three games, nine tools and two small experiments.

The homepage uses inline SVG drawings and Urdu game names. Everything runs in plain HTML, CSS and JavaScript. You can open `index.html` directly.

## Games

| | What it is | What I added in the rebuild |
|---|---|---|
| [**Saanp**](games/snake/) (snake) | Snake that eats mangoes | Start and Pause buttons that work (they did nothing before), levels that speed up, a no-walls mode, a key-press queue so quick turns don't kill you, swipe and on-screen controls for phones, a game-over screen instead of `alert()`, and sounds generated in code instead of 11 MB of mp3 files |
| [**Zero Kaata**](games/zero-kaata/) (tic tac toe) | Two players, or you against the computer | Draw detection (there wasn't any), a saved score, an easy computer and an unbeatable one using **minimax**, and a winning line drawn in SVG so it lines up on any screen size |
| [**Pathar Kaghaz Qainchi**](games/rock-paper-scissors/) (rock paper scissors) | First to 3 against the computer | Written from scratch (my old folder only had empty files). The "clever" computer counts your favourite move and plays the move that beats it |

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

## Effects

- [Typing text](effects/typing-text/) types and deletes phrases about me, and picks "a" or "an" correctly
- [Project cards](effects/project-cards/) is a swipeable slider of my GitHub projects. The old version crashed on `new swiper` (lowercase). I rewrote it with CSS scroll snap and plain JavaScript

## Things I learned doing the rebuild

- Using `requestAnimationFrame` with a time check to control a game's speed
- How minimax stops the computer from losing at tic-tac-toe
- `Intl.DateTimeFormat` for time zones, AM/PM and the Islamic (Umm al-Qura) calendar, with no library needed
- The monthly payment formula is `P × r × (1 + r)^n / ((1 + r)^n − 1)`
- Why `0.1 + 0.2 !== 0.3` in JavaScript, and how to round it for display
- Making sounds with the Web Audio API instead of loading files
- Shared CSS variables so 14 pages look like one site

## Run it locally

Open `index.html` in a browser. You can also run a local server with the command below.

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

<details>
<summary>Earlier design · December 2026</summary>

The previous version took its colours and borders from Pakistani truck art.

![Arcade homepage in 2026](docs/arcade.png)

<p>
  <img src="docs/saanp.png" width="49%" alt="Previous Saanp board" />
  <img src="docs/zero-kaata.png" width="49%" alt="Previous Zero Kaata board" />
</p>

![Previous loan calculator](docs/loan-calculator.png)

</details>

## Credits

The first versions of Snake and Tic Tac Toe followed **CodeWithHarry**'s videos, and the calculator followed **Web Dev Simplified**. The smaller projects came from other beginner JavaScript tutorials. The 2026 rebuild, its features and its design are my own.

The fonts are Bungee and Bungee Shade (David Jonathan Ross), Rubik and Noto Nastaliq Urdu, all under the SIL Open Font License.

Made by [Yaqoob Samoon](https://github.com/Yaqoob-Samoon), Karachi.
