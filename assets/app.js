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
    "https://www.youtube.com/playlist?list=PLgUwDviBIf0rENwdL0nEH0uGom9no0nyB": "YouTube — takeUforward: Arrays Playlist",
    "https://www.youtube.com/playlist?list=PL9gnSGHSqcnr_DxHsP7AW9ftq0AtAyYqJ": "YouTube — Kunal Kushwaha: Java + DSA Course",
    "https://www.youtube.com/playlist?list=PLgUwDviBIf0oF6QL8m22w1hIDC1vJ_BHz": "YouTube — takeUforward: Strivers A2Z DSA Course",
    "https://www.youtube.com/playlist?list=PLot-Xpze53ldVwtstag2TL4HQhAnC8ATf": "YouTube — NeetCode: Blind 75 Solutions",
    "https://www.youtube.com/playlist?list=PLgUwDviBIf0q7vrFA_HEWcqRqMpCXzYAL": "YouTube — takeUforward: Two Pointers & Sliding Window",
    "https://www.youtube.com/playlist?list=PLot-Xpze53leOBgcVsJBEGrHPd_7x_koV": "YouTube — NeetCode: Sliding Window",
    "https://www.youtube.com/playlist?list=PLgUwDviBIf0pMFMWuuvDNMAkoQFi-h0ZF": "YouTube — takeUforward: Binary Search (Beginner to Advanced)",
    "https://www.youtube.com/playlist?list=PL_z_8CaSLPWeYfhtuKHj-9MpYb6XQJ_f2": "YouTube — Aditya Verma: Binary Search",
    "https://www.youtube.com/playlist?list=PLot-Xpze53leNZQd0iINpD-MAhMOMzWvO": "YouTube — NeetCode: Binary Search",
    "https://www.youtube.com/playlist?list=PLgUwDviBIf0pmWCl2nepwGDO05a0-7EfJ": "YouTube — takeUforward: Greedy Algorithms",
    "https://www.youtube.com/playlist?list=PLDN4rrl48XKpZkf03iYFl-O29szjTrs_O": "YouTube — Abdul Bari: Algorithms",
    "https://www.youtube.com/playlist?list=PLgUwDviBIf0pOd5zvVVSzgpo6BaCpHT9c": "YouTube — takeUforward: Stack & Queue",
    "https://www.youtube.com/playlist?list=PL_z_8CaSLPWdeOezg68SKkeLN4-T_jNHd": "YouTube — Aditya Verma: Stack Playlist",
    "https://www.youtube.com/playlist?list=PLot-Xpze53lfxD6l5pAGvCD4nPvWKU8Qo": "YouTube — NeetCode: Stack Problems",
    "https://www.youtube.com/playlist?list=PLgUwDviBIf0rGlzIn_7rsaR2FQ5e6ZOL9": "YouTube — takeUforward: Recursion & Backtracking",
    "https://www.youtube.com/playlist?list=PLot-Xpze53lf5C3HSjCnyFghlW0G1HHXo": "YouTube — NeetCode: Backtracking",
    "https://www.youtube.com/playlist?list=PL_z_8CaSLPWdtY9W22VjnPxG30CXNZpI9": "YouTube — Aditya Verma: Heap Playlist",
    "https://www.youtube.com/playlist?list=PLot-Xpze53lfJlNm5S0fq3AmoyugNGqPk": "YouTube — NeetCode 150 Review",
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
    const urls = semiStr.split(";").map((s) => s.trim()).filter(Boolean);
    const ul = el("ul", { className: "resource-list" });
    for (const u of urls) {
      const label = URL_LABELS[u] || u;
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
          el("div", { className: "eyebrow", textContent: `GDGoC ITER, SOA · Algo Arena` }),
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

      const detailsBody = el("div", { className: "problem-details-body" }, [
        el("div", null, [el("strong", { textContent: "Intended Approach: " }), q.approach]),
        el("div", { style: "margin-top:0.25rem" }, [
          el("strong", { textContent: "LeetCode Tags: " }),
          q.lc_topic_tags,
        ]),
      ]);
      if (q.notes) {
        detailsBody.appendChild(
          el("div", { style: "margin-top:0.25rem" }, [el("strong", { textContent: "Audit Note: " }), q.notes])
        );
      }

      body.appendChild(
        el("details", { className: "problem-details" }, [
          el("summary", { textContent: "Approach & Metadata" }),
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

        const secA = el("section", { className: "set-section" }, [
          el("div", { className: "set-heading" }, [
            el("h3", { textContent: "Set A — Core Concepts (A1–A3)" }),
            el("span", { textContent: "Learn & apply the week's primary pattern" }),
          ]),
          el("div", { className: "problem-list" }, setA.map(renderProblemCard)),
        ]);

        const secB = el("section", { className: "set-section" }, [
          el("div", { className: "set-heading" }, [
            el("h3", { textContent: "Set B — Variations & Application (B1–B3)" }),
            el("span", { textContent: "Recognize the pattern in new contexts" }),
          ]),
          el("div", { className: "problem-list" }, setB.map(renderProblemCard)),
        ]);

        weekPanel.appendChild(secA);
        weekPanel.appendChild(secB);
      } else if (wRes) {
        const grid = el("div", { className: "resource-grid" }, [
          el("div", { className: "resource-card" }, [
            el("h3", { textContent: "1. Concepts to Learn First" }),
            el("p", { textContent: wRes.concepts_to_learn_first }),
          ]),
          el("div", { className: "resource-card" }, [
            el("h3", { textContent: "2. W3Schools & Language Basics" }),
            renderLinkList(wRes.w3schools_or_docs),
          ]),
          el("div", { className: "resource-card" }, [
            el("h3", { textContent: "3. Visualizers & Reference Articles" }),
            renderLinkList(wRes.interactive_or_article),
          ]),
          el("div", { className: "resource-card" }, [
            el("h3", { textContent: "4. YouTube Playlists" }),
            renderLinkList(wRes.youtube_playlists),
          ]),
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
