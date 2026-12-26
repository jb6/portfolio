# Joyce Bessis: portfolio

Source of [joycebessis.com](https://joycebessis.com). Plain HTML, CSS and JavaScript, no build step.

## Main project: Shami

One case per damaged vehicle, from the client's first WhatsApp message to the closed report, for car damage assessors.

**[Try the live demo](https://joycebessis.com/shami-demo.html)** (WhatsApp, office dashboard and field app, sample data) · **[Read the case study](https://joycebessis.com/shami.html)**

![Office dashboard of the running system, sample data](assets/shami-dashboard.jpg)

| Part | State |
| --- | --- |
| WhatsApp engine | Runs in a simulator, in Hebrew: 16 explicit states, 89 automated tests on the whole backend |
| Office dashboard | Runs with demo data: 8 work queues, case page, status actions, history. Notes and editing are next |
| Field app for the assessor | Designed, not coded yet |

**Backend:** Python, FastAPI, PostgreSQL. The code is private. The demo page is a small JavaScript copy of the flow.

### Engineering decisions

- **Code drives the conversation, not the AI.** The AI fills a fixed form; an unknown value is refused, and simple rules take over after 8 seconds.
- **The same message can arrive twice.** A unique event ID in the database stops duplicates, and the retry gets the first answer.
- **A case number is not a permission.** The server checks that the case belongs to the sender.
- **The AI never produces a date.** It can say "yesterday"; the code calculates the date from the time of the message.

## Other projects

- [multilingual-rag](https://github.com/jb6/multilingual-rag): questions in Hebrew, French or English over documents in three languages, with an evaluation set.
- [shami-documents](https://github.com/jb6/shami-documents): fee statements and receipts from a photo of the registration, used by an office.

## Site notes: add a song
1. Put the audio file in `assets/audio/`.
2. Put the cover image in `assets/covers/`.
3. Add one item to `music-data.js`:

```js
{
  title: "Two Shadows",
  file: "assets/audio/two-shadows.mp3",
  cover: "assets/covers/two-shadows.jpg",
  description: "Original composition · AI-assisted production",
  tags: ["Songwriting", "AI Music"]
}
```

The Creative Lab page renders the cover and audio player automatically.

The site is `noindex` while under review.
