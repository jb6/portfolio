# Inside one chip: specification

Version 2.0, 29 December 2026. Author: Joyce Bessis.  
Status: working prototype, on a simulated chip.

## 1. Purpose

Find the cause of the crash of an AI accelerator from its log and a few values, with a written reason for each conclusion.

**The problem.**  
Different causes give the same last line in the log.  
A reset, often the first reaction, erases the evidence.  
The bug then goes to the wrong team.

**The users.**  
Firmware, driver and validation engineers, and the people on call for many machines.

**The goals.**

1. Name one cause only when it is proved.
2. Ask as few questions as possible.
3. Only read.  
   Never reset, write or update.
4. Say “I don’t know” when the values don’t fit.

**Out of scope.**  
Connecting to a machine, repairing it, and replacing a compiler or a debugger.

## 2. What goes in, what comes out

| Input | Format | Limit |
|---|---|---|
| Log | Text file, or pasted lines | 50 MB |
| Answers to the checks | One choice in a list, or “I can’t read it” | 15 checks |
| Code | C or C++ text file, or pasted code | 2 MB |

| Output | Content |
|---|---|
| Answer | Proved, not proved, or not a known failure |
| Reason | Each value, in order, with the number of causes that it removed |
| Owner | Silicon, board, firmware, driver or fleet team |
| Repair | One change only |
| Tests | Reproduce it, two tests of the same part, and the old tests again |
| Prompt | A text for an AI assistant, with the log and the proof |

## 3. How the investigation works

1. **Read the log.**  
   Search the text for the first known sign: timeout, transfer refused, device not found, device lost, memory error, or wrong result.  
   Some logs also give the last step, or the memory that failed.
2. **Remove.**  
   Each cause has a list of expected values.  
   If one value is different, the cause is removed.
3. **Choose the next check.**  
   For each check that is still possible, calculate how well it divides the causes that remain (Shannon entropy, with equal chances for each cause).  
   Take the best one.
4. **Repeat** until one cause is left, no cause is left, or no check can help.
5. **Ask for the proof.**  
   One cause left isn’t enough.  
   Its own proof must also be read.  
   If not, the answer stays “not proved”.

**Why rules, and not an AI model?**  
The same values always give the same answer, and each removed cause has a written reason.  
The AI model comes after, with the proof in its prompt.

**Limit of this method.**  
It supposes one fault at a time.  
When a second fault is hidden behind the first, the tool finds it after the first repair.

## 4. The 18 causes

| # | Cause | Part | First sign in the log | The checks that prove it | Team |
|---|---|---|---|---|---|
| 1 | A power rail is missing | Power and boot | The device isn’t found | The lowest voltage of the chip: no voltage at power-on | Board |
| 2 | The firmware didn’t start | Power and boot | The device isn’t found | How far the firmware started: stopped during the start | Firmware |
| 3 | The PCIe link never came up | PCIe link | The device isn’t found | The state of the PCIe link: it never came up | Board |
| 4 | The voltage fell under load | Power and boot | The device disappeared during the work | The lowest voltage of the chip: good at rest, too low during the calculation | Board |
| 5 | The PCIe link broke during the work | PCIe link | The device disappeared during the work | The state of the PCIe link: it was up, then it dropped; The lowest voltage of the chip: always correct | Board |
| 6 | The chip never saw the command | Commands | The driver waited, then stopped | Did the chip take the command: no, it never saw it | Driver |
| 7 | The chip received a bad memory address | Data transfer | A transfer was refused | The state of the data transfer: it refused the address; The order, as the chip read it: complete | Driver |
| 8 | The chip read the order before it was complete | Data transfer | A transfer was refused | The order, as the chip read it: address empty, but marked “ready” | Driver |
| 9 | The transfer engine is stuck | Data transfer | The driver waited, then stopped | The state of the data transfer: it started and never ended | Silicon |
| 10 | A core stopped in the middle | Calculation | The driver waited, then stopped | Is the calculation moving: no, it’s stopped; Where are the other chips: no other chip stopped first; The memory error counters: no error | Firmware |
| 11 | The chip is too hot, so it slowed down | Calculation | The driver waited, then stopped | The temperature: above the limit; Is the calculation moving: yes, slowly | Board |
| 12 | Another chip stopped first | Other chips | The driver waited, then stopped | Where are the other chips: another chip stopped first | Fleet |
| 13 | Memory error in the fast memory (SRAM) | Calculation | The chip reported a memory error | The memory error counters: error in the fast memory (SRAM) | Silicon |
| 14 | Memory error in the big memory (HBM) | Calculation | The chip reported a memory error | The memory error counters: error in the big memory (HBM) | Silicon |
| 15 | The “finished” signal was blocked | Signal | The driver waited, then stopped | The “finished” signal: sent, not received | Driver |
| 16 | The driver woke up the wrong command | Driver | The driver waited, then stopped | Who was woken up: command 41, the previous one | Driver |
| 17 | The CPU read old data | Driver | The result is false | The result that the CPU reads: different: the CPU has old data; The result inside the chip: correct | Driver |
| 18 | The chip calculated a false result | Calculation | The result is false | The result inside the chip: false; The result that the CPU reads: the same | Silicon |

