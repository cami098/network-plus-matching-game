# Network+ Matching Game

A self-contained study drill for **CompTIA Network+ N10-009**. Four matching modes, mobile-first responsive, no build step, no install.

## Modes

| Mode | What you practice |
|---|---|
| **Term ↔ Definition** | Core networking vocabulary (DHCP, NAT, VLAN, STP, BGP, FHRP, …) |
| **Port ↔ Protocol** | TCP/UDP port numbers — the part of the exam where memorization pays off |
| **OSI Layer ↔ Protocol/Device** | Which layer each device or protocol lives at |
| **Cable / Connector ↔ Use Case** | Copper, fiber, coax, transceivers, connector types |

Each round = 8 random pairs from that mode's bank. Tap a card on the left, then its match on the right.

## How to play

### On desktop
Double-click `index.html`. Done.

### On your phone
Two easy options:

1. **Local sync** — copy the folder to your phone (OneDrive, iCloud, AirDrop) and open `index.html` in mobile Safari / Chrome.
2. **GitHub Pages** (recommended for daily use):
   ```powershell
   cd "C:\Users\camil\Documents\Claude Code\Learning\network-plus-matching-game"
   git init
   git add .
   git commit -m "init: network+ matching game"
   gh repo create network-plus-matching-game --public --source=. --push
   gh repo edit --enable-pages --pages-branch main --pages-path /
   ```
   Then open `https://<your-username>.github.io/network-plus-matching-game/` on your phone and add to home screen.

## Files

```
network-plus-matching-game/
├── index.html       App shell + screens
├── styles.css       Mobile-first responsive styling
├── app.js           Game logic (tap-to-pair, scoring, localStorage)
├── data.js          N10-009 question bank
└── README.md
```

## Tweaking the bank

Edit `data.js` to add or remove items. Each mode is just an array of `[left, right]` pairs — add as many as you want. The game randomly picks 8 per round, so a larger bank means more variety.

## Scoring

- **Accuracy** = matches / attempts. A wrong pair counts as one attempt; the round ends when all 8 are matched.
- **Time** runs from first interaction to last match.
- **Personal best** per mode is saved to `localStorage`. Best is highest accuracy; ties break on fastest time.
- "Reset personal bests" on the home screen clears the saved record.

## Roadmap (if you want to extend)

- Spaced-repetition mode — weight selection toward items you've missed
- "Hard mode" — 12 pairs per round
- Wrong-answer review screen — show the correct pairings you missed
- Export progress as JSON for backup
