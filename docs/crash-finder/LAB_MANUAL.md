# Inside one chip: user manual

An AI chip crashed.  
You have a log, and you want to know what really happened.  
Crash Finder removes the wrong causes, one check at a time, until one is proved.

It runs in your browser.  
There is nothing to install, and your files are not sent anywhere.

## In one minute

1. Open [Crash Finder](https://joycebessis.com/crash-finder-one-chip.html).
2. Press **Find the cause**.
3. Look at the drawing of the machine.  
   The blue parts are still possible.  
   The red part is the problem.
4. Read the green box: it gives the cause, the team that should receive it, and the repair.

![The start page, with the three choices](../../assets/crash/manual-start.webp)

## Why a tool, and not only the log?

The last line of a log is often only the consequence.  
“Timeout after 30000 ms” means that the driver waited too long.  
It doesn’t say why.  
In this tool, seven different causes finish with the same line.

A good engineer doesn’t guess.  
He asks one question, removes the causes that don’t fit, and asks the next question.  
Crash Finder does the same thing.

## The three choices

| Choice | Use it when | You give | You get |
|---|---|---|---|
| **Try a simulated chip** | You want to see how it works | Nothing | A complete investigation |
| **Upload my log** | You have a real crash | A log file, or some lines | The cause, or the causes that remain |
| **Check my C code** | You want to find a mistake before the crash | A C or C++ file | The dangerous lines, and the repair |

## 1. Try a simulated chip

We break one thing inside a small model of a chip, and we hide it.  
The tool only gets the log.

1. Press **Find the cause**.  
   The tool reads one value at a time.  
   The wrong causes disappear from the drawing.
2. Read the answer.
3. Press **Repair it, and run again**.  
   Only this fault is repaired.  
   If the same work succeeds, the cause was right.
4. Press **Break something else** to try again.  
   You can also choose what to break in the list.

Sometimes it fails again after the repair.  
That is normal: two faults were hidden, one behind the other.

![The answer, with the problem in red](../../assets/crash/manual-answer.webp)

## 2. Upload my log

On the public site, no file is accepted.  
It works when you run the tool on your own computer.

1. Press **Upload my log**, then choose a file or drop it in the box.  
   You can also paste some lines.
2. The tool reads the whole file.  
   It shows the first line with a problem, and the lines around it.
3. Press **Start the checks**.  
   The tool asks one question.  
   It says where to look.
4. Read the value on your machine, and press the answer that matches.
5. If you can’t read a value, press **I can’t read it**.  
   The tool looks for another way.
6. If you made a mistake, press **Go back one step**.

![One question at a time, with the place to look](../../assets/crash/manual-question.webp)

**Before you reset the machine:** answer the questions first.  
A reset erases most of these values.

### What is a good log?

- A text file: `.log`, `.txt`, `.out`, `.csv` or `.json`, up to 50 MB.
- It starts before the problem, not after it.
- It has the time at the beginning of each line, if possible.

No log?  
Press **Take a sample of 1,200 lines**.

## 3. Check my C code

Some code compiles with no warning, and still puts the hardware in danger.  
In the first example, the program asks for 800 mV and the chip receives 43,690 mV.

1. Choose an example, or press **My own code** and give your file.
2. Press **Find the danger**.  
   The dangerous line is in red.
3. Read what can happen, and the repair.
4. For the examples, press **Repair it, and run again** to see the result and the test.

![The dangerous line in red](../../assets/crash/manual-code.webp)

If the tool finds nothing, this doesn’t prove that the code is good.  
It looks for 14 known mistakes only.

## How to read the answer

| What you see | What it means | What to do |
|---|---|---|
| Green box, **Proved** | One cause is left, and its own proof was read | Send it to the team, with the proof |
| Yellow box, **Not proved** | A value is missing | Read this value, or try the most likely cause in the lab |
| Yellow box, **Not a known failure** | No cause in the list explains all the values | Start with the last value: it is the strange one |

Next to the answer, there are four tabs:

- **How we know:** each value, and how many causes it removed.
- **Tests:** what to test so that this crash doesn’t come back.
- **AI prompt:** a text ready to copy into your AI assistant.  
  The log and the proof are already inside.
- **Log:** the lines that were read.

## The words

| Word | Simple meaning |
|---|---|
| **Board** | The physical card, with the chip, the power and the cooling |
| **Firmware** | The program that runs inside the card |
| **Driver** | The program in the computer, inside Linux, that sends the work to the card |
| **PCIe link** | The connection between the computer and the card |
| **Queue** | The list of work that waits for the chip |
| **DMA** | The engine that moves data without using the computer’s processor |
| **Interrupt** | The signal that the chip sends to say “I finished” |
| **SRAM, HBM** | The two memories of the chip: one small and fast, one very large |
| **Register** | A small box in the chip, where the software reads or writes a value |

## Private information

Your log and your code stay in your browser.  
In the prompt, the tool hides the IP addresses, the e-mail addresses and the machine numbers that start with `i-`.  
It can’t recognise every private word, so read the prompt before you send it.

## What it can’t do

- It hasn’t been tried on a real accelerator.  
  The simulated chip is a small model.
- It knows 18 causes.  
  A new kind of failure will be “not a known failure”.
- It doesn’t connect to your machine.  
  You read the values yourself.
- It doesn’t replace a compiler, a test or an engineer.

## Questions

**The page shows an old version.**  
Reload it with Cmd+Shift+R on a Mac, or Ctrl+Shift+R on Windows.

**My file is refused.**  
It is empty, too big, or not a text file.

**The tool says “What did you see?”**  
It found no known error word in your log.  
Choose the sentence that is closest to what happened.

For the technical details, read the [specification](LAB_SPECIFICATION.md).
