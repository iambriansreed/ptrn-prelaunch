---
'@ptrn/react': patch
---

An empty `TimePicker` shows `--` placeholders in its hours, minutes and AM/PM segments instead of 12:00 AM, so an optional time nobody set no longer looks chosen. This changes existing behavior. Typing into an empty field works as before, ArrowUp on a placeholder starts at the first value (01, 00, AM) and ArrowDown at the last (12, 59, PM), and Backspace on the AM/PM segment clears the value as it does on the others.
