"use strict";
// Really compiled with GCC 13.3, -std=c11 -Wall -Wextra, no warning. The device around the code is simulated.
const CODE=[
 {
  "id": "dma",
  "t": "A voltage of 43,690 mV",
  "c": "int read_sensors(struct chip* c, uint8_t* out)\n{\n    uint8_t buf[64];\n\n    c->dma_addr = buf;\n    c->dma_len = sizeof(buf);\n    c->dma_start = 1;\n\n    if (wait_done(c, 10) != 0) {\n        return -1;\n    }\n    memcpy(out, buf, sizeof(buf));\n    return 0;\n}\n\nint set_voltage(struct chip* c, uint32_t mv)\n{\n    uint32_t request[16];\n\n    for (int i = 0; i < 16; i++) {\n        request[i] = mv;\n    }\n    chip_tick(c);\n    return send_voltage(c, request[0]);\n}\n",
  "f": "int read_sensors(struct chip* c, uint8_t* out)\n{\n    uint8_t buf[64];\n\n    c->dma_addr = buf;\n    c->dma_len = sizeof(buf);\n    c->dma_start = 1;\n\n    if (wait_done(c, 10) != 0) {\n        stop_dma(c);\n        return -1;\n    }\n    memcpy(out, buf, sizeof(buf));\n    return 0;\n}\n\nint set_voltage(struct chip* c, uint32_t mv)\n{\n    uint32_t request[16];\n\n    for (int i = 0; i < 16; i++) {\n        request[i] = mv;\n    }\n    chip_tick(c);\n    return send_voltage(c, request[0]);\n}\n",
  "ask": "Voltage asked: 800 mV",
  "bad": [
   "43,690 mV",
   "sent to the chip"
  ],
  "good": [
   "800 mV",
   "sent to the chip"
  ],
  "why": "The transfer ended after the timeout, and wrote in the memory of the next function.",
  "hid": "With the option -O2, the same program prints 800 mV. The mistake is still there, but it hides.",
  "tool": "AddressSanitizer finds it: “stack-use-after-return”.",
  "test": "void test_late_transfer(void)\n{\n    struct chip c = slow_chip();\n    uint8_t out[64];\n\n    assert(read_sensors(&c, out) == -1);\n    set_voltage(&c, 800);\n    assert(c.mv == 800);\n}\n",
  "tb": "Assertion “c.mv == 800” failed"
 },
 {
  "id": "wait",
  "t": "A machine that never answers",
  "c": "#define READY (1u << 0)\n#define FAULT (1u << 1)\n\nint start_chip(struct chip* c)\n{\n    c->reset = 0;\n\n    while ((c->status & READY) == 0) {\n    }\n    fan_start(c);\n    return 0;\n}\n",
  "f": "#define READY (1u << 0)\n#define FAULT (1u << 1)\n\nint start_chip(struct chip* c)\n{\n    c->reset = 0;\n\n    for (int i = 0; i < 1000; i++) {\n        if (c->status & FAULT) {\n            fan_start(c);\n            return -1;\n        }\n        if (c->status & READY) {\n            break;\n        }\n        if (i == 999) {\n            fan_start(c);\n            return -2;\n        }\n    }\n    fan_start(c);\n    return 0;\n}\n",
  "ask": "State of the chip: error",
  "bad": [
   "No answer",
   "and the fan never starts"
  ],
  "good": [
   "Error returned",
   "and the fan starts"
  ],
  "why": "The chip is broken, so “ready” never comes. The program stays in the loop. I stopped it after 2 seconds.",
  "hid": "The same with -O2.",
  "tool": "No memory checker sees it, because the memory is correct.",
  "test": "void test_broken_chip(void)\n{\n    struct chip c = { .status = FAULT };\n\n    alarm(2);\n    assert(start_chip(&c) != 0);\n}\n",
  "tb": "Stopped after 2 seconds"
 },
 {
  "id": "queue",
  "t": "The heat alarm is off",
  "c": "#define SIZE 8\n\nstruct board {\n    uint32_t queue[SIZE];\n    uint32_t max_temp;\n    uint32_t tail;\n};\n\nvoid add_event(struct board* b, uint32_t event)\n{\n    b->queue[b->tail] = event;\n    b->tail++;\n    if (b->tail > SIZE) {\n        b->tail = 0;\n    }\n}\n\nint too_hot(struct board* b, uint32_t temp)\n{\n    return temp > b->max_temp;\n}\n",
  "f": "#define SIZE 8\n\nstruct board {\n    uint32_t queue[SIZE];\n    uint32_t max_temp;\n    uint32_t tail;\n};\n\nvoid add_event(struct board* b, uint32_t event)\n{\n    b->queue[b->tail] = event;\n    b->tail++;\n    if (b->tail >= SIZE) {\n        b->tail = 0;\n    }\n}\n\nint too_hot(struct board* b, uint32_t temp)\n{\n    return temp > b->max_temp;\n}\n",
  "ask": "Temperature: 120 °C",
  "bad": [
   "Too hot? No",
   "the limit became 4,242 °C"
  ],
  "good": [
   "Too hot? Yes",
   "the limit is still 95 °C"
  ],
  "why": "The ninth event was written one place too far, exactly on the temperature limit.",
  "hid": "With the option -O2, this program still prints “yes”. The mistake is still there, but it hides.",
  "tool": "UndefinedBehaviorSanitizer finds it: “index 8 out of bounds”.",
  "test": "void test_full_queue(void)\n{\n    struct board b = { .max_temp = 95 };\n\n    for (int i = 0; i < 9; i++) {\n        add_event(&b, 4242);\n    }\n    assert(b.max_temp == 95);\n}\n",
  "tb": "Assertion “b.max_temp == 95” failed"
 }
];
