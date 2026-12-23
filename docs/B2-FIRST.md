# B2 First: audit, architecture and plan

Reference: *B2 First Handbook for teachers*, Cambridge, September 2026 edition (V7).

## 1. Audit of the section (before the expansion)

**What was there.** 39 separate tasks, three for each of the 13 written and listening parts. There were no complete simulations: no page put the parts together, and there was no timer, no total mark and no Speaking. The three tasks per part are now assembled into Mock Examinations 1–3, and are still available one by one at the same addresses.

**What works well.** Correct number of questions and options in every part; original texts; an explanation for every answer; listening scripts with several voices, two plays, transcript after checking, and the exact words that give each answer; writing models with comments; consistent design; Italian interface.

**Compared with the exam**

| Point | Exam | Section before |
|---|---|---|
| Speaking | 4 parts | missing |
| Part 4 marks | 2 for each sentence (two halves) | 1 |
| Parts 5 and 6 marks | 2 for each question | 1 |
| Length of the texts, Parts 5–7 | roughly 500–650 words | 330–520 |
| Writing Part 2 | article, email/letter, report, review | the description also said "story" (corrected) |
| Listening Part 1 | each extract is played twice in a row | the whole recording is played twice |
| Listening speakers | adults and young people | nearly all teenagers ("for Schools" style) |

**A note on the brief.** It describes Part 6 as six missing *paragraphs*. In B2 First six *sentences* are removed (handbook, pp. 7 and 15); paragraphs are removed in C1 Advanced. The tasks follow the handbook.

## 2. Corrections made to the earlier tasks (approved on 23 December 2026)

| Task | Problem | Correction |
|---|---|---|
| Microadventures (Part 1), gap 2 | *might include catching a train* is correct English; the explanation says that *include* takes only a noun | replace *include* with *insist* and rewrite the explanation |
| Microadventures, gap 8 | *can't wait to go out again* is possible | replace *go* and *move* with *leave* and *lead* |
| Board games are back (Part 1), gap 8 | *but* also fits (*Time flies…, but it’s never too late…*) | new options: *and, or, unless, until* |
| Street food (Part 2), gap 3 | *more popular than before* is also correct | accept *before* |
| Key word transformations 1, no. 2 | *reminded me not to forget* is correct | add it |
| Key word transformations 1, no. 3 | *had no need to buy* is correct | add it |
| Key word transformations 2, no. 2 | *should have remembered to bring* is correct | add it |
| Key word transformations 2, no. 3 | *I got my bike stolen* is unusual with this meaning | key word HAD: *had my bike stolen* |
| Six Writing models | the comment says "About 170 / 180 words", the texts have 145–160 | correct the numbers |
| PDF Worksheet Builder | multiple-choice options are printed in the order of the data: in the earlier Part 1 and Listening tasks the answer is **always A** | shuffle the options in `adapters.js` (pass an id to `mc`), for every level |

## 3. Architecture

Six areas at `#b2`: Complete Mock Examinations, Reading (Parts 5–7), Use of English (Parts 1–4), Writing, Listening, Speaking. Every practice list is ordered by stage and can be filtered. The strategy of each part opens above its tasks.
Marks follow the handbook: Reading = Parts 1, 5, 6, 7 (42 marks), Use of English = Parts 2, 3, 4 (28), Writing 40, Listening 30. Results are never presented as Cambridge scores.

## 4. Contents (23 December 2026)

| | |
|---|---|
| Complete mock examinations | 10. Numbers 1–3 use the earlier tasks; 4–10 are new |
| Tasks for each part, also usable on their own | Parts 1–3: 11 each · Part 4: 12 · Parts 5–7: 10 each · Essay: 10 · Writing Part 2: 30 · Listening: 10 for each part · Speaking: 10 for each part |
| Stages | every task is Foundation, Intermediate or Advanced; the examinations become harder from 8 to 10 |
| Photographs of Speaking Part 2 | 40, from Wikimedia Commons with free licences; authors and licences in `data/b2-photo-credits.js`, printed under the photographs |

To add an examination: copy one of the files `data/b2-mock-5.js` … `b2-mock-10.js` (each contains all the papers), change the content and the ids, add the file to `english/skills/index.html` and run the checks. The recordings are made by the Audio workflow when the file reaches `main`.

**Next step suggested by the author:** complete simulations for A2 Key, B1 Preliminary and C1 Advanced as well. `b2.js` can be extended for this: the parts, the questions and the marks of a paper are in the constants at the top of the file.
