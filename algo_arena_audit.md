# Algo Arena 108-Problem Audit Report

## 1. Checklist Verification (13/13 PASS)

| # | Check | Status |
| :--- | :--- | :--- |
| 1 | 36 rows per level; 3 rows per set; 6 rows per week per level; 108 in total | PASS |
| 2 | Slot IDs W1-A1 to W6-B3 present exactly once per level | PASS |
| 3 | Difficulty counts per week and per level match the required mix | PASS |
| 4 | Hard only in Set B; A3 never Hard; B3 is the hardest slot of its week | PASS |
| 5 | Within each set, difficulty is non-decreasing | PASS |
| 6 | No problem appears twice anywhere in the 108 | PASS |
| 7 | Every URL verified via LeetCode GraphQL (direct HTML returned HTTP 403); number, title, difficulty and slug match | PASS |
| 8 | premium = No for all rows | PASS |
| 9 | Every problem is solvable with the tools allowed for its level and week; inspected tags have an allowed approach recorded | PASS |
| 10 | Each row's algo_arena_topics and data_structure_or_algorithm match its station question and level theme | PASS |
| 11 | Acceptance guide met, or the exception is noted | PASS |
| 12 | Points totals: Beginner 3,600; Intermediate 6,400; Advanced 8,100 | PASS |
| 13 | Zero UNVERIFIED rows | PASS |

## 2. Replaced Seeds

None — all 108 candidate seeds passed Phase 1 verification (live LeetCode GraphQL `question(titleSlug:)` query; direct problem URLs returned HTTP 403 bot protection) and Phase 2 screening for uniqueness, free-tier availability, difficulty mix, slot placement, weekly scope rules, and station alignment. Every problem carrying a tag outside its level/week tools was inspected and confirmed to have a standard accepted solution using only allowed tools (recorded in the `notes` column).

## 3. Acceptance-Rate Exceptions (48 total)

All acceptance rates below are live LeetCode `acRate` values recorded during verification. Because the acceptance-rate guide is a tie-breaker and these problems are canonical Blind 75 / NeetCode 150 / Top Interview 150 / Striver sheet selections matching their station questions, they were retained and noted.

