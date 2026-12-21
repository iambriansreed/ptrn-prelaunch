---
'@ptrn/react': patch
'@ptrn/web': patch
---

TimePicker no longer sends a key press back to the segment just left. A segment selected its text a moment after each key press even when focus had moved on, which pulled fast typing back into it.
