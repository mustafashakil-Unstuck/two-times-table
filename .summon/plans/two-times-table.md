---
status: implemented
title: 2 Times Table page
---

1. **Create the times table display** in `src/components/TimesTable.tsx`.
   - It takes a number (2) and how many rows to show (1 to 12).
   - Each row reads like "2 × 3 = 6": the multiplier, the times sign, the 2, an equals sign and the answer, with the answer in a bold colour that stands out.
   - Rows alternate between two soft background colours so they are easy to read, and they sit in a centred card.
   - Expected outcome: a clean, readable list of the 2 times table from 2 × 1 = 2 up to 2 × 12 = 24.

2. **Add a "Hide answers" practice toggle** inside `src/components/TimesTable.tsx`.
   - A button above the table switches between showing and hiding every answer. Hidden answers show as "?".
   - Clicking a single hidden answer shows just that one, so kids can check themselves one row at a time.
   - Expected outcome: the table works both as a reference and as a simple self-quiz.

3. **Replace the placeholder home page** in `src/routes/index.tsx`.
   - Remove the "Getting your app ready..." message.
   - Show a large friendly heading "The 2 Times Table", a short subtitle ("Learn and practise your twos"), and the times table display from step 1 below it.
   - Use a warm, playful but tidy look (rounded card, large easy-to-read numbers) that works well on phones and desktops.
   - Expected outcome: opening the app shows the 2 times table straight away.

4. **Check the global styles** in `src/styles/global.css`.
   - Keep `@import "tailwindcss";` as the first line; add a pleasant page background colour only if needed.
   - Expected outcome: the page has a consistent background behind the card.

5. **Verify**
   - All 12 rows show with correct answers (2, 4, 6 … 24).
   - The hide/show toggle and tapping individual answers work.
   - The layout looks good on a narrow phone screen and on a wide screen.