| Level | Slot | LC # | Title | Difficulty | Acceptance | Guide Target |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Beginner | W1-A3 | 121 | Best Time to Buy and Sell Stock | Easy | 57.7% | >= 60% (W1-W2) |
| Beginner | W2-B1 | 125 | Valid Palindrome | Easy | 54.8% | >= 60% (W1-W2) |
| Beginner | W2-B3 | 409 | Longest Palindrome | Easy | 56.4% | >= 60% (W1-W2) |
| Beginner | W3-A3 | 205 | Isomorphic Strings | Easy | 49.4% | >= 50% (W3-W6) |
| Beginner | W4-B1 | 392 | Is Subsequence | Easy | 49.6% | >= 50% (W3-W6) |
| Beginner | W4-B2 | 643 | Maximum Average Subarray I | Easy | 49.7% | >= 50% (W3-W6) |
| Beginner | W4-B3 | 680 | Valid Palindrome II | Easy | 45.1% | >= 50% (W3-W6) |
| Beginner | W5-B2 | 278 | First Bad Version | Easy | 47.9% | >= 50% (W3-W6) |
| Beginner | W5-B3 | 367 | Valid Perfect Square | Easy | 45.2% | >= 50% (W3-W6) |
| Intermediate | W1-A3 | 238 | Product of Array Except Self | Medium | 69.5% | 35% - 60% |
| Intermediate | W2-A3 | 11 | Container With Most Water | Medium | 61.3% | 35% - 60% |
| Intermediate | W2-B1 | 1343 | Number of Sub-arrays of Size K and Average Greater than or Equal to Threshold | Medium | 74.9% | 35% - 60% |
| Intermediate | W2-B3 | 1004 | Max Consecutive Ones III | Medium | 68.7% | 35% - 60% |
| Intermediate | W3-B3 | 1011 | Capacity To Ship Packages Within D Days | Medium | 75.0% | 35% - 60% |
| Intermediate | W4-B3 | 763 | Partition Labels | Medium | 82.1% | 35% - 60% |
| Intermediate | W5-B1 | 739 | Daily Temperatures | Medium | 69.4% | 35% - 60% |
| Intermediate | W5-B2 | 503 | Next Greater Element II | Medium | 69.5% | 35% - 60% |
| Intermediate | W5-B3 | 394 | Decode String | Medium | 63.6% | 35% - 60% |
| Intermediate | W6-A2 | 78 | Subsets | Medium | 83.1% | 35% - 60% |
| Intermediate | W6-A3 | 90 | Subsets II | Medium | 62.3% | 35% - 60% |
| Intermediate | W6-B1 | 46 | Permutations | Medium | 82.5% | 35% - 60% |
| Intermediate | W6-B2 | 39 | Combination Sum | Medium | 77.4% | 35% - 60% |
| Intermediate | W6-B3 | 131 | Palindrome Partitioning | Medium | 75.0% | 35% - 60% |
| Advanced | W1-A2 | 974 | Subarray Sums Divisible by K | Medium | 57.0% | 30% - 55% |
| Advanced | W1-A3 | 930 | Binary Subarrays With Sum | Medium | 70.2% | 30% - 55% |
| Advanced | W1-B2 | 1248 | Count Number of Nice Subarrays | Medium | 75.9% | 30% - 55% |
| Advanced | W1-B3 | 992 | Subarrays with K Different Integers | Hard | 69.3% | <= 45% |
| Advanced | W2-A3 | 540 | Single Element in a Sorted Array | Medium | 59.5% | 30% - 55% |
| Advanced | W2-B1 | 1552 | Magnetic Force Between Two Balls | Medium | 72.9% | 30% - 55% |
| Advanced | W2-B2 | 1482 | Minimum Number of Days to Make m Bouquets | Medium | 57.5% | 30% - 55% |
| Advanced | W2-B3 | 4 | Median of Two Sorted Arrays | Hard | 48.0% | <= 45% |
| Advanced | W3-A1 | 901 | Online Stock Span | Medium | 70.1% | 30% - 55% |
| Advanced | W3-B2 | 84 | Largest Rectangle in Histogram | Hard | 51.3% | <= 45% |
| Advanced | W3-B3 | 239 | Sliding Window Maximum | Hard | 49.5% | <= 45% |
| Advanced | W4-A1 | 347 | Top K Frequent Elements | Medium | 67.8% | 30% - 55% |
| Advanced | W4-A2 | 973 | K Closest Points to Origin | Medium | 69.6% | 30% - 55% |
| Advanced | W4-A3 | 215 | Kth Largest Element in an Array | Medium | 69.5% | 30% - 55% |
| Advanced | W4-B1 | 621 | Task Scheduler | Medium | 64.2% | 30% - 55% |
| Advanced | W4-B2 | 295 | Find Median from Data Stream | Hard | 55.3% | <= 45% |
| Advanced | W4-B3 | 502 | IPO | Hard | 54.1% | <= 45% |
| Advanced | W5-A1 | 47 | Permutations II | Medium | 64.6% | 30% - 55% |
| Advanced | W5-A2 | 40 | Combination Sum II | Medium | 60.6% | 30% - 55% |
| Advanced | W5-A3 | 17 | Letter Combinations of a Phone Number | Medium | 67.3% | 30% - 55% |
| Advanced | W5-B2 | 93 | Restore IP Addresses | Medium | 57.7% | 30% - 55% |
| Advanced | W5-B3 | 51 | N-Queens | Hard | 76.9% | <= 45% |
| Advanced | W6-A3 | 151 | Reverse Words in a String | Medium | 58.4% | 30% - 55% |
| Advanced | W6-B1 | 647 | Palindromic Substrings | Medium | 73.4% | 30% - 55% |
| Advanced | W6-B2 | 1392 | Longest Happy Prefix | Hard | 54.4% | <= 45% |

## 4. Totals Per Level

| Level | Problems | Easy | Medium | Hard | Points |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Beginner | 36 | 36 | 0 | 0 | 3,600 |
| Intermediate | 36 | 8 | 28 | 0 | 6,400 |
| Advanced | 36 | 0 | 27 | 9 | 8,100 |
| **Total** | **108** | **44** | **55** | **9** | **18,100** |

## 5. Topic Coverage Per Level

### Beginner

