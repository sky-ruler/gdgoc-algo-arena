# Algo Arena — Weekly Learning Resources Guide (Beginner, Intermediate, Advanced)

> Designed so students **learn each concept first** (visualizers, tutorials, and video walkthroughs) before attempting **Set A** (core patterns) and **Set B** (applications & variations).
> Every link below was verified live during curation.

---

## Beginner Track (Weeks 1–6)

**Goal:** Take students who only know variables, loops, and conditionals from scratch to comfortably picking counting arrays, hash maps/sets, two pointers, sorting, binary search, and basic matrices on unseen Easy problems.

### Week 1: Arrays and running totals
- **Concepts to learn first:** 1D array indexing, single-pass accumulation (`running_sum`), tracking running min/max, and precomputing prefix sums.
- **Complete-beginner note:** If using `#303 Range Sum Query - Immutable`, spend 5 minutes explaining how LeetCode's `class NumArray` stores a single array in `__init__` / constructor for `sumRange` (or swap to a single-function Easy if avoiding classes in Week 1).
- **W3Schools (Basics & Arrays):**
  - [W3Schools DSA Introduction](https://www.w3schools.com/dsa/dsa_intro.php)
  - [W3Schools DSA Arrays](https://www.w3schools.com/dsa/dsa_data_arrays.php)
  - [W3Schools C++ Arrays](https://www.w3schools.com/cpp/cpp_arrays.asp) | [W3Schools Java Arrays](https://www.w3schools.com/java/java_arrays.asp)
- **Websites & Articles:**
  - [GeeksforGeeks: Prefix Sum Array](https://www.geeksforgeeks.org/dsa/prefix-sum-array-implementation-applications-competitive-programming/)
- **YouTube Playlists:**
  - [takeUforward: Arrays Playlist (Basics to Advanced)](https://www.youtube.com/playlist?list=PLgUwDviBIf0rENwdL0nEH0uGom9no0nyB) (Start with the first basic array traversal videos)
  - [Kunal Kushwaha: Java + DSA + Interview Preparation Course](https://www.youtube.com/playlist?list=PL9gnSGHSqcnr_DxHsP7AW9ftq0AtAyYqJ) (Arrays & ArrayList module)

### Week 2: Strings and counting
- **Concepts to learn first:** Character indexing, ASCII codes (`'a'` to `'z'`), palindrome symmetry, and fixed-size `26`/`128` frequency arrays (before hash maps are taught in Week 3).
- **W3Schools:**
  - [W3Schools Python Strings](https://www.w3schools.com/python/python_strings.asp)
  - [W3Schools C++ Strings](https://www.w3schools.com/cpp/cpp_strings.asp) | [W3Schools Java Strings](https://www.w3schools.com/java/java_strings.asp)
- **Websites & Visuals:**
  - [W3Schools DSA Time Complexity](https://www.w3schools.com/dsa/dsa_timecomplexity_theory.php) (Why `O(n)` frequency arrays beat `O(n^2)` nested loops)
- **YouTube Playlists:**
  - [Kunal Kushwaha: Java + DSA + Interview Preparation Course](https://www.youtube.com/playlist?list=PL9gnSGHSqcnr_DxHsP7AW9ftq0AtAyYqJ) (Strings & StringBuilder lectures)
  - [takeUforward: Strivers A2Z-DSA Course](https://www.youtube.com/playlist?list=PLgUwDviBIf0oF6QL8m22w1hIDC1vJ_BHz) (Basic Strings section)

### Week 3: Hashing (sets and maps)
- **Concepts to learn first:** `O(1)` average lookup with Hash Sets (seen/unseen membership) and Hash Maps (value-to-index complements, frequency counts, bijections).
- **W3Schools:**
  - [W3Schools DSA Hash Tables](https://www.w3schools.com/dsa/dsa_theory_hashtables.php)
  - [W3Schools DSA Hash Sets](https://www.w3schools.com/dsa/dsa_data_hashsets.php)
  - [W3Schools DSA Hash Maps](https://www.w3schools.com/dsa/dsa_data_hashmaps.php)
  - [W3Schools Python Dictionaries](https://www.w3schools.com/python/python_dictionaries.asp) | [W3Schools Python Sets](https://www.w3schools.com/python/python_sets.asp)
- **Interactive Visualizer:**
  - [VisuAlgo: Hash Table](https://visualgo.net/en/hashtable)
- **YouTube Playlists:**
  - [takeUforward: Strivers A2Z-DSA Course](https://www.youtube.com/playlist?list=PLgUwDviBIf0oF6QL8m22w1hIDC1vJ_BHz) (Hashing basics module)
  - [NeetCode: Blind 75 Solutions](https://www.youtube.com/playlist?list=PLot-Xpze53ldVwtstag2TL4HQhAnC8ATf) (Contains Duplicate, Two Sum walkthroughs)

### Week 4: Two pointers and fixed window
- **Concepts to learn first:** Opposite-direction two pointers (`left`, `right`), read/write compaction pointers (`slow`, `fast`), and fixed-size sliding window (`add right, remove left`).
- **Websites & Articles:**
  - [GeeksforGeeks: Two Pointers Technique](https://www.geeksforgeeks.org/dsa/two-pointers-technique/)
  - [GeeksforGeeks: Sliding Window Technique](https://www.geeksforgeeks.org/dsa/window-sliding-technique/)
- **YouTube Playlists:**
  - [takeUforward: Two Pointer and Sliding Window Playlist](https://www.youtube.com/playlist?list=PLgUwDviBIf0q7vrFA_HEWcqRqMpCXzYAL) (Intro & Constant Window videos)
  - [NeetCode: Sliding Window Playlist](https://www.youtube.com/playlist?list=PLot-Xpze53leOBgcVsJBEGrHPd_7x_koV)

### Week 5: Sorting and binary search
- **Concepts to learn first:** Built-in sorting (`O(n log n)`), why sorted order enables halving (`O(log n)`), `mid = low + (high - low) // 2`, and lower-bound insertion positions.
- **W3Schools & Interactive Visuals:**
  - [W3Schools DSA Binary Search](https://www.w3schools.com/dsa/dsa_algo_binarysearch.php)
  - [W3Schools DSA Linear Search](https://www.w3schools.com/dsa/dsa_algo_linearsearch.php)
  - [W3Schools DSA Merge Sort](https://www.w3schools.com/dsa/dsa_algo_mergesort.php) | [W3Schools DSA Quicksort](https://www.w3schools.com/dsa/dsa_algo_quicksort.php)
  - [VisuAlgo: Sorting Visualizer](https://visualgo.net/en/sorting)
- **YouTube Playlists:**
  - [takeUforward: Binary Search Beginner to Advanced](https://www.youtube.com/playlist?list=PLgUwDviBIf0pMFMWuuvDNMAkoQFi-h0ZF) (1D Binary Search intro videos)
  - [Kunal Kushwaha: Java + DSA Course](https://www.youtube.com/playlist?list=PL9gnSGHSqcnr_DxHsP7AW9ftq0AtAyYqJ) (Sorting & Binary Search modules)

### Week 6: Matrices, in-place edits and a mixed finale
- **Concepts to learn first:** 2D array row/column indexing (`grid[r][c]`), in-place index-as-flag negation (`nums[abs(x)-1]`), simple sorting + greedy matching, and picking the right tool on mixed problems.
- **W3Schools & Websites:**
  - [GeeksforGeeks: Matrix Data Structure](https://www.geeksforgeeks.org/dsa/matrix/)
  - [W3Schools DSA Counting Sort](https://www.w3schools.com/dsa/dsa_algo_countingsort.php)
  - [GeeksforGeeks: Greedy Algorithms](https://www.geeksforgeeks.org/dsa/greedy-algorithms/)
- **YouTube & Roadmaps:**
  - [NeetCode Roadmap](https://neetcode.io/roadmap) (Arrays & Hashing + Two Pointers review)
  - [takeUforward: Strivers A2Z-DSA Course](https://www.youtube.com/playlist?list=PLgUwDviBIf0oF6QL8m22w1hIDC1vJ_BHz) (Arrays Easy/Medium transition)

---

## Intermediate Track (Weeks 1–6)

**Goal:** Bridge students from Easy problems to optimizing brute-force `O(n^2)` loops into `O(n)` or `O(n log n)` solutions using prefix/hash maps, variable windows, binary search on answers, intervals, stacks, and introductory backtracking.

### Week 1: Prefix sums and hash maps
- **Concepts to learn first:** Prefix-sum difference invariant (`prefix[j] - prefix[i] == k`), transforming `0 -> -1` for balance problems, prefix/suffix product passes without division, and Kadane's running subarray sum.
- **Websites & Articles:**
  - [GeeksforGeeks: Prefix Sum Array](https://www.geeksforgeeks.org/dsa/prefix-sum-array-implementation-applications-competitive-programming/)
  - [GeeksforGeeks: Maximum Subarray Sum (Kadane's Algorithm)](https://www.geeksforgeeks.org/dsa/largest-sum-contiguous-subarray/)
- **YouTube Playlists:**
  - [takeUforward: Arrays Playlist (Basics to Advanced)](https://www.youtube.com/playlist?list=PLgUwDviBIf0rENwdL0nEH0uGom9no0nyB) (Kadane's Algorithm, Subarray Sum Equals K)
  - [NeetCode: Blind 75 Solutions](https://www.youtube.com/playlist?list=PLot-Xpze53ldVwtstag2TL4HQhAnC8ATf) (Product of Array Except Self, Maximum Subarray)

### Week 2: Two pointers and sliding window
- **Concepts to learn first:** Greedy inward pointer movement (`Container With Most Water`), variable-size sliding window template (`expand right`, `while invalid: shrink left`), and budget-constrained windows (`k` flips).
- **Websites & Articles:**
  - [GeeksforGeeks: Two Pointers Technique](https://www.geeksforgeeks.org/dsa/two-pointers-technique/)
  - [GeeksforGeeks: Sliding Window Technique](https://www.geeksforgeeks.org/dsa/window-sliding-technique/)
- **YouTube Playlists:**
  - [takeUforward: Two Pointer and Sliding Window Playlist](https://www.youtube.com/playlist?list=PLgUwDviBIf0q7vrFA_HEWcqRqMpCXzYAL)
  - [NeetCode: Sliding Window Playlist](https://www.youtube.com/playlist?list=PLot-Xpze53leOBgcVsJBEGrHPd_7x_koV)

### Week 3: Binary search
- **Concepts to learn first:** Lower/upper bound templates, mapping 2D coordinates `(mid // cols, mid % cols)`, identifying the sorted half in a rotated array, and **Binary Search on Answer** with monotonic `canFinish(mid)` feasibility checks.
- **W3Schools & Practice:**
  - [W3Schools DSA Binary Search](https://www.w3schools.com/dsa/dsa_algo_binarysearch.php)
  - [NeetCode Roadmap](https://neetcode.io/roadmap) (Binary Search track)
- **YouTube Playlists:**
  - [takeUforward: Binary Search Beginner to Advanced](https://www.youtube.com/playlist?list=PLgUwDviBIf0pMFMWuuvDNMAkoQFi-h0ZF)
  - [Aditya Verma: Binary Search Playlist](https://www.youtube.com/playlist?list=PL_z_8CaSLPWeYfhtuKHj-9MpYb6XQJ_f2)
  - [NeetCode: Binary Search Playlist](https://www.youtube.com/playlist?list=PLot-Xpze53leNZQd0iINpD-MAhMOMzWvO)

### Week 4: Sorting, intervals and greedy
- **Concepts to learn first:** Custom sorting comparators (`a+b` vs `b+a`), interval overlap condition (`curr.start <= prev.end`), greedy reachable frontier (`Jump Game`), and last-occurrence partitioning.
- **Websites & Articles:**
  - [GeeksforGeeks: Overlapping Intervals](https://www.geeksforgeeks.org/dsa/merging-intervals/)
  - [GeeksforGeeks: Greedy Algorithms](https://www.geeksforgeeks.org/dsa/greedy-algorithms/)
  - [VisuAlgo: Sorting Visualizer](https://visualgo.net/en/sorting)
- **YouTube Playlists:**
  - [takeUforward: Greedy Algorithms Playlist](https://www.youtube.com/playlist?list=PLgUwDviBIf0pmWCl2nepwGDO05a0-7EfJ)
  - [Abdul Bari: Algorithms](https://www.youtube.com/playlist?list=PLDN4rrl48XKpZkf03iYFl-O29szjTrs_O) (Greedy method foundations)

### Week 5: Stacks
- **Concepts to learn first:** LIFO bracket/RPN evaluation, auxiliary `Min Stack` state tracking, **Monotonic Decreasing Stack** for Next Greater Element / Daily Temperatures, circular `2*n` indexing, and iterative nested decoding.
- **W3Schools, Visuals & Articles:**
  - [W3Schools DSA Stacks](https://www.w3schools.com/dsa/dsa_data_stacks.php)
  - [VisuAlgo: Stack & List Visualizer](https://visualgo.net/en/list)
  - [GeeksforGeeks: Introduction to Monotonic Stack](https://www.geeksforgeeks.org/dsa/introduction-to-monotonic-stack-2/)
- **YouTube Playlists:**
  - [takeUforward: Stack and Queue Playlist](https://www.youtube.com/playlist?list=PLgUwDviBIf0pOd5zvVVSzgpo6BaCpHT9c)
  - [Aditya Verma: Stack Playlist](https://www.youtube.com/playlist?list=PL_z_8CaSLPWdeOezg68SKkeLN4-T_jNHd)
  - [NeetCode: Stack Problems Playlist](https://www.youtube.com/playlist?list=PLot-Xpze53lfxD6l5pAGvCD4nPvWKU8Qo)

### Week 6: Recursion and backtracking basics
- **Concepts to learn first:** Base cases and call-stack unwinding, recursion trees (choose vs. skip), backtracking (`push -> recurse -> pop`), duplicate pruning after sorting, and simple string partitioning.
- **Websites & Visuals:**
  - [GeeksforGeeks: Introduction to Recursion](https://www.geeksforgeeks.org/dsa/introduction-to-recursion-2/)
  - [GeeksforGeeks: Backtracking Algorithms](https://www.geeksforgeeks.org/dsa/backtracking-algorithms/)
  - [VisuAlgo: Recursion Tree Visualizer](https://visualgo.net/en/recursion)
- **YouTube Playlists:**
  - [takeUforward: Recursion (Basics to Advanced) and Backtracking Series](https://www.youtube.com/playlist?list=PLgUwDviBIf0rGlzIn_7rsaR2FQ5e6ZOL9)
  - [NeetCode: Backtracking Playlist](https://www.youtube.com/playlist?list=PLot-Xpze53lf5C3HSjCnyFghlW0G1HHXo)

---

## Advanced Track (Weeks 1–6)

**Goal:** Master proof-style invariants, `atMost(K) - atMost(K-1)` reductions, minimax binary search, monotonic stacks/deques, dual-heap data streams, pruned backtracking, and KMP prefix functions.

### Week 1: Prefix sums, hashing and windows at depth
- **Concepts to learn first:** Modular prefix remainders `(sum % k + k) % k`, pigeonhole/earliest-remainder indexing, two-state running product tracking (`max_prod`, `min_prod`), and `exactly(K) = atMost(K) - atMost(K - 1)` sliding window reductions.
- **Websites & Articles:**
  - [GeeksforGeeks: Prefix Sum Array](https://www.geeksforgeeks.org/dsa/prefix-sum-array-implementation-applications-competitive-programming/)
  - [GeeksforGeeks: Sliding Window Technique](https://www.geeksforgeeks.org/dsa/window-sliding-technique/)
- **YouTube Playlists:**
  - [takeUforward: Two Pointer and Sliding Window Playlist](https://www.youtube.com/playlist?list=PLgUwDviBIf0q7vrFA_HEWcqRqMpCXzYAL) (Covers Binary Subarrays With Sum, Nice Subarrays, Subarrays with K Different Integers)
  - [takeUforward: Strivers A2Z-DSA Course](https://www.youtube.com/playlist?list=PLgUwDviBIf0oF6QL8m22w1hIDC1vJ_BHz)

### Week 2: Binary search on an answer and advanced searching
- **Concepts to learn first:** Slope-based peak finding, handling duplicates in rotated arrays, even/odd index parity invariants, maximize-the-minimum feasibility (`Magnetic Force`), and partition binary search across two sorted arrays (`O(log(min(m, n)))`).
- **Websites & Roadmaps:**
  - [takeUforward: Striver's A2Z DSA Sheet](https://takeuforward.org/prep-hub/strivers-a2z-dsa-sheet) (Step 4: Binary Search on Answers & Hard BS)
  - [NeetCode Practice Hub](https://neetcode.io/practice)
- **YouTube Playlists:**
  - [takeUforward: Binary Search Beginner to Advanced](https://www.youtube.com/playlist?list=PLgUwDviBIf0pMFMWuuvDNMAkoQFi-h0ZF)
  - [NeetCode: Binary Search Playlist](https://www.youtube.com/playlist?list=PLot-Xpze53leNZQd0iINpD-MAhMOMzWvO)

### Week 3: Monotonic stack and deque
- **Concepts to learn first:** Span compression on monotonic stacks, greedy lexicographic stack pruning (`Remove K Digits`, `Remove Duplicate Letters`), contribution counting via Previous Smaller / Next Smaller bounds (`Sum of Subarray Minimums`, `Largest Rectangle in Histogram`), and **Monotonic Deque** for `O(n)` sliding window maximum.
- **Websites & Articles:**
  - [CP-Algorithms: Minimum Stack / Minimum Queue](https://cp-algorithms.com/data_structures/stack_queue_modification.html)
  - [GeeksforGeeks: Introduction to Monotonic Stack](https://www.geeksforgeeks.org/dsa/introduction-to-monotonic-stack-2/)
  - [W3Schools DSA Queues](https://www.w3schools.com/dsa/dsa_data_queues.php) (Queue fundamentals before deque optimization)
- **YouTube Playlists:**
  - [takeUforward: Stack and Queue Playlist](https://www.youtube.com/playlist?list=PLgUwDviBIf0pOd5zvVVSzgpo6BaCpHT9c)
  - [Aditya Verma: Stack Playlist](https://www.youtube.com/playlist?list=PL_z_8CaSLPWdeOezg68SKkeLN4-T_jNHd)

### Week 4: Heaps and greedy
- **Concepts to learn first:** Min-heap vs. Max-heap invariants, maintaining size-`K` heaps (`O(n log k)`), bucket-frequency optimization (`Top K Frequent`), greedy CPU/cooldown scheduling, balanced **Two-Heap** streaming medians, and sort + max-heap profit selection (`IPO`).
- **Websites & Visuals:**
  - [GeeksforGeeks: Binary Heap](https://www.geeksforgeeks.org/dsa/binary-heap/)
  - [VisuAlgo: Binary Heap Visualizer](https://visualgo.net/en/heap)
- **YouTube Playlists:**
  - [Aditya Verma: Heap Playlist](https://www.youtube.com/playlist?list=PL_z_8CaSLPWdtY9W22VjnPxG30CXNZpI9)
  - [takeUforward: Strivers A2Z-DSA Course](https://www.youtube.com/playlist?list=PLgUwDviBIf0oF6QL8m22w1hIDC1vJ_BHz) (Heaps & Greedy modules)
  - [Abdul Bari: Algorithms](https://www.youtube.com/playlist?list=PLDN4rrl48XKpZkf03iYFl-O29szjTrs_O) (Heap Sort & Greedy Knapsack/Scheduling theory)

### Week 5: Backtracking at depth
- **Concepts to learn first:** Duplicate-branch pruning (`used[i-1]` vs. `i > start`), grid search with in-place visited masking (`Word Search`), multi-segment validity pruning (`Restore IP Addresses`), and O(1) column/diagonal conflict sets (`N-Queens`).
- **Websites & Visuals:**
  - [GeeksforGeeks: Backtracking Algorithms](https://www.geeksforgeeks.org/dsa/backtracking-algorithms/)
  - [VisuAlgo: Recursion Tree Visualizer](https://visualgo.net/en/recursion)
- **YouTube Playlists:**
  - [takeUforward: Recursion (Basics to Advanced) and Backtracking Series](https://www.youtube.com/playlist?list=PLgUwDviBIf0rGlzIn_7rsaR2FQ5e6ZOL9)
  - [NeetCode: Backtracking Playlist](https://www.youtube.com/playlist?list=PLot-Xpze53lf5C3HSjCnyFghlW0G1HHXo)

### Week 6: Advanced strings and a boss problem
- **Concepts to learn first:** Grade-school digit multiplication simulation, `O(1)`-space expand-around-center palindrome scanning, in-place word reversal, **KMP Prefix Function (`pi` / LPS array)** in `O(n)`, and fixed word-length sliding window hashing (`Substring with Concatenation of All Words`).
- **Websites & Articles:**
  - [CP-Algorithms: Prefix function - Knuth-Morris-Pratt](https://cp-algorithms.com/string/prefix-function.html)
  - [GeeksforGeeks: KMP Algorithm for Pattern Searching](https://www.geeksforgeeks.org/dsa/kmp-algorithm-for-pattern-searching/)
- **YouTube Playlists & Practice:**
  - [takeUforward: Strivers A2Z-DSA Course](https://www.youtube.com/playlist?list=PLgUwDviBIf0oF6QL8m22w1hIDC1vJ_BHz) (Advanced Strings / KMP module)
  - [NeetCode 150 Review Playlist](https://www.youtube.com/playlist?list=PLot-Xpze53lfJlNm5S0fq3AmoyugNGqPk)