## 5. The 15 checks

All the checks only read.

| # | Check | Where to read it | Possible values |
|---|---|---|---|
| 1 | The lowest voltage of the chip | Board controller (BMC), voltage history | Always correct / No voltage at power-on / Good at rest, too low during the calculation |
| 2 | How far the firmware started | Boot status, read by the board controller | Started / Stopped during the start / No answer |
| 3 | The state of the PCIe link | Link status on the computer’s side | Up / It never came up / It was up, then it dropped |
| 4 | The temperature | Sensor of the board | Normal / Above the limit |
| 5 | Did the chip take the command? | Compare the two indexes of the command queue | Yes / No, it never saw it / The chip doesn’t answer |
| 6 | The last step the chip finished | Status of command 42 in the chip | None / It read the command / It received the data / It finished the calculation / The chip doesn’t answer |
| 7 | Is the calculation moving? | Read the progress counter twice | Yes, slowly / No, it’s stopped / It’s finished / The chip doesn’t answer |
| 8 | The memory error counters | Counters of the two memories in the chip | No error / Error in the fast memory (SRAM) / Error in the big memory (HBM) / The chip doesn’t answer |
| 9 | The state of the data transfer | Status of the DMA engine, which moves the data | No error / It refused the address / It started and never ended / The chip doesn’t answer |
| 10 | The order, as the chip read it | Copy of the descriptor in the chip | Complete / Address empty, but marked “ready” / Nothing to read |
| 11 | Where are the other chips? | Compare the last step of each chip | No other chip stopped first / Another chip stopped first |
| 12 | The “finished” signal | Compare signals sent by the chip and received by the driver | Not sent / Sent, not received / Received / The chip doesn’t answer |
| 13 | Who was woken up? | Number of the command in the driver’s trace | Nobody / Command 42 / Command 41, the previous one |
| 14 | The result inside the chip | Compare it with the same calculation on a CPU | Correct / False / No result |
| 15 | The result that the CPU reads | Compare it with the chip’s memory | The same / Different: the CPU has old data / No result |

## 6. The simulated chip

The model follows one command, from the driver to the result: power, firmware, PCIe link, queue, transfer, calculation, signal, driver, result.

- A fault changes **one physical property** of the model, for example “the interrupt is closed” or “the voltage falls by 0.16 V under load”.
- The log and the 15 values are consequences of this property.  
  They aren’t written in advance.
- Small random messages are added to the log, such as a corrected PCIe error, to check that the tool isn’t distracted.
- Two faults are **not** in the list of the tool: a clock that is too slow, and a signal that was never sent.  
  The right answer is then “not a known failure”.

The detective never receives the name of the fault.

## 7. The 14 dangers in C and C++

The code is read as text, after the comments and the strings are removed.  
It isn’t compiled.

