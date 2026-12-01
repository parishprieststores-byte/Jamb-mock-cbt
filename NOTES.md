# Project notes
- v1 (Dec 2026): engine + starter bank. v1.1: English 40, Biology 26, Chemistry 22 static items (plus generated Maths, Physics, Chemistry); install button always shown.
- Uniqueness: questions are picked unseen / least-recently-seen first (history in localStorage); identical test sets are re-drawn. Static-only subjects overlap more until the bank grows.
- Test size is capped by bank size (full JAMB sizes: English 60, others 40). English 11 and Biology 8 per test in this build.
- Scoring: subject = correct/N x 100; aggregate = sum (400 for 4 subjects); all-five total x 0.8. JAMB's exact normalisation is unpublished (estimate).
- Known/outstanding: expand English and Biology banks; add Chemistry/Physics static items; real-device install testing.
- v1.2: CBT layout (candidate bar, palette, instructions, Mark for Review), add-questions screen, install checklist, batch 2: English 53, Biology 36, Chemistry 30, Physics 16 static items.
- Syllabus basis: English Sections A (comprehension/summary), B (lexis and structure), C (oral forms); other subjects by syllabus topic. Official PDFs not opened; verify answers.
