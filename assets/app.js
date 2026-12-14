(function () {
  "use strict";

  const DATA = window.ALGO_ARENA_DATA;
  const STORAGE_PROGRESS_KEY = "algo_arena_solved_v1";

  // Theme Toggle (System -> opposite -> System)
  function getSystemDark() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function getStoredTheme() {
    try {
      return localStorage.getItem("color-scheme");
    } catch {
      return null;
    }
  }

  function applyMetaScheme(val) {
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) meta.setAttribute("content", val || "light dark");
  }

  function updateThemeButton(btn) {
    if (!btn) return;
    const stored = getStoredTheme();
    const isDark = stored ? stored === "dark" : getSystemDark();
    btn.textContent = isDark ? "Theme: Dark" : "Theme: Light";
    btn.setAttribute("aria-pressed", String(Boolean(stored)));
  }

  function initTheme() {
    const btn = document.getElementById("theme-toggle");
    updateThemeButton(btn);
    if (!btn) return;

    btn.addEventListener("click", () => {
      const stored = getStoredTheme();
      const sysDark = getSystemDark();
      const currentlyDark = stored ? stored === "dark" : sysDark;
      const target = currentlyDark ? "light" : "dark";
      const targetIsSys = (target === "dark") === sysDark;

      try {
        if (targetIsSys) localStorage.removeItem("color-scheme");
        else localStorage.setItem("color-scheme", target);
      } catch {
        // Ignore storage errors
      }
      applyMetaScheme(targetIsSys ? "light dark" : target);
      updateThemeButton(btn);
    });

    window.addEventListener("storage", (e) => {
      if (e.key === "color-scheme") {
        applyMetaScheme(e.newValue || "light dark");
        updateThemeButton(btn);
      }
    });
  }

  // Mobile Menu Toggle
  function initMobileNav() {
    const toggle = document.getElementById("menu-toggle");
    const nav = document.getElementById("primary-nav");
    if (!toggle || !nav) return;

    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  // Solved Progress Store
  function loadSolvedSet() {
    try {
      const raw = localStorage.getItem(STORAGE_PROGRESS_KEY);
      return new Set(raw ? JSON.parse(raw) : []);
    } catch {
      return new Set();
    }
  }

  function saveSolvedSet(set) {
    try {
      localStorage.setItem(STORAGE_PROGRESS_KEY, JSON.stringify([...set]));
    } catch {
      // Ignore storage errors
    }
  }

  // Friendly URL Labels
  const URL_LABELS = {
    "https://www.w3schools.com/dsa/dsa_intro.php": "W3Schools: DSA Introduction",
    "https://www.w3schools.com/dsa/dsa_data_arrays.php": "W3Schools: DSA Arrays",
    "https://www.w3schools.com/cpp/cpp_arrays.asp": "W3Schools: C++ Arrays",
    "https://www.w3schools.com/java/java_arrays.asp": "W3Schools: Java Arrays",
    "https://www.w3schools.com/python/python_strings.asp": "W3Schools: Python Strings",
    "https://www.w3schools.com/cpp/cpp_strings.asp": "W3Schools: C++ Strings",
    "https://www.w3schools.com/java/java_strings.asp": "W3Schools: Java Strings",
    "https://www.w3schools.com/dsa/dsa_timecomplexity_theory.php": "W3Schools: Time Complexity",
    "https://www.w3schools.com/dsa/dsa_theory_hashtables.php": "W3Schools: Hash Tables Theory",
    "https://www.w3schools.com/dsa/dsa_data_hashsets.php": "W3Schools: Hash Sets",
    "https://www.w3schools.com/dsa/dsa_data_hashmaps.php": "W3Schools: Hash Maps",
    "https://www.w3schools.com/python/python_dictionaries.asp": "W3Schools: Python Dictionaries",
    "https://www.w3schools.com/python/python_sets.asp": "W3Schools: Python Sets",
    "https://www.w3schools.com/dsa/dsa_algo_binarysearch.php": "W3Schools: Binary Search",
    "https://www.w3schools.com/dsa/dsa_algo_linearsearch.php": "W3Schools: Linear Search",
    "https://www.w3schools.com/dsa/dsa_algo_mergesort.php": "W3Schools: Merge Sort",
    "https://www.w3schools.com/dsa/dsa_algo_quicksort.php": "W3Schools: Quicksort",
    "https://www.w3schools.com/dsa/dsa_algo_countingsort.php": "W3Schools: Counting Sort",
    "https://www.w3schools.com/dsa/dsa_data_stacks.php": "W3Schools: DSA Stacks",
    "https://www.w3schools.com/dsa/dsa_data_queues.php": "W3Schools: DSA Queues",
    "https://www.geeksforgeeks.org/dsa/prefix-sum-array-implementation-applications-competitive-programming/": "GeeksforGeeks: Prefix Sum Array",
    "https://www.geeksforgeeks.org/dsa/two-pointers-technique/": "GeeksforGeeks: Two Pointers Technique",
    "https://www.geeksforgeeks.org/dsa/window-sliding-technique/": "GeeksforGeeks: Sliding Window Technique",
    "https://www.geeksforgeeks.org/dsa/matrix/": "GeeksforGeeks: Matrix Data Structure",
    "https://www.geeksforgeeks.org/dsa/greedy-algorithms/": "GeeksforGeeks: Greedy Algorithms",
    "https://www.geeksforgeeks.org/dsa/largest-sum-contiguous-subarray/": "GeeksforGeeks: Kadane's Algorithm",
    "https://www.geeksforgeeks.org/dsa/merging-intervals/": "GeeksforGeeks: Overlapping Intervals",
    "https://www.geeksforgeeks.org/dsa/introduction-to-monotonic-stack-2/": "GeeksforGeeks: Monotonic Stack",
    "https://www.geeksforgeeks.org/dsa/introduction-to-recursion-2/": "GeeksforGeeks: Introduction to Recursion",
    "https://www.geeksforgeeks.org/dsa/backtracking-algorithms/": "GeeksforGeeks: Backtracking Algorithms",
    "https://www.geeksforgeeks.org/dsa/binary-heap/": "GeeksforGeeks: Binary Heap",
    "https://www.geeksforgeeks.org/dsa/kmp-algorithm-for-pattern-searching/": "GeeksforGeeks: KMP Pattern Searching",
    "https://visualgo.net/en/hashtable": "VisuAlgo: Hash Table Visualizer",
    "https://visualgo.net/en/sorting": "VisuAlgo: Sorting Algorithms Visualizer",
    "https://visualgo.net/en/list": "VisuAlgo: Stack, Queue & List Visualizer",
    "https://visualgo.net/en/recursion": "VisuAlgo: Recursion Tree Visualizer",
    "https://visualgo.net/en/heap": "VisuAlgo: Binary Heap Visualizer",
    "https://neetcode.io/roadmap": "NeetCode Interactive Roadmap",
    "https://neetcode.io/practice": "NeetCode Practice Sheets",
    "https://takeuforward.org/prep-hub/strivers-a2z-dsa-sheet": "takeUforward: Striver's A2Z DSA Sheet",
    "https://cp-algorithms.com/data_structures/stack_queue_modification.html": "CP-Algorithms: Min Stack / Min Queue",
    "https://cp-algorithms.com/string/prefix-function.html": "CP-Algorithms: KMP Prefix Function",
    "https://www.youtube.com/watch?v=n60Dn0UsbEk": "Kunal Kushwaha: Introduction to Arrays & ArrayList",
    "https://www.youtube.com/watch?v=37E9ckMDdTk": "takeUforward: Arrays Intro & Traversal Basics",
    "https://www.youtube.com/watch?v=1pkOgXD63yU": "NeetCode: Best Time to Buy & Sell Stock (LC 121)",
    "https://www.youtube.com/watch?v=9UtInBqnCgA": "NeetCode: Valid Anagram & Frequency Counting (LC 242)",
    "https://www.youtube.com/watch?v=jJXJ16kPFWg": "NeetCode: Valid Palindrome (LC 125)",
    "https://www.youtube.com/watch?v=KEs5UyBJ39g": "takeUforward: Hashing, Maps & Sets Fundamentals",
    "https://www.youtube.com/watch?v=3OamzN90kPg": "NeetCode: Contains Duplicate with Hash Set (LC 217)",
    "https://www.youtube.com/watch?v=KLlXCFG5TnA": "NeetCode: Two Sum with Hash Map (LC 1)",
    "https://www.youtube.com/watch?v=WnPLSRLSANE": "NeetCode: Missing Number (LC 268)",
    "https://www.youtube.com/watch?v=9kdHxplyl5I": "takeUforward: Intro to Two Pointers & Fixed Sliding Window",
    "https://www.youtube.com/watch?v=wvcQg43_V8U": "takeUforward: Move Zeroes & Array Pointer Patterns",
    "https://www.youtube.com/watch?v=P1Ic85RarKY": "NeetCode: Merge Sorted Array Two Pointers (LC 88)",
    "https://www.youtube.com/watch?v=HGk_ypEuS24": "takeUforward: Sorting Fundamentals (Selection, Bubble, Insertion)",
    "https://www.youtube.com/watch?v=MHf6awe89xw": "takeUforward: BS-1 Binary Search Introduction",
    "https://www.youtube.com/watch?v=K-RYzDZkzCI": "NeetCode: Search Insert Position (LC 35)",
    "https://www.youtube.com/watch?v=Cg_wWPHJ2Sk": "NeetCode: Valid Perfect Square Binary Search (LC 367)",
    "https://www.youtube.com/watch?v=DzMT3bDgVn0": "NeetCodeIO: Transpose Matrix (LC 867)",
    "https://www.youtube.com/watch?v=N0MgLvceX7M": "takeUforward: Matrix Traversal & In-Place Flags",
    "https://www.youtube.com/watch?v=Z0R2u6gd3GU": "takeUforward: Rotate Matrix Patterns",
    "https://www.youtube.com/watch?v=bNvIQI2wAjk": "NeetCode: Product of Array Except Self (LC 238)",
    "https://www.youtube.com/watch?v=AHZpyENo7k4": "takeUforward: Kadane's Algorithm — Maximum Subarray (LC 53)",
    "https://www.youtube.com/watch?v=xvNwoz-ufXA": "takeUforward: Subarray Sum Equals K (LC 560)",
    "https://www.youtube.com/watch?v=UuiTKBwPgAo": "NeetCode: Container With Most Water (LC 11)",
    "https://www.youtube.com/watch?v=-zSxTJkcdAo": "takeUforward: Longest Substring Without Repeating Characters (LC 3)",
    "https://www.youtube.com/watch?v=3E4JBHSLpYk": "takeUforward: Max Consecutive Ones III (LC 1004)",
    "https://www.youtube.com/watch?v=Ber2pi2C0j0": "NeetCode: Search a 2D Matrix (LC 74)",
    "https://www.youtube.com/watch?v=4sQL7R5ySUU": "NeetCode: First & Last Position in Sorted Array (LC 34)",
    "https://www.youtube.com/watch?v=5qGrJbHhqFs": "takeUforward: Search in Rotated Sorted Array (LC 33)",
    "https://www.youtube.com/watch?v=qyfekrNni90": "takeUforward: Koko Eating Bananas — BS on Answer (LC 875)",
    "https://www.youtube.com/watch?v=ogjf7ORKfd8": "takeUforward: Merge Sort & Custom Sorting Foundations",
    "https://www.youtube.com/watch?v=44H3cEC2fFM": "NeetCode: Merge Intervals (LC 56)",
    "https://www.youtube.com/watch?v=A8NUOmlwOlM": "NeetCode: Insert Interval (LC 57)",
    "https://www.youtube.com/watch?v=Yan0cv2cLy8": "NeetCode: Jump Game Greedy (LC 55)",
    "https://www.youtube.com/watch?v=xwjS0iZhw4I": "takeUforward: Valid Parentheses Stack (LC 20)",
    "https://www.youtube.com/watch?v=NdDIaH91P0g": "takeUforward: Implement Min Stack (LC 155)",
    "https://www.youtube.com/watch?v=iu0082c4HDE": "NeetCode: Evaluate Reverse Polish Notation (LC 150)",
    "https://www.youtube.com/watch?v=cTBiBSnjO3c": "NeetCode: Daily Temperatures — Monotonic Stack (LC 739)",
    "https://www.youtube.com/watch?v=7PrncD7v9YQ": "takeUforward: Next Greater Element II (LC 503)",
    "https://www.youtube.com/watch?v=yVdKa8dnKiE": "takeUforward: Re 1 — Introduction to Recursion & Call Stack",
    "https://www.youtube.com/watch?v=REOH22Xwdkk": "NeetCode: Subsets Backtracking (LC 78)",
    "https://www.youtube.com/watch?v=RIn3gOkbhQE": "takeUforward: Subsets II Duplicate Pruning (LC 90)",
    "https://www.youtube.com/watch?v=s7AvT7cGdSo": "NeetCode: Permutations Backtracking (LC 46)",
    "https://www.youtube.com/watch?v=GBKI9VSKdGg": "NeetCode: Combination Sum (LC 39)",
    "https://www.youtube.com/watch?v=3jvWodd7ht0": "NeetCode: Palindrome Partitioning (LC 131)",
    "https://www.youtube.com/watch?v=frf7qxiN2qU": "takeUforward: Prefix Sum & Hashing Subarray Patterns",
    "https://www.youtube.com/watch?v=XnMdNUkX6VM": "takeUforward: Binary Subarrays With Sum (LC 930)",
    "https://www.youtube.com/watch?v=lXVy6YWFcRM": "NeetCode: Maximum Product Subarray (LC 152)",
    "https://www.youtube.com/watch?v=j_QOv9OT9Og": "takeUforward: Count Number of Nice Subarrays (LC 1248)",
    "https://www.youtube.com/watch?v=7wYGbV_LsX4": "takeUforward: Subarrays with K Different Integers (LC 992)",
    "https://www.youtube.com/watch?v=cXxmbemS6XM": "takeUforward: Find Peak Element (LC 162)",
    "https://www.youtube.com/watch?v=w2G2W8l__pc": "takeUforward: Search in Rotated Sorted Array II (LC 81)",
    "https://www.youtube.com/watch?v=AZOmHuHadxQ": "takeUforward: Single Element in a Sorted Array (LC 540)",
    "https://www.youtube.com/watch?v=TXAuxeYBTdg": "takeUforward: Minimum Days to Make m Bouquets (LC 1482)",
    "https://www.youtube.com/watch?v=q6IEA26hvXc": "NeetCode: Median of Two Sorted Arrays (LC 4)",
    "https://www.youtube.com/watch?v=eay-zoSRkVc": "takeUforward: Online Stock Span (LC 901)",
    "https://www.youtube.com/watch?v=jmbuRzYPGrg": "takeUforward: Remove K Digits (LC 402)",
    "https://www.youtube.com/watch?v=v0e8p9JCgRc": "takeUforward: Sum of Subarray Minimums (LC 907)",
    "https://www.youtube.com/watch?v=Bzat9vgD0fs": "takeUforward: Largest Rectangle in Histogram (LC 84)",
    "https://www.youtube.com/watch?v=DfljaUwZsOk": "NeetCode: Sliding Window Maximum — Monotonic Deque (LC 239)",
    "https://www.youtube.com/watch?v=hW8PrQrvMNc": "Aditya Verma: Heap Introduction & Identification",
    "https://www.youtube.com/watch?v=YPTqKIgVk-k": "NeetCode: Top K Frequent Elements (LC 347)",
    "https://www.youtube.com/watch?v=XC4EotTewro": "Aditya Verma: K Closest Points to Origin (LC 973)",
    "https://www.youtube.com/watch?v=XEmy13g1Qxc": "NeetCode: Kth Largest Element in an Array (LC 215)",
    "https://www.youtube.com/watch?v=s8p8ukTyA2I": "NeetCode: Task Scheduler (LC 621)",
    "https://www.youtube.com/watch?v=itmhHWaHupI": "NeetCode: Find Median from Data Stream — Two Heaps (LC 295)",
    "https://www.youtube.com/watch?v=qhBVWf0YafA": "NeetCode: Permutations II (LC 47)",
    "https://www.youtube.com/watch?v=rSA3t6BDDwg": "NeetCode: Combination Sum II (LC 40)",
    "https://www.youtube.com/watch?v=0snEunUacZY": "NeetCode: Letter Combinations of a Phone Number (LC 17)",
    "https://www.youtube.com/watch?v=pfiQ_PS1g8E": "NeetCode: Word Search (LC 79)",
    "https://www.youtube.com/watch?v=61tN4YEdiTM": "NeetCode: Restore IP Addresses (LC 93)",
    "https://www.youtube.com/watch?v=Ph95IHmRp5M": "NeetCode: N-Queens (LC 51)",
    "https://www.youtube.com/watch?v=XYQecbcd6_c": "NeetCode: Longest Palindromic Substring (LC 5)",
    "https://www.youtube.com/watch?v=4RACzI5-du8": "NeetCode: Palindromic Substrings (LC 647)",
    "https://www.youtube.com/watch?v=V5-7GzOfADQ": "Abdul Bari: Knuth-Morris-Pratt (KMP) Prefix Function",
  };

  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (v === null || v === undefined) continue;
        if (k === "className") node.className = v;
        else if (k === "textContent") node.textContent = v;
        else node.setAttribute(k, String(v));
      }
    }
    if (children) {
      for (const ch of Array.isArray(children) ? children : [children]) {
        if (ch !== null && ch !== undefined) {
          node.appendChild(typeof ch === "string" ? document.createTextNode(ch) : ch);
        }
      }
    }
    return node;
  }

  function renderLinkList(semiStr) {
    const urls = (semiStr || "").split(";").map((s) => s.trim()).filter(Boolean);
    const ul = el("ul", { className: "resource-list" });
    for (const u of urls) {
      const label = (DATA && DATA.url_labels && DATA.url_labels[u]) || URL_LABELS[u] || u;
      ul.appendChild(
        el("li", null, el("a", { href: u, target: "_blank", rel: "noopener noreferrer" }, label))
      );
    }
    return ul;
  }

  function diffBadgeClass(diff) {
    if (diff === "Easy") return "badge badge-easy";
    if (diff === "Medium") return "badge badge-medium";
    return "badge badge-hard";
  }

  function makeTabKeyboardHandler(tablist, getTabs, onSelect) {
    tablist.addEventListener("keydown", (e) => {
      const tabs = getTabs();
      const idx = tabs.indexOf(document.activeElement);
      if (idx === -1) return;
      let next = -1;
      if (e.key === "ArrowRight") next = (idx + 1) % tabs.length;
      else if (e.key === "ArrowLeft") next = (idx - 1 + tabs.length) % tabs.length;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = tabs.length - 1;
      if (next !== -1) {
        e.preventDefault();
        tabs[next].focus();
        onSelect(next);
      }
    });
  }

  // Render Level Page
  function initLevelPage(levelName) {
    const root = document.getElementById("level-app");
    if (!root || !DATA) return;

    const meta = DATA.levels[levelName];
    const levelQuestions = DATA.questions.filter((q) => q.level === levelName);
    const levelResources = DATA.resources.filter((r) => r.level === levelName);
    const solvedSet = loadSolvedSet();

    let activeWeek = 1;
    let activeSubTab = "problems"; // "problems" | "resources"

    // Header
    const header = el("section", { className: "level-header" });
    const progressText = el("span", { id: "level-progress-text" });
    const progressFill = el("div", { className: "progress-fill", id: "level-progress-fill" });

    function refreshProgress() {
      const solvedCount = levelQuestions.filter((q) => solvedSet.has(`${q.level}:${q.slot}`)).length;
      const pct = Math.round((solvedCount / levelQuestions.length) * 100);
      progressText.textContent = `${solvedCount} / ${levelQuestions.length} solved (${pct}%)`;
      progressFill.style.inlineSize = `${pct}%`;
    }

    header.appendChild(
      el("div", { className: "level-header-top" }, [
        el("div", null, [
          el("h1", { textContent: meta.title }),
          el("p", { className: "lead", textContent: meta.subtitle }),
          el("div", { className: "week-bar-meta", style: "margin-top:0.75rem" }, [
            el("span", { className: "badge badge-accent", textContent: meta.difficulty_summary }),
          ]),
        ]),
        el("div", { className: "progress-box" }, [
          el("div", { className: "progress-row" }, [el("span", { textContent: "Your Progress" }), progressText]),
          el("div", { className: "progress-bar" }, progressFill),
        ]),
      ])
    );

    const scopeDetails = el("details", { className: "scope-details" }, [
      el("summary", { textContent: "Track Scope, Starting & Ending Goals" }),
      el("div", { className: "scope-grid" }, [
        el("div", null, [el("strong", { textContent: "Starting Point: " }), meta.starting_point]),
        el("div", null, [el("strong", { textContent: "Ending Goal: " }), meta.ending_point]),
        el("div", null, [el("strong", { textContent: "Allowed Tools: " }), meta.allowed_tools]),
        el("div", null, [el("strong", { textContent: "Excluded in Track: " }), meta.excluded_tools]),
      ]),
    ]);
    header.appendChild(scopeDetails);

    // Week Tabs
    const weekTablist = el("div", {
      className: "tablist",
      role: "tablist",
      "aria-label": `${levelName} Weeks`,
    });

    const weekButtons = [];
    for (let w = 1; w <= 6; w++) {
      const btn = el("button", {
        type: "button",
        className: "tab-btn",
        role: "tab",
        id: `week-tab-${w}`,
        "aria-selected": w === activeWeek ? "true" : "false",
        tabindex: w === activeWeek ? "0" : "-1",
        textContent: `Week ${w}`,
      });
      btn.addEventListener("click", () => selectWeek(w));
      weekButtons.push(btn);
      weekTablist.appendChild(btn);
    }

    makeTabKeyboardHandler(weekTablist, () => weekButtons, (idx) => selectWeek(idx + 1));

    // Week Content Mount
    const weekPanel = el("div", { role: "tabpanel", id: "week-panel" });

    function selectWeek(w) {
      activeWeek = w;
      weekButtons.forEach((b, i) => {
        const sel = i + 1 === w;
        b.setAttribute("aria-selected", String(sel));
        b.setAttribute("tabindex", sel ? "0" : "-1");
        if (sel) b.scrollIntoView({ block: "nearest", inline: "nearest" });
      });
      renderWeekBody();
    }

    function selectSubTab(tab) {
      activeSubTab = tab;
      renderWeekBody();
    }

    function renderProblemCard(q) {
      const key = `${q.level}:${q.slot}`;
      const isSolved = solvedSet.has(key);
      const card = el("article", { className: `problem-card${isSolved ? " is-solved" : ""}` });

      const checkbox = el("input", {
        type: "checkbox",
        className: "solve-check",
        "aria-label": `Mark ${q.slot} ${q.title} as solved`,
      });
      checkbox.checked = isSolved;
      checkbox.addEventListener("change", () => {
        if (checkbox.checked) solvedSet.add(key);
        else solvedSet.delete(key);
        saveSolvedSet(solvedSet);
        card.classList.toggle("is-solved", checkbox.checked);
        refreshProgress();
      });

      const body = el("div");
      body.appendChild(
        el("div", { className: "problem-top" }, [
          el("div", { className: "problem-title-row" }, [
            el("span", { className: "slot-code", textContent: q.slot }),
            el(
              "a",
              {
                className: "problem-link",
                href: q.url,
                target: "_blank",
                rel: "noopener noreferrer",
              },
              `${q.lc_number}. ${q.title}`
            ),
          ]),
          el("div", { className: "problem-badges" }, [
            el("span", { className: diffBadgeClass(q.difficulty), textContent: q.difficulty }),
            el("span", { className: "badge", textContent: `${q.points} pts` }),
            el("span", { className: "badge", textContent: `AC ${q.acceptance_pct}` }),
          ]),
        ])
      );

      body.appendChild(
        el("p", { className: "station-line" }, [
          el("strong", { textContent: "Station focus: " }),
          q.station_question,
        ])
      );

      const topicRow = el("div", { className: "topic-pills" });
      topicRow.appendChild(
        el("span", { className: "badge badge-accent", textContent: q.data_structure_or_algorithm })
      );
      for (const t of q.algo_arena_topics.split(";").map((s) => s.trim()).filter(Boolean)) {
        topicRow.appendChild(el("span", { className: "badge", textContent: t }));
      }
      body.appendChild(topicRow);

      const qm = DATA && DATA.question_modules && DATA.question_modules[key];
      if (qm) {
        const learnChildren = [
          el("strong", { textContent: `Learn Concept (${qm.concept_name}): ` }),
          el(
            "a",
            { href: qm.learn_video_url, target: "_blank", rel: "noopener noreferrer" },
            (DATA.url_labels && DATA.url_labels[qm.learn_video_url]) || qm.learn_video_label || "Concept Video"
          ),
          " · ",
          el(
            "a",
            { href: qm.learn_doc_url, target: "_blank", rel: "noopener noreferrer" },
            (DATA.url_labels && DATA.url_labels[qm.learn_doc_url]) || qm.learn_doc_label || "Concept Guide"
          ),
        ];
        body.appendChild(el("div", { className: "problem-walkthrough" }, learnChildren));
      }

      const detailsBody = el("div", { className: "problem-details-body" }, [
        el("div", null, [el("strong", { textContent: "Intended Approach: " }), q.approach]),
      ]);
      if (qm && qm.solution_video_url) {
        detailsBody.appendChild(
          el("div", { style: "margin-top:0.35rem" }, [
            el("strong", { textContent: "Solution Walkthrough: " }),
            el(
              "a",
              { href: qm.solution_video_url, target: "_blank", rel: "noopener noreferrer" },
              (DATA.url_labels && DATA.url_labels[qm.solution_video_url]) || qm.solution_video_label || "Video Solution"
            ),
            " · ",
            el(
              "a",
              { href: qm.solution_doc_url, target: "_blank", rel: "noopener noreferrer" },
              (DATA.url_labels && DATA.url_labels[qm.solution_doc_url]) || qm.solution_doc_label || "C++ / Java / Python Code"
            ),
          ])
        );
      }
      detailsBody.appendChild(
        el("div", { style: "margin-top:0.25rem" }, [
          el("strong", { textContent: "LeetCode Tags: " }),
          q.lc_topic_tags,
        ])
      );
      if (q.notes) {
        detailsBody.appendChild(
          el("div", { style: "margin-top:0.25rem" }, [el("strong", { textContent: "Audit Note: " }), q.notes])
        );
      }

      body.appendChild(
        el("details", { className: "problem-details" }, [
          el("summary", { textContent: "Approach, Metadata & Solution" }),
          detailsBody,
        ])
      );

      card.appendChild(checkbox);
      card.appendChild(body);
      return card;
    }

    function renderWeekBody() {
      weekPanel.innerHTML = "";
      weekPanel.setAttribute("aria-labelledby", `week-tab-${activeWeek}`);

      const wQuestions = levelQuestions.filter((q) => Number(q.week) === activeWeek);
      const wRes = levelResources.find((r) => Number(r.week) === activeWeek);
      const weekTheme = wQuestions[0]?.week_theme || "";
      const weekPts = wQuestions.reduce((sum, q) => sum + Number(q.points), 0);
      const weekMinutes = wQuestions.reduce(
        (sum, q) => sum + (q.difficulty === "Easy" ? 30 : q.difficulty === "Medium" ? 45 : 60),
        0
      );

      // Week Bar with Sub-tabs (Problems | Resources)
      const subTablist = el("div", {
        className: "sub-tablist",
        role: "tablist",
        "aria-label": `Week ${activeWeek} view`,
      });
      const probTab = el("button", {
        type: "button",
        className: "sub-tab-btn",
        role: "tab",
        id: "subtab-problems",
        "aria-selected": activeSubTab === "problems" ? "true" : "false",
        tabindex: activeSubTab === "problems" ? "0" : "-1",
        textContent: "Practice Problems (6)",
      });
      const resTab = el("button", {
        type: "button",
        className: "sub-tab-btn",
        role: "tab",
        id: "subtab-resources",
        "aria-selected": activeSubTab === "resources" ? "true" : "false",
        tabindex: activeSubTab === "resources" ? "0" : "-1",
        textContent: "Learning Resources",
      });
      probTab.addEventListener("click", () => selectSubTab("problems"));
      resTab.addEventListener("click", () => selectSubTab("resources"));
      subTablist.appendChild(probTab);
      subTablist.appendChild(resTab);
      makeTabKeyboardHandler(subTablist, () => [probTab, resTab], (i) =>
        selectSubTab(i === 0 ? "problems" : "resources")
      );

      weekPanel.appendChild(
        el("div", { className: "week-bar" }, [
          el("div", null, [
            el("h2", { style: "margin:0", textContent: `Week ${activeWeek}: ${weekTheme}` }),
            el("div", { className: "week-bar-meta" }, [
              el("span", { className: "badge", textContent: `${weekPts} pts` }),
              el("span", { className: "badge", textContent: `~${(weekMinutes / 60).toFixed(2).replace(/\.00$/, "")} hrs estimated` }),
            ]),
          ]),
          subTablist,
        ])
      );

      if (activeSubTab === "problems") {
        const setA = wQuestions.filter((q) => q.set === "A");
        const setB = wQuestions.filter((q) => q.set === "B");

        function buildSetStrip(labelPrefix, title, summary, vidsStr, docsStr) {
          if (!title) return null;
          const urls = `${vidsStr || ""};${docsStr || ""}`.split(";").map((s) => s.trim()).filter(Boolean);
          const linkRow = el("div", { className: "set-study-links" });
          urls.forEach((u, idx) => {
            if (idx > 0) linkRow.appendChild(document.createTextNode(" · "));
            const lbl = (DATA && DATA.url_labels && DATA.url_labels[u]) || URL_LABELS[u] || u;
            linkRow.appendChild(el("a", { href: u, target: "_blank", rel: "noopener noreferrer" }, lbl));
          });
          return el("div", { className: "set-study-strip" }, [
            el("div", null, [el("strong", { textContent: `${labelPrefix}: ${title} — ` }), summary]),
            linkRow,
          ]);
        }

        const secA = el("section", { className: "set-section" }, [
          el("div", { className: "set-heading" }, [
            el("h3", { textContent: "Set A — Core Concepts (A1–A3)" }),
            el("span", { textContent: "Learn & apply the week's primary pattern" }),
          ]),
          wRes ? buildSetStrip("Set A Learning Module", wRes.set_a_concept_title, wRes.set_a_concept_summary, wRes.set_a_concept_videos, wRes.set_a_concept_docs) : null,
          el("div", { className: "problem-list" }, setA.map(renderProblemCard)),
        ]);

        const secB = el("section", { className: "set-section" }, [
          el("div", { className: "set-heading" }, [
            el("h3", { textContent: "Set B — Variations & Application (B1–B3)" }),
            el("span", { textContent: "Recognize the pattern in new contexts" }),
          ]),
          wRes ? buildSetStrip("Set B Learning Module", wRes.set_b_concept_title, wRes.set_b_concept_summary, wRes.set_b_concept_videos, wRes.set_b_concept_docs) : null,
          el("div", { className: "problem-list" }, setB.map(renderProblemCard)),
        ]);

        weekPanel.appendChild(secA);
        weekPanel.appendChild(secB);
      } else if (wRes) {
        const basicsCard = el("div", { className: "resource-card" }, [
          el("h3", { textContent: "1. Week Foundation Basics" }),
          el("p", { textContent: wRes.concepts_to_learn_first }),
        ]);
        if (wRes.foundational_videos) {
          basicsCard.appendChild(renderLinkList(wRes.foundational_videos));
        }

        const setACard = el("div", { className: "resource-card" }, [
          el("h3", { textContent: `3. Set A Module: ${wRes.set_a_concept_title || "Core Concepts"}` }),
          el("p", { textContent: wRes.set_a_concept_summary || "" }),
          renderLinkList(`${wRes.set_a_concept_videos || ""}; ${wRes.set_a_concept_docs || ""}; ${wRes.set_a_videos || ""}`),
        ]);

        const setBCard = el("div", { className: "resource-card" }, [
          el("h3", { textContent: `4. Set B Module: ${wRes.set_b_concept_title || "Pattern Application"}` }),
          el("p", { textContent: wRes.set_b_concept_summary || "" }),
          renderLinkList(`${wRes.set_b_concept_videos || ""}; ${wRes.set_b_concept_docs || ""}; ${wRes.set_b_videos || ""}`),
        ]);

        const grid = el("div", { className: "resource-grid" }, [
          basicsCard,
          el("div", { className: "resource-card" }, [
            el("h3", { textContent: "2. W3Schools (DSA / C++ / Java)" }),
            renderLinkList(wRes.w3schools_or_docs),
          ]),
          setACard,
          setBCard,
        ]);
        weekPanel.appendChild(grid);
      }
    }

    refreshProgress();
    root.appendChild(header);
    root.appendChild(weekTablist);
    root.appendChild(weekPanel);
    renderWeekBody();
  }

  // Render Overview Page Roadmap Table
  function initOverviewPage() {
    const tbody = document.getElementById("overview-roadmap-body");
    if (!tbody || !DATA) return;

    for (let w = 1; w <= 6; w++) {
      const b = DATA.questions.find((q) => q.level === "Beginner" && Number(q.week) === w);
      const i = DATA.questions.find((q) => q.level === "Intermediate" && Number(q.week) === w);
      const a = DATA.questions.find((q) => q.level === "Advanced" && Number(q.week) === w);
      tbody.appendChild(
        el("tr", null, [
          el("th", { scope: "row", textContent: `Week ${w}` }),
          el("td", null, el("a", { href: "beginner.html" }, b?.week_theme || "")),
          el("td", null, el("a", { href: "intermediate.html" }, i?.week_theme || "")),
          el("td", null, el("a", { href: "advanced.html" }, a?.week_theme || "")),
        ])
      );
    }
  }

  // Render Proposal Page Tables & Print Action
  function initProposalPage() {
    const printBtn = document.getElementById("print-proposal-btn");
    if (printBtn) {
      printBtn.addEventListener("click", () => window.print());
    }

    const matrixBody = document.getElementById("proposal-matrix-body");
    if (matrixBody && DATA) {
      for (let w = 1; w <= 6; w++) {
        const b = DATA.questions.find((q) => q.level === "Beginner" && Number(q.week) === w);
        const i = DATA.questions.find((q) => q.level === "Intermediate" && Number(q.week) === w);
        const a = DATA.questions.find((q) => q.level === "Advanced" && Number(q.week) === w);
        matrixBody.appendChild(
          el("tr", null, [
            el("th", { scope: "row", textContent: `Week ${w}` }),
            el("td", { textContent: `${b?.week_theme} (6 Easy · 3.0 hrs)` }),
            el("td", {
              textContent: `${i?.week_theme} (${w <= 2 ? "2E, 4M · 4.0 hrs" : "1E, 5M · 4.25 hrs"})`,
            }),
            el("td", {
              textContent: `${a?.week_theme} (${[3, 4, 6].includes(w) ? "4M, 2H · 5.0 hrs" : "5M, 1H · 4.75 hrs"})`,
            }),
          ])
        );
      }
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initMobileNav();
    const pageLevel = document.body.getAttribute("data-level");
    if (pageLevel) initLevelPage(pageLevel);
    initOverviewPage();
    initProposalPage();
  });
})();
