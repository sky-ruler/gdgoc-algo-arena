# Algo Arena — Complete Format, Context & Import Specification (For Upload Agents)

This document gives an automated coding or import agent **100% of the domain context, hierarchy rules, file inventory, and exact schemas** required to upload all **Algo Arena** problems, weekly modules, set modules, and multi-language solutions onto any website, CMS, or database.

> **Recommended Single-File Import Source:** Use [`algo_arena_upload_bundle.json`](./algo_arena_upload_bundle.json) (pure JSON, 108 unique verified problems + all 18 weeks + all 36 set modules + embedded `learn_module` and `solution_module` links). Every other CSV/JSON file in this repository stays in sync and is also documented below.

---

## 1. Event Overview & Cardinality

- **Programme Name:** Algo Arena
- **Organizer:** Google Developer Groups on Campus (GDGoC), ITER, Siksha 'O' Anusandhan (SOA)
- **Format:** Online, 6-week, concept-first Data Structures & Algorithms track
- **Total Counts (Exact Invariants):**
  - **Levels (Tracks):** `3` (`Beginner`, `Intermediate`, `Advanced`) — tracks do **not** share themes or questions
  - **Weeks per Level:** `6` (`Week 1` to `Week 6`), `18` weekly modules total
  - **Sets per Week:** `2` (`A` and `B`), `36` sets total
  - **Questions per Set:** `3` (`A1, A2, A3` in Set A; `B1, B2, B3` in Set B)
  - **Questions per Week per Level:** `6`
  - **Questions per Level:** `36`
  - **Total Unique Questions:** `108` (every LeetCode `lc_number` / `url` appears **strictly once** across all 108)
  - **Premium Tier:** `0` paid questions (`premium = false` / `"No"` on all 108)
  - **Audit Status:** `13/13 PASS`, `0` unverified entries

```text
Algo Arena (108 Questions, 18,100 Total Points)
└── Level (3: Beginner | Intermediate | Advanced — 36 Qs each)
    └── Week (1..6 per Level — 6 Qs each, Week Foundation Module)
        ├── Set A (3 Qs: W<w>-A1, W<w>-A2, W<w>-A3 — Core Concepts + Set A Concept Module)
        └── Set B (3 Qs: W<w>-B1, W<w>-B2, W<w>-B3 — Variations & Application + Set B Concept Module)
            └── Question (Unique ID "<level>:<slot>", Station Prompt, Approach, Learn Module, Solution Module)
```

---

## 2. Track Metadata, Scoring & Difficulty Mix

### Scoring & Study Time Formula
| Difficulty | Points | Estimated Time |
| :--- | :---: | :---: |
| `Easy` | `100` | `30 mins` |
| `Medium` | `200` | `45 mins` |
| `Hard` | `300` | `60 mins` |

### Level Comparison
| Level | Problems | Difficulty Split | Total Points | Weekly Effort | Starting Point | Allowed Tools (Cumulative by Week) | Strictly Excluded |
| :--- | :---: | :--- | :---: | :---: | :--- | :--- | :--- |
| **Beginner** | `36` | `36 Easy` | `3,600` | `~3.0 hrs/wk` | Knows variables, loops, conditionals (arrays taught from scratch) | Arrays, Strings, Counting Arrays, Hash Maps & Sets (`W3`), Two Pointers & Fixed Window (`W4`), Sorting & Binary Search (`W5`), Matrices & Simple Greedy (`W6`) | Stacks, Queues, Recursion, Backtracking, Heaps, Linked Lists, Trees, Graphs, Dynamic Programming |
| **Intermediate** | `36` | `8 Easy, 28 Medium` | `6,400` | `~4.0–4.25 hrs/wk` | Solves Easy problems; knows arrays, strings, basic hash maps | Beginner tools + Variable Sliding Window (`W2`), Binary Search Variants & on Answer (`W3`), Intervals & Greedy (`W4`), Stacks & Monotonic Stack (`W5`), Recursion & Backtracking (`W6`) | Queues/Deques, Heaps, Linked Lists, Trees, Graphs, Table-Based DP, Tries, Union Find |
| **Advanced** | `36` | `27 Medium, 9 Hard` | `8,100` | `~4.75–5.0 hrs/wk` | Solves standard Mediums in ~30 min; knows hashing, two pointers, basic binary search | Intermediate tools + Binary Search on Answer at Depth (`W2`), Deque & Monotonic Queue (`W3`), Heaps (`W4`), Backtracking at Depth (`W5`), KMP Prefix Function (`W6`) | Linked Lists, Trees, Graphs, Table-Based DP, Tries, Union Find, Segment Trees, Binary Indexed Trees |

