# Joyce Bessis: portfolio

Source of [joycebessis.com](https://joycebessis.com).  
HTML, CSS and JavaScript, no framework and no build step.

![Home page, with a blue planet](assets/readme-home.jpg)

## Projects

| Project | What it is | Tech |
| --- | --- | --- |
| **[Crash Finder](https://joycebessis.com/crash-finder.html)** | 1,000 AI chips stop together.<br>It finds the one that failed first, and shows the proof.<br>[User manual](docs/crash-finder/USER_MANUAL.md), [specification](docs/crash-finder/SPECIFICATION.md) | JavaScript, Python, RAG updated every day |
| **[Multilingual RAG](https://joycebessis.com/multilingual-rag.html)** | Answers from a company's documents in Hebrew, French and English, and shows the source.<br>[Code](https://github.com/jb6/multilingual-rag) | Python, FastAPI, search, LLM with checked sources |
| **Shami** | A car accident becomes a clear case, from the WhatsApp message to the receipt.<br>[Demo](https://joycebessis.com/shami.html), [how it’s built](https://joycebessis.com/shami.html#how-its-built), private code | Python, FastAPI, PostgreSQL, LLM with structured output |
| **[Health Research](https://joycebessis.com/health-research.html)** | Shows what the strongest health studies conclude, in three languages, with the link of each study. | JavaScript, Node.js, updated every day |
| **Magic Quest** | The school program becomes a game that finds each child's weak points.<br>[Demo](https://joycebessis.com/magic-quest.html), private code | JavaScript, no server |

## Crash Finder in short

When one AI chip fails, all the others wait for it, then complain.  
The logs are full of errors from chips that have no problem.  
Crash Finder reads the logs of all the machines, corrects their clocks, and finds the first failure.

![The wall of chips, with the first failure in red](assets/crash/wall-answer.webp)

- It knows the main error messages of NVIDIA, AMD, AWS Trainium, Intel Gaudi and PyTorch.
- It can watch a folder of logs in real time.
- Every day, it reads the official documents and the public issues again, and shows the right passage with its source.
- On 4,401 simulated crashes, it never accuses the wrong chip.  
  When a proof is missing, it says so.  
  It hasn't been tried on a real cluster yet.

## Run it on your computer

```
python -m http.server
```

Then open `http://localhost:8000`.