| # | Danger | Level | The repair |
|---|---|---|---|
| 1 | The chip can still write in memory that no longer belongs to this function | Dangerous | Before “return”, stop the transfer and wait until it has really stopped.<br>Or keep the buffer outside the function. |
| 2 | This loop can wait forever | Dangerous | Put a time limit, and read the error bit too. |
| 3 | The index goes one step too far | Dangerous | Use “>=” or “==” with the size, not “>”. |
| 4 | “Ready” is accepted before looking for an error | Dangerous | Check the error bit first. |
| 5 | The chip is told “go” before the order is complete | Dangerous | Write all the fields, then a memory barrier, then “ready”. |
| 6 | This line can erase events that nobody has read | To check | Write only the bit that you treated.<br>Check the rule of this register in its spec. |
| 7 | The compiler can ignore this change | To check | In C, use an atomic variable. “volatile” alone isn’t enough between two threads. |
| 8 | This function can sleep inside an interrupt | Dangerous | Only save the event, and do the work later in a thread. |
| 9 | Two places change the same counter | To check | Use an atomic operation, or block the interrupt during the change. |
| 10 | This time limit fails when the clock goes back to zero | To check | Write “now - start > limit”, with unsigned numbers. |
| 11 | The memory is given back while the chip can use it | Dangerous | Stop the transfer, wait for its end, then free. |
| 12 | This address is dead when the function ends | Dangerous | Let the caller give the memory, or allocate it. |
| 13 | A length that comes from the device is used without a check | Dangerous | Compare the length with the size of the buffer before the copy. |
| 14 | The memory is used without checking that it exists | To check | Check for NULL before the first use. |

The three examples were compiled with GCC 13.3, `-std=c11 -Wall -Wextra`, with no warning.  
They were run with a simulated device, before and after the repair.  
In two of them, the option `-O2` hides the mistake.

## 8. Results

| Test | Result |
|---|---|
| 18 causes × 30 runs, all the values available | 540 found out of 540, with 2.1 checks on average |
| The same, with one value in ten missing | 463 found, 77 “not proved”, 0 wrong accusation |
| The two unknown faults | “Not a known failure” |
| 14 code rules, on one bad and one good example each | 14 dangers found, no false alarm on the good code |

**How to read these numbers.**  
The model and the detective were written from the same knowledge.  
The numbers prove that the reasoning is correct.  
They don’t prove that it finds the cause on a real accelerator.  
For this, it must be tried on real logs with a known cause.

## 9. Files

| File | Role |
|---|---|
| `crash-finder-one-chip.html` | The page |
| `assets/crash/crash.css` | The design |
| `assets/crash/lab.js` | The screens, the files, the tests and the prompt |
| `assets/crash/detective.js` | The causes, the checks and the reasoning |
| `assets/crash/sim.js` | The simulated chip |
| `assets/crash/codecheck.js` | The 14 rules for C and C++ |
| `assets/crash/examples.js` | The three examples, with their real results |
| `assets/crash/data.js`, `finder.js`, `crash-finder-known-failures.html` | The longer list of 46 failures |

No framework, no server, no external library.  
To run it on your computer: download the repository, and open `crash-finder-one-chip.html`.

## 10. How to add a cause

1. In `detective.js`, add a line in `CAUSE`: name, part of the machine, first sign, expected value of each check, proof, team, explanation, repair, test, source.
2. In `sim.js`, add the fault in `FAULT`.  
   Change one property only.
3. Open the page.  
   The exam runs again by itself: the new cause must be found, and the wrong accusations must stay at 0.
4. If two causes always have the same values, add a check that separates them.

## 11. Privacy and safety

- Files are read in the browser.  
  The page doesn’t send them.
- The prompt hides IP addresses, e-mail addresses and machine numbers that start with `i-`.
- The prompt forbids the AI assistant to invent a register or a delay, and to reset or write without approval.

## 12. What would come next

1. Try it on real public crashes with a known cause, and publish the failures too.
2. Replace the general checks by the real registers of one chip, with its list of known mistakes (errata).
3. Read the values automatically, before the reset.
4. Group the crashes of many machines, to see if they share a board or a firmware version.

## 13. Sources

- [AWS Neuron, troubleshooting](https://awsdocs-neuron.readthedocs-hosted.com/en/latest/neuron-runtime/nrt-troubleshoot.html)
- [Linux, PCIe error reporting](https://docs.kernel.org/PCI/pcieaer-howto.html)
- [Linux, PCI error recovery](https://docs.kernel.org/PCI/pci-error-recovery.html)
- [Linux, DMA guide](https://docs.kernel.org/core-api/dma-api-howto.html)
- [Linux, device registers](https://docs.kernel.org/driver-api/device-io.html)
- [Linux, watchdog](https://docs.kernel.org/watchdog/watchdog-api.html)
- [Linux, interrupts](https://docs.kernel.org/core-api/genericirq.html)
- General engineering knowledge, where no public source is given