### Placement & Progression Rules Inside Every Week
1. **Slot ID Format:** Always `W{week}-{set}{index}` where `{week}` ∈ `1..6`, `{set}` ∈ `{A, B}`, `{index}` ∈ `1..3` (ordered `W1-A1, W1-A2, W1-A3, W1-B1, W1-B2, W1-B3 ... W6-B3`).
2. **Primary Composite Key:** `"{level}:{slot}"` (e.g., `"Beginner:W1-A1"`, `"Advanced:W6-B3"`). Note that `slot` alone is **not** unique across levels (each level has its own `W1-A1`), whereas `"{level}:{slot}"` and `lc_number` are both globally unique.
3. **Set Roles:**
   - **Set A (`A1–A3`):** Core pattern introduction and direct practice.
   - **Set B (`B1–B3`):** Variations, disguised contexts, or harder applications of the week's concept.
4. **Difficulty Ordering:** Within each set, difficulty is non-decreasing (`A1 <= A2 <= A3` and `B1 <= B2 <= B3`).
5. **Hard & Easy Placement:**
   - `Hard` problems appear **only** in Advanced **Set B** (`B3` is each week's hardest slot; weeks with 2 Hards put them at `B2` and `B3`).
   - In **Intermediate**, `Easy` warm-ups sit at the beginning (`W1-A1, W1-A2`; `W2-A1, W2-A2`; `W{3..6}-A1`).
6. **LeetCode Tag Note:** Some problems carry official LeetCode tags outside a track's allowed tools (for example, `Dynamic Programming` on `#53 Maximum Subarray` or `#152 Maximum Product Subarray`). They are verified acceptable because a canonical solution exists using **only** allowed tools (recorded in the `approach` field, and documented in `notes`). Always display `approach` / `data_structure_or_algorithm` alongside or above raw LeetCode tags.

---

## 3. Complete 18-Week Syllabus & Resource Map

### Beginner Track (36 Easy · 3,600 pts)
| Week | Theme | Mix | Pts | Hrs | Set A Concept Module | Set B Concept Module |
| :---: | :--- | :--- | :---: | :---: | :--- | :--- |
| `1` | Arrays and running totals | `6E` | `600` | `3.0` | Running Totals, Streaks & Running Best | Precomputed Prefix Sums & Equilibrium |
| `2` | Strings and counting | `6E` | `600` | `3.0` | Character Traversal & ASCII Frequency Arrays | Palindrome Symmetry & Count Construction |
| `3` | Hashing (sets and maps) | `6E` | `600` | `3.0` | Membership Lookup & Complement Hashing | Frequency Voting, Missing Bounds & Index Distance |
| `4` | Two pointers and fixed window | `6E` | `600` | `3.0` | Converging, Compaction & Back-Merge Pointers | Cross-String Pointers & Fixed Sliding Windows |
| `5` | Sorting and binary search | `6E` | `600` | `3.0` | Sorting Order & Classic Binary Search Bounds | Hidden Sorted Structure & Search-Space Halving |
| `6` | Matrices, in-place edits and a mixed finale | `6E` | `600` | `3.0` | 2D Grid Indexing, In-Place Partition & Index Flags | Simple Greedy Matching, Counting Sort & Mixed Hashing |

### Intermediate Track (8 Easy, 28 Medium · 6,400 pts)
| Week | Theme | Mix | Pts | Hrs | Set A Concept Module | Set B Concept Module |
| :---: | :--- | :--- | :---: | :---: | :--- | :--- |
| `1` | Prefix sums and hash maps | `2E, 4M` | `1,000` | `4.0` | Prefix Arrays, Min-Prefix Bounds & Suffix Exclusion | Kadane's Algorithm & Prefix-Difference Hash Maps |
| `2` | Two pointers and sliding window | `2E, 4M` | `1,000` | `4.0` | In-Place Deduplication, Dual Strings & Wall Elimination | Variable Expand-Shrink & Mismatch-Budget Windows |
| `3` | Binary search | `1E, 5M` | `1,100` | `4.25` | Upper/Lower Bounds & Flattened 2D Grids | Rotated Halves & Feasibility Binary Search on Answer |
| `4` | Sorting, intervals and greedy | `1E, 5M` | `1,100` | `4.25` | Custom Comparators, Relative Ordering & Interval Merging | Interval Insertion & Greedy Reach / Cut Invariants |
| `5` | Stacks | `1E, 5M` | `1,100` | `4.25` | LIFO Validation, Min-Tracking & Expression Evaluation | Monotonic Waiting Stacks, Circular Scans & Bracket Decoding |
| `6` | Recursion and backtracking basics | `1E, 5M` | `1,100` | `4.25` | Base Cases, Decision Trees & Sorted Duplicate Pruning | Permutation Orders, Reuse Search & Palindrome Slicing |

### Advanced Track (27 Medium, 9 Hard · 8,100 pts)
| Week | Theme | Mix | Pts | Hrs | Set A Concept Module | Set B Concept Module |
| :---: | :--- | :--- | :---: | :---: | :--- | :--- |
| `1` | Prefix sums, hashing and windows at depth | `5M, 1H` | `1,300` | `4.75` | Modular Prefix Arithmetic & Prefix Remainder Maps | Two-State Running Best & Exact-K via atMost(K) Reductions |
| `2` | Binary search on an answer and advanced searching | `5M, 1H` | `1,300` | `4.75` | Slope Halving, Duplicate Ambiguity & Parity Binary Search | Max-Min Optimization & Median Array Partitioning |
| `3` | Monotonic stack and deque | `4M, 2H` | `1,400` | `5.0` | Span Stacks & Greedy Lexicographic Stack Removal | Boundary Contribution Histograms & Monotonic Deques |
| `4` | Heaps and greedy | `4M, 2H` | `1,400` | `5.0` | Size-K Min/Max Heaps & Bucket Sort Selection | Greedy Heap Scheduling, Two-Heap Medians & Event Unlocks |
| `5` | Backtracking at depth | `5M, 1H` | `1,300` | `4.75` | Unique Permutations, Duplicate Pruning & Choice Products | Grid State Masking, Segment Validation & Diagonal Pruning |
| `6` | Advanced strings and a boss problem | `4M, 2H` | `1,400` | `5.0` | Digit Array Arithmetic, Expand-From-Center & In-Place Words | Palindrome Counting, KMP Prefix Function & Word-Offset Windows |

---

## 4. Schema of the Recommended Import File (`algo_arena_upload_bundle.json`)

[`algo_arena_upload_bundle.json`](./algo_arena_upload_bundle.json) contains three top-level keys:

### `meta`
Global metadata: `event`, `organizer`, `format`, `total_problems` (`108`), `total_points` (`18100`), `checks_passed` (`"13/13 PASS"`), `scoring`, `time_estimate_minutes`, and `counts`.

### `levels[]` (Hierarchical Tree: `Level -> Week -> Set -> Question`)
Each element in `levels` represents one track (`Beginner`, `Intermediate`, `Advanced`):
- `level` (`string`): `"Beginner" | "Intermediate" | "Advanced"`
- `title`, `subtitle`, `starting_point`, `ending_point`, `allowed_tools`, `excluded_tools` (`string`)
- `total_questions` (`number`: `36`), `total_points` (`number`), `difficulty_counts` (`{ Easy, Medium, Hard }`)
- `weeks[]` (6 items ordered `1..6`):
  - `week` (`number`: `1..6`), `theme` (`string`), `points_total` (`number`), `estimated_hours` (`number`), `difficulty_counts` (`{ Easy, Medium, Hard }`)
  - `week_foundation`:
    - `summary` (`string`): What beginners/solvers should learn before touching problems
    - `videos[]`: Array of `{ label, url }` foundational lectures
    - `w3schools_or_docs[]`: Array of `{ label, url }` (W3Schools DSA Multi-Lang, C++, Java docs)
    - `articles_and_visualizers[]`: Array of `{ label, url }` (GeeksforGeeks, VisuAlgo, CP-Algorithms, takeUforward)
  - `sets`: Object with keys `"A"` and `"B"`:
    - `set` (`"A" | "B"`), `role` (`string`)
    - `concept_module`: `{ title, summary, videos: [{ label, url }], docs: [{ label, url }] }`
    - `questions[]`: Array of `3` Question Objects (see below)

### `questions_flat[]` (All 108 Questions in a Flat Array — Identical Schema to `levels[].weeks[].sets[A|B].questions[]`)
Each Question Object contains:
| Field | Type | Description |
| :--- | :--- | :--- |
| `id` | `string` | Globally unique composite key: `"<level>:<slot>"` (e.g., `"Beginner:W1-A1"`) |
| `level` | `string` | `"Beginner" \| "Intermediate" \| "Advanced"` |
| `week` | `number` | `1` to `6` |
| `week_theme` | `string` | Exact weekly theme title |
| `set` | `string` | `"A"` or `"B"` |
| `slot` | `string` | `"W1-A1"` through `"W6-B3"` (unique within a level) |
| `order_in_week` | `number` | `1..6` (`A1=1, A2=2, A3=3, B1=4, B2=5, B3=6`) |
| `lc_number` | `number` | Official LeetCode frontend problem ID (unique across all 108) |
| `slug` | `string` | Official LeetCode URL slug (e.g., `"running-sum-of-1d-array"`) |
| `title` | `string` | Exact LeetCode problem title |
| `url` | `string` | Direct LeetCode URL (`https://leetcode.com/problems/<slug>/`) |
| `difficulty` | `string` | `"Easy" \| "Medium" \| "Hard"` |
| `points` | `number` | `100` (Easy), `200` (Medium), or `300` (Hard) |
| `estimated_minutes` | `number` | `30` (Easy), `45` (Medium), or `60` (Hard) |
| `acceptance_pct` | `string` | Live LeetCode acceptance string (e.g., `"87.2%"`) |
| `acceptance_value` | `number` | Numeric acceptance percentage (e.g., `87.2`) |
| `premium` | `boolean` | Always `false` |
| `verified` | `boolean` | Always `true` |
| `station_question` | `string` | One-line learning prompt showing what the problem teaches |
| `data_structure_or_algorithm` | `string` | Primary allowed pattern/DS (e.g., `"running sum"`, `"monotonic stack"`) |
| `approach` | `string` | Concise 1-sentence intended approach using allowed track tools |
| `algo_arena_topics` | `string[]` | 2–3 Algo Arena curriculum topics |
| `lc_topic_tags` | `string[]` | Official LeetCode topic tags |
| `notes` | `string` | Acceptance tie-breaker exception or tag inspection explanation (blank `""` if none) |
| `learn_module` | `object` | **Pre-solve concept tutorial** (`concept_name`, `video: {label, url}`, `doc: {label, url}`) |
| `solution_module` | `object` | **Post-attempt solution** (`video: {label, url}`, `doc: {label, url}` — multi-lang C++/Java/Python code) |

---

## 5. Reference Inventory of Existing Repository Data Files

If your agent reads the individual files instead of `algo_arena_upload_bundle.json`:

1. [`algo_arena_questions.json`](./algo_arena_questions.json) & [`algo_arena_questions.csv`](./algo_arena_questions.csv)
   - All 108 rows. Columns: `level, week, week_theme, slot, set, station_question, lc_number, title, difficulty, points, url, lc_topic_tags, algo_arena_topics, data_structure_or_algorithm, approach, acceptance_pct, premium, verified, notes`.
   - Delimiter inside `lc_topic_tags` and `algo_arena_topics` is `; ` (semicolon + space).
   - Per-level CSV splits: [`algo_arena_beginner.csv`](./algo_arena_beginner.csv), [`algo_arena_intermediate.csv`](./algo_arena_intermediate.csv), [`algo_arena_advanced.csv`](./algo_arena_advanced.csv) (36 rows each).
2. [`algo_arena_resources.csv`](./algo_arena_resources.csv)
   - 18 rows (1 per `(level, week)`).
   - Columns: `level, week, week_theme, concepts_to_learn_first, w3schools_or_docs, interactive_or_article, foundational_videos, set_a_concept_title, set_a_concept_summary, set_a_concept_videos, set_a_concept_docs, set_b_concept_title, set_b_concept_summary, set_b_concept_videos, set_b_concept_docs, youtube_videos, set_a_videos, set_b_videos`.
   - All URL list columns are semicolon-delimited (`; `).
3. [`assets/data.js`](./assets/data.js)
   - Browser script defining `window.ALGO_ARENA_DATA` with keys: `meta`, `levels`, `questions`, `resources`, `question_modules` (keyed by `"<level>:<slot>"`), `url_labels` (340 URL-to-human-label mappings).

---

## 6. Agent Implementation & UI Recommendations

When uploading and rendering these problems on your website:
1. **Use `id` (`"<level>:<slot>"`) as the primary slug/key** for routing and user progress tracking (never just `slot`, since `W1-A1` exists once per level).
2. **Enforce a 3-Tier Learning Flow on the UI:**
   - **Week Header:** Render `week_foundation` (concept summary + foundational videos + W3Schools C++/Java/DSA docs) first.
   - **Set Section (`Set A` / `Set B`):** Render `sets.A.concept_module` above `A1–A3` and `sets.B.concept_module` above `B1–B3`.
   - **Question Card:** Show `station_question` + `learn_module` (concept video + concept doc) visibly upfront, and tuck `approach` + `solution_module` inside a collapsible toggle (`<details>` / accordion) so students attempt the problem before viewing code.
3. **Multi-Language Parity Guarantee:** All `learn_module` and `solution_module` resources are either language-independent (intuition/visualizers/pseudocode) or cover both **C++ and Java** (plus Python).
4. **Validation After Import:** Assert after DB/CMS ingestion:
   - `total questions === 108` (`36` per level, `6` per week, `3` per set)
   - `distinct lc_number count === 108`
   - `sum(points) === 18100` (`Beginner: 3600`, `Intermediate: 6400`, `Advanced: 8100`)
   - Zero `premium === true` rows, zero empty `learn_module` / `solution_module` URLs.
