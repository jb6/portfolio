# Crash Finder: user manual

AI chips work together, by hundreds or by thousands.  
When one chip fails, all the others wait for it, then they all complain.  
You get thousands of error messages, and almost all of them come from chips that have no problem.

Crash Finder reads the logs of all the machines, and finds **the first chip that failed**.

It runs in your browser.  
There is nothing to install, and your files are not sent anywhere.

## In one minute

1. Open [Crash Finder](https://joycebessis.com/crash-finder.html).  
   An example starts by itself.
2. Look at the wall of chips.  
   Each square is one chip.
3. One square becomes red: this chip failed first.  
   The others stop, then they complain.
4. Read the box on the right: which chip, why, how we know, and what to do.

![The wall of chips, with the first failure in red](../../assets/crash/wall-answer.webp)

## The colors

| Color | Meaning |
|---|---|
| Blue | The chip works |
| Dark blue | It waits for another chip |
| Pale blue | It complains.<br>It writes an error, but it isn’t the cause |
| **Red** | It failed first |

Move the slider to go back in time.  
**0 s** is the moment of the first failure.

## The examples

Open an incident in the list on the left.  
You can also change the chips of the cluster: NVIDIA, AMD or AWS Trainium.

| The AI program that stopped | What really happened | What the tool concludes |
|---|---|---|
| **Language model** | One chip doesn’t answer any more | 63 chips complain, but only this one failed |
| **Image model** | The memory of one chip gives a bad value | The memory failed. NVIDIA, AMD and AWS write it differently |
| **Weather forecast** | One chip calculates wrong, and says nothing | One result is different from all the others: this chip is wrong |
| **Video model** | One program is stuck, and its chip is good | The chip is good: look at the program |
| **Protein search** | The guilty machine is silent | Not proved: the log of this machine is missing |

With AMD, the reset of one chip also stops the chips connected to it.  
The second error is only a consequence.

Press **1,024 chips** to see the same crash in a big group.

## Use your own logs

On the public site, this button is grey.  
It works when you run the tool on your own computer.

1. Collect the log of **each** machine.  
   Include the kernel log: `journalctl -k -o short-iso-precise > node01.log`
2. Press **Upload my logs**, and choose all the files together.  
   You can also drop them on the page.
3. Read the answer.

For a better answer:

- One file for each machine, with the name of the machine.
- Start ten minutes before the crash.
- Add the log of the training job.  
  The tool uses its steps to correct the clocks, because the clocks of the machines are never exactly the same.

## Watch in real time

On the public site, this button is grey.  
It works when you run the tool on your own computer.

With Chrome or Edge on a computer:

1. Press **Watch a folder, live**, and choose the folder where your logs arrive.
2. Leave the page open.  
   It reads the folder again every 2 seconds.
3. When a chip fails, the answer appears by itself.

The button isn’t there in the other browsers.

## How to read the answer

| What you see | What it means |
|---|---|
| **Found** | At least two facts agree.<br>For example: the first error, and the only chip that never complained |
| **Likely, not proved** | The tool has an idea, but a proof is missing.<br>It says which one |
| **Found, and it isn’t the hardware** | The chip is good.<br>Look at the program |
| **Not found yet** | A log is missing.<br>The tool says which one |

Always look at **Save before a reset** first.  
A reset erases the evidence.

## What the makers say

Under the answer, the tool shows what it found for this crash:

- **Official documents:** the closest passages, with their link and the date of the last reading.
- **Same problem elsewhere:** public reports from people who had a similar error.  
  This isn’t a proof.
- **Prompt for an AI:** a text to copy into your AI assistant.  
  The facts and the documents are already inside, and the AI must give its sources.
- **The log:** the important line, and the lines around it.

The documents are read again every day.  
The date is next to the green point.

## Go deeper

When you know which chip failed, open [Inside one chip](https://joycebessis.com/crash-finder-one-chip.html) to find which part of it.  
It has its own [manual](LAB_MANUAL.md).

## The words

| Word | Simple meaning |
|---|---|
| **Machine, or node** | One computer, often with 8 AI chips |
| **Rank** | The number of a chip in the whole group |
| **Kernel log** | The diary of Linux.<br>The hardware errors are there |
| **Driver** | The program in Linux that talks to the chip |
| **PCIe** | The connection between the computer and the chip |
| **NVLink, XGMI** | The fast connections between the chips |
| **Collective** | The moment when all the chips exchange their results.<br>All of them must be there |
| **Xid** | The error number of NVIDIA |

## What it can’t do

- It hasn’t been tried on a real cluster.  
  The example crashes are invented, with real error messages.
- It knows the main messages of NVIDIA, AMD, AWS and Intel, and not all of them.
- It doesn’t repair and doesn’t reset anything.

For the technical details, read the [specification](SPECIFICATION.md).
