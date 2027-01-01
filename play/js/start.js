// everything is loaded: make the banks of questions
localAll(LX);
localAll(LESSON);
buildBanks();
localAll(BANK);
oneRightAnswer();
// every new text of the page, in every window
if (CUR == "fr" && typeof inFrench == "function")
  new MutationObserver((list) => new Set(list.map((m) => m.target)).forEach((e) => e.id != "ar" && inFrench(e))).observe(
    document.body,
    {
      childList: true,
      subtree: true,
    },
  );
load();
who();
snd();
go(HOME);
