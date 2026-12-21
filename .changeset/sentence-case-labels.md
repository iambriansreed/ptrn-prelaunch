---
'@ptrn/react': patch
'@ptrn/web': patch
---

Built-in labels use sentence case, as the rest of the system does. Calendar's buttons are "Previous year", "Previous month", "Next month" and "Next year"; Carousel's are "Previous slide" and "Next slide"; the DatePicker popup is "Choose date"; the TimePicker toggle is "Open time picker" or "Close time picker"; and FileUpload's title is "Upload a file", "Upload files" or "Drag and drop". Tests that find these controls by name need the new casing.
