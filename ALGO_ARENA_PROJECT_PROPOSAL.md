# Project Proposal: Algo Arena — 6-Week Concept-First Coding Programme

**Organized by:** Google Developer Groups on Campus (GDGoC), ITER, Siksha 'O' Anusandhan (SOA)  
**Mode & Duration:** Online · 6 Weeks · 3 Parallel Skill Tracks  
**Total Verified Curriculum:** 108 Unique Free-Tier LeetCode Problems + 18 Curated Learning Resource Modules  

---

## 1. Executive Summary

**Algo Arena** is a structured 6-week Data Structures and Algorithms (DSA) learning and coding programme designed for students at **ITER, SOA** across all experience levels. Instead of running a single one-size-fits-all coding contest that discourages first- and second-year beginners, Algo Arena divides participants into three progressive tracks (**Beginner**, **Intermediate**, and **Advanced**) and pairs every week with curated, zero-cost learning materials before students attempt practice problems.

The goal is measurable skill growth: even complete beginners who start knowing only loops and conditionals build a solid foundation in arrays, strings, hashing, two pointers, sorting, binary search, and matrices by Week 6.

---

## 2. Programme Objectives

1. **Concept-First Learning:** Students study the week's topic via verified W3Schools tutorials, VisuAlgo interactive animations, GeeksforGeeks/CP-Algorithms references, and topic-specific YouTube walkthroughs mapped to Set A and Set B before solving problems.
2. **Structured Weekly Practice (Set A & Set B):**
   - **Set A (3 problems):** Core pattern recognition and guided application of the week's topic.
   - **Set B (3 problems):** Variations and new contexts so students learn *when* and *why* to choose an algorithm.
3. **Academic-Friendly Time Budget:** Weekly workloads are intentionally capped so students can participate alongside semester classes and labs:
   - **Beginner:** ~3.0 hours/week (6 Easy problems)
   - **Intermediate:** ~4.0–4.25 hours/week (1–2 Easy, 4–5 Medium problems)
   - **Advanced:** ~4.75–5.0 hours/week (4–5 Medium, 1–2 Hard problems)
4. **100% Free & Accessible:** Zero paid/premium problems and zero subscription tools required.

---

## 3. Track Overview & Scoring Model

| Track | Entry Level | Outcome by Week 6 | Problems | Difficulty Breakdown | Points (E=100, M=200, H=300) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Beginner** | Knows variables, loops, conditionals | Selects counting arrays, hash maps/sets, two pointers, or binary search on new Easy problems | 36 | 36 Easy | 3,600 |
| **Intermediate** | Solves Easy problems; knows arrays & strings | Applies prefix/hash invariants, variable windows, binary search on answers, intervals, stacks, and basic backtracking | 36 | 8 Easy, 28 Medium | 6,400 |
| **Advanced** | Solves standard Mediums in ~30 mins | Combines heaps, monotonic stacks/deques, constrained backtracking, and KMP string matching | 36 | 27 Medium, 9 Hard | 8,100 |
| **Total** | — | — | **108** | **44 Easy, 55 Med, 9 Hard** | **18,100** |

---

## 4. Six-Week Curriculum Matrix

| Week | Beginner Track | Intermediate Track | Advanced Track |
| :--- | :--- | :--- | :--- |
| **1** | Arrays and running totals (6 Easy · 3.0 hrs) | Prefix sums and hash maps (2E, 4M · 4.0 hrs) | Prefix sums, hashing and windows at depth (5M, 1H · 4.75 hrs) |
| **2** | Strings and counting (6 Easy · 3.0 hrs) | Two pointers and sliding window (2E, 4M · 4.0 hrs) | Binary search on an answer and advanced searching (5M, 1H · 4.75 hrs) |
| **3** | Hashing (sets and maps) (6 Easy · 3.0 hrs) | Binary search (1E, 5M · 4.25 hrs) | Monotonic stack and deque (4M, 2H · 5.0 hrs) |
| **4** | Two pointers and fixed window (6 Easy · 3.0 hrs) | Sorting, intervals and greedy (1E, 5M · 4.25 hrs) | Heaps and greedy (4M, 2H · 5.0 hrs) |
| **5** | Sorting and binary search (6 Easy · 3.0 hrs) | Stacks (1E, 5M · 4.25 hrs) | Backtracking at depth (5M, 1H · 4.75 hrs) |
| **6** | Matrices, in-place edits and a mixed finale (6 Easy · 3.0 hrs) | Recursion and backtracking basics (1E, 5M · 4.25 hrs) | Advanced strings and a boss problem (4M, 2H · 5.0 hrs) |

---

## 5. Quality Assurance & Audit Summary

- **Live API Verification:** All 108 problems were verified directly against LeetCode's GraphQL endpoint (`questionFrontendId`, exact title, slug, difficulty, topic tags, acceptance rate, and `isPaidOnly = false`).
- **Scope Integrity:** Every problem was checked against cumulative weekly scope constraints; problems with multi-technique tags (e.g., `Maximum Subarray`, `Jump Game`, `Sliding Window Maximum`) were verified to have clean, standard solutions using only that track's allowed tools.
- **Uniqueness:** Zero duplicate problems across all 108 slots.
- **Full Audit Status:** **13/13 Checklist Rules Passed** (documented in `algo_arena_audit.md`).
- **Portal Deliverables:**
  - Dedicated static multi-page student portal (`index.html`, `beginner.html`, `intermediate.html`, `advanced.html`, `proposal.html`) with week tabs, problem/resource tabs, local progress tracking, and print-ready proposal view.
  - Structured CSV/JSON datasets (`algo_arena_questions.csv`, per-level CSVs, `algo_arena_questions.json`, `algo_arena_resources.csv`, `algo_arena_resources.md`).

---

## 6. Resource & Budget Plan

- **Platform Cost:** ₹0 (Static HTML/CSS/JS portal hostable on GitHub Pages / Vercel; problems hosted on LeetCode free tier; learning materials hosted on W3Schools, VisuAlgo, GeeksforGeeks, CP-Algorithms, and free YouTube playlists).
- **Operational Effort:** Weekly announcements, doubt-clearing support via GDGoC community channels, and optional weekly checkpoint leaderboards.

---

## 7. Approval & Sign-Off

| Role | Name | Signature | Date |
| :--- | :--- | :--- | :--- |
| **GDGoC Campus Lead** | ______________________ | ______________________ | ____________ |
| **Faculty Advisor (GDGoC ITER)** | ______________________ | ______________________ | ____________ |
| **Head of Department / Dean** | ______________________ | ______________________ | ____________ |
