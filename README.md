this is a calculator that actively refuses to do math calculations, gaslights you about what buttons you pressed, and runs away from your mouse

### what is this & why did i make it?
it a cusrsed calculator that refuses to your math home by gaslighting you about what buttons you pressed and run away from mouse,unlike standard calculators that just sit there and give the right answer every single time without complaining. 

i built this calculator because i saw someone made a curse calculator that gives wrong answer all the time on the Phantom Hackclub Explore page and i fall in love with the idea.So i think of building this instead making same project as him.

### "features" i added
- **evasive `=` button:** hovering over equals triggers a 60% chance for it to teleport away from the cursor.
- **ergonomic keypad shuffling:** every few clicks, my script scrambles the CSS grid children so muscle memory becomes completely useless.
- **input gaslighting:** 25% of the time, clicking a number types `(n + 1) % 10` instead and asks *"You meant X, right?"*
- **sabotaged clear (`C`):** half the time, pressing clear concatenates `999` onto the equation instead of wiping the screen.
- **80085 mode & terrible math:** `1+1` evaluates to `11`, dividing by zero flips my entire UI upside down (`rotate(180deg)`), and normal equations randomly suffer from off-by-one errors or tell you to `"Ask Google"`.

---

## tech stack & how i built it

i built this with just vanila html,css and javascript:
- **CSS Grid & Transitions:** i used `grid-row: span 2` and `grid-column: span 2` for a classic keypad layout, which creates hilarious layout chaos when my `shuffleButtons()` function randomly re-appends DOM nodes into the grid.
- **DOM Manipulation & Math.random():** i gated almost every event listener behind probability thresholds so it's impossible to predict when the UI will betray you.
- **challenges i faced:** at first, the `=` button kept flying completely off-screen into the void when dodging. i fixed this by bounding `translate(x, y)` to `±70px` so it stays just within reach (barely).

## 🚀 run my project locally

no `npm install`, no build steps, no bundler headaches.

1. **clone my repo**
   ```bash
   git clone https://github.com/ranocodes/cursed-calculator
   cd cursed-calculator
   ```

2. **open it in your browser**
   - double-click `index.html`, **or**
   - spin up a quick local server:
     ```bash
     python3 -m http.server 8000
     ```
     then visit `http://localhost:8000`.

---

## Inspiration
i got inspriation form [Yousseif2824081](https://github.com/yousseif2824081/cursed-calculator). Here is his Phantom Poject [Link](https://phantom.hackclub.com/explore/5549)

## 🤖 ai disclosure
i used AI to brainstorm extra cursed edge cases