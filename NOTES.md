# Project notes
- v1 (Dec 2026): engine + starter bank (38 static items; generated Maths, Physics, Chemistry items with fresh numbers each test).
- Uniqueness: questions are picked unseen / least-recently-seen first (history in localStorage); identical test sets are re-drawn. Static-only subjects overlap more until the bank grows.
- Test size is capped by bank size (full JAMB sizes: English 60, others 40). English 11 and Biology 8 per test in this build.
- Scoring: subject = correct/N x 100; aggregate = sum (400 for 4 subjects); all-five total x 0.8. JAMB's exact normalisation is unpublished (estimate).
- Known/outstanding: expand English and Biology banks; add Chemistry/Physics static items; real-device install testing.