| Week | Theme | Data Structures / Algorithms Used (6 problems) |
| :--- | :--- | :--- |
| 1 | Arrays and running totals | W1-A1: running sum; W1-A2: array scan; W1-A3: running minimum; W1-B1: prefix sum array; W1-B2: running total; W1-B3: running sum |
| 2 | Strings and counting | W2-A1: string loop; W2-A2: frequency array; W2-A3: frequency array; W2-B1: string traversal; W2-B2: frequency array; W2-B3: frequency array |
| 3 | Hashing (sets and maps) | W3-A1: hash set; W3-A2: hash map; W3-A3: hash map; W3-B1: hash map; W3-B2: hash set; W3-B3: hash map |
| 4 | Two pointers and fixed window | W4-A1: two pointers; W4-A2: two pointers; W4-A3: two pointers; W4-B1: two pointers; W4-B2: fixed sliding window; W4-B3: two pointers |
| 5 | Sorting and binary search | W5-A1: sorting; W5-A2: binary search; W5-A3: binary search; W5-B1: two pointers; W5-B2: binary search; W5-B3: binary search |
| 6 | Matrices, in-place edits and a mixed finale | W6-A1: matrix traversal; W6-A2: two pointers; W6-A3: in-place array flags; W6-B1: greedy; W6-B2: counting array; W6-B3: hash map |

### Intermediate

| Week | Theme | Data Structures / Algorithms Used (6 problems) |
| :--- | :--- | :--- |
| 1 | Prefix sums and hash maps | W1-A1: prefix sum; W1-A2: prefix sum; W1-A3: prefix and suffix products; W1-B1: Kadane algorithm; W1-B2: prefix sum + hash map; W1-B3: prefix sum + hash map |
| 2 | Two pointers and sliding window | W2-A1: two pointers; W2-A2: two pointers; W2-A3: two pointers; W2-B1: fixed sliding window; W2-B2: sliding window; W2-B3: sliding window |
| 3 | Binary search | W3-A1: binary search; W3-A2: binary search; W3-A3: binary search; W3-B1: binary search; W3-B2: binary search on answer; W3-B3: binary search on answer |
| 4 | Sorting, intervals and greedy | W4-A1: counting sort / custom sort; W4-A2: custom comparator sort; W4-A3: interval sorting + merge; W4-B1: interval scan; W4-B2: greedy; W4-B3: greedy + hash map |
| 5 | Stacks | W5-A1: stack; W5-A2: stack; W5-A3: stack; W5-B1: monotonic stack; W5-B2: monotonic stack; W5-B3: stack |
| 6 | Recursion and backtracking basics | W6-A1: recursion; W6-A2: backtracking; W6-A3: backtracking; W6-B1: backtracking; W6-B2: backtracking; W6-B3: backtracking |

### Advanced

| Week | Theme | Data Structures / Algorithms Used (6 problems) |
| :--- | :--- | :--- |
| 1 | Prefix sums, hashing and windows at depth | W1-A1: prefix sum + hash map; W1-A2: prefix sum + hash map; W1-A3: prefix sum + hash map / sliding window; W1-B1: two-state running best; W1-B2: prefix sum + hash map / sliding window; W1-B3: sliding window + hash map |
| 2 | Binary search on an answer and advanced searching | W2-A1: binary search; W2-A2: binary search; W2-A3: binary search; W2-B1: binary search on answer; W2-B2: binary search on answer; W2-B3: binary search partition |
| 3 | Monotonic stack and deque | W3-A1: monotonic stack; W3-A2: monotonic stack; W3-A3: monotonic stack; W3-B1: monotonic stack; W3-B2: monotonic stack; W3-B3: monotonic deque |
| 4 | Heaps and greedy | W4-A1: min-heap / bucket sort; W4-A2: max-heap; W4-A3: min-heap; W4-B1: max-heap + greedy; W4-B2: two heaps; W4-B3: sort + max-heap |
| 5 | Backtracking at depth | W5-A1: backtracking; W5-A2: backtracking; W5-A3: backtracking; W5-B1: grid backtracking; W5-B2: backtracking; W5-B3: backtracking |
| 6 | Advanced strings and a boss problem | W6-A1: string simulation; W6-A2: expand around center; W6-A3: two pointers / string parsing; W6-B1: expand around center; W6-B2: KMP prefix function; W6-B3: sliding window + hash map |
