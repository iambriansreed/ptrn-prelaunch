---
'@ptrn/web': patch
---

`ptrn-time-picker` with no value shows `--` in the hours, minutes and meridiem instead of 12:00 AM, which read as a chosen time, and nothing is selected in its popup. This changes what an empty picker shows. Typing a digit, A or P, or pressing an arrow key in an empty picker still starts a time, filling the other segments from 12:00 AM.
