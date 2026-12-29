# Crash Finder: specification

Version 3.0, 29 December 2026. Author: Joyce Bessis.  
Status: working prototype.  
Real error messages and real documents, invented crashes.

## 1. The problem

In a big AI calculation, all the chips exchange their results at each step.  
If one chip stops, all the others wait.  
After a delay, often 10 minutes, each of them writes an error.

- Meta reports 419 unexpected stops in 54 days, on 16,384 chips ([source](https://arxiv.org/pdf/2407.21783)).
- PyTorch explains that the first chip that complains is rarely the guilty one ([source](https://pytorch.org/blog/flight-recorder/)).
- The clocks of the machines are different, so “the first line in the logs” can be false.

**The goal.**  
From the logs of all the machines, name the first chip that failed, with the proof.  
If the proof is missing, say which log to look for.

**The users.**  
The engineers on call for AI machines, and the driver, firmware and hardware teams who receive the problem after them.

## 2. The same problem at each maker

| Maker | What the log says | What the engineer must decide |
|---|---|---|
| NVIDIA | `Xid 79`, `Xid 48`, `Xid 74`, `Xid 94`, `Xid 95` | The link, the memory, or the chip at the other end? |
| AMD | `ring sdma0 timeout`, then `GPU reset begin` on several chips | Which one was first?<br>A reset can disturb the chips connected to it |
| AWS Trainium | `NEURON_HW_ERR=SRAM_UNCORRECTABLE_ERROR`, `missing collectives status` | Which worker has the hardware error, and which ones only wait? |
| Intel Gaudi | `RAZWI`, `heartbeat` | The firmware, or a wrong address from the program? |
| All | A false result, with no error | Which chip is wrong, when nobody says anything? |

## 3. How it works

1. **Read.**  
   Each line gives a time, a machine, a chip, and maybe a known error.  
   The PCIe address is changed into a chip number, when the log gives the list.
2. **Correct the clocks.**  
   The machines finish the same step together.  
   The difference between their times for the same steps is the difference between their clocks.  
   The tool takes the median.
3. **Sort the errors.**  
   Each known message is a *cause* (this chip has a problem), an *effect* (it waits, or it was reset because of another one), or *noise*.
4. **Find who is missing.**  
   The chips that wait write that they wait.  
   The one that never wrote it is the one they waited for.
5. **Compare the results.**  
   If the log has a fingerprint of the result at each step, a chip that is different from the majority is wrong, even with no error.
6. **Judge.**  
   Take the first cause.  
   Then check it with the other facts.

### When does it say “Found”?

All these conditions must be true:

- The clocks could be corrected.
- The error didn’t come after the others began to wait.
- The error came before the wait, or this chip is the only one that never complained.
- No machine is missing from the logs.
- This machine wasn’t already resetting.

If not, it says “Likely, not proved”.  
To say that the hardware is innocent, it also needs the kernel log of this machine, and a last message that shows what the program was doing.

## 4. The knowledge, updated every day (RAG)

RAG means: search the documents first, then answer from what was found, with the source.

```
Official documents + public issues
        | every day, at 04:17 UTC
        v
  update.py  ->  small passages  ->  knowledge.json
                                          |
  Crash found -> the question is written -> search -> 3 passages + similar issues
                                                              |
                                              shown with their source and date
                                                              |
                                              prompt for the AI, with [1] [2] [3]
```

| Step | Choice | Why |
|---|---|---|
| **Update** | GitHub Actions, every day, and by hand when needed | No server to pay for or to repair |
| **Sources** | 8 official documents of NVIDIA, AMD, AWS, Intel, Linux and PyTorch, and their public issues on GitHub | Public, and easy to check |
| **Passages** | About 75 words, never cut inside a sentence, with their title | Short enough to read, long enough to understand |
| **Search** | BM25, in the browser.<br>The maker of the chip counts more | Error codes are exact words.<br>BM25 finds “Xid 79”, and not only something similar |
| **Question** | Written by the tool, from the crash | The person has nothing to type |
| **Answer** | The first chip is found by rules.<br>The AI model only explains, from the passages | The same logs always give the same answer |

### Safety of the update

- If a source doesn’t answer, its previous passages stay, with their previous date.
- If a document changes its format and gives no passage, the previous version stays.
- After each update, 18 test questions run.  
  If less than 85% find the right document, the update is refused.
- Only public documents are read.  
  Nothing from the users goes into the knowledge.

### What is not automatic

The site has no AI model of its own: there is no server, and no secret key can be in a public page.  
The page writes the complete prompt, and the person uses their own assistant.  
In a company, the same prompt can go directly to an internal model.

A new error code in the documents can be found by the search.  
But the tool doesn’t decide alone that it is a cause: a person must add it to the list.

## 5. Real time

| Mode | How | Delay |
|---|---|---|
| Upload | The files are read once | Immediate |
| Watch a folder | The page reads the folder again and judges again when a file changes | 2 seconds |
| Not built yet | A small program on each machine sends the lines to one place | To decide |

The folder mode needs Chrome or Edge on a computer.  
It asks for permission to read, and never writes.

## 6. Results

Each crash was invented by the program, with a random chip and clocks up to 35 seconds wrong.

| Test | Crashes | Right chip | Right machine only | Likely, not proved | Accused by mistake |
|---|---|---|---|---|---|
| Five problems, three makers, 64 to 256 chips | 1,800 | 1,440, and the missing log named 360 times | 0 | 0 | 0 |
| One line in five lost | 600 | 446 | 67 | 87 | 0 |
| No kernel log at all | 600 | 200 | 0 | 400 | 0 |
| Kernel log of the guilty machine missing | 600 | 0 | 0 | 600 | 0 |
| Clocks that can’t be corrected | 600 | 0 | 0 | 600 | 0 |
| Two machines without log | 200 | 0 | 0 | 200 | 0 |

The first line was measured again on 29 December 2026, with three makers.  
The other lines come from the first version of the examples.

- Without the correction of the clocks, the first line in the logs shows the wrong chip in 87 crashes of 600.
- 1,024 chips and 660 KB of logs are read in less than 0.1 second.
- Search: 18 questions of 18 find the right document in the first 3 results.

**How to read these numbers.**  
The crashes and the rules were written by the same person.  
The numbers prove that the reasoning is correct and careful.  
They don’t prove that it works on a real cluster.  
For this, it must be tried on real logs with a known cause.

## 7. Files

| File | Role |
|---|---|
| `crash-finder.html` | The page |
| `assets/crash/wall.js`, `wall.css` | The wall of chips, the answer, the upload and the live folder |
| `assets/crash/replay.js` | The reading of the logs, the clocks, the rules and the examples |
| `assets/crash/search.js` | The search in the documents |
| `assets/crash/knowledge.json` | The passages and the public issues.<br>Written by the program, never by hand |
| `tools/crash-finder/update.py` | The daily update.<br>Python, no package to install |
| `tools/crash-finder/test_search.js` | The 18 test questions |
| `.github/workflows/knowledge.yml` | The daily schedule |

On your computer: `python -m http.server`, then open `http://localhost:8000/crash-finder.html`.

## 8. How to add an error

1. In `replay.js`, add a line in `SIGN`: the text to look for, cause or effect, the name in simple words, the action, the team, what to save, and the official page.
2. In `search.js`, add its question in `ASK`.
3. Add an example crash in `scene`, and run the tests again.

## 9. Privacy

- The logs are read in the browser.  
  The page doesn’t send them.
- The prompt hides the IP addresses, the e-mail addresses and the AWS machine numbers.  
  Read it before you send it: the tool can’t recognise every private word.

## 10. What comes next

1. Try it on real public crashes with a known cause, and publish the failures too.
2. Read the Flight Recorder files of PyTorch directly.
3. A small program that collects the evidence on each machine before the reset.
4. Compare the crashes over time: the same machine, the same cable, the same firmware version.

For what happens inside one chip, read the [other specification](LAB_SPECIFICATION.md).

## 11. Sources

- [NVIDIA, Xid errors](https://docs.nvidia.com/deploy/xid-errors/archive/index.html) and [GPU debug guidelines](https://docs.nvidia.com/deploy/gpu-debug-guidelines/latest/gpu-node-triage.html)
- [AMD, GPU reset behavior](https://rocm.docs.amd.com/projects/amdsmi/en/latest/conceptual/gpu-reset-behavior.html)
- [AWS Neuron, troubleshooting](https://awsdocs-neuron.readthedocs-hosted.com/en/latest/neuron-runtime/nrt-troubleshoot.html)
- [Intel, Gaudi forum](https://community.intel.com/t5/Intel-Gaudi-AI-Accelerator/Gaudi-2-device-acquisition-failure/td-p/1678208)
- [PyTorch, Flight Recorder](https://pytorch.org/blog/flight-recorder/)
- [Meta, the Llama 3 report](https://arxiv.org/pdf/2407.21783)
- [AWS, silent data corruption](https://aws.amazon.com/blogs/machine-learning/detecting-and-recovering-from-silent-data-corruption-on-amazon-sagemaker-hyperpod/)
