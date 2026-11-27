window.PREP_DATA = {
  rounds: [
    {
      id: "all",
      title: "All Rounds",
      icon: "🎯",
      desc: "Complete campus placement Q&A bank"
    },
    {
      id: "aptitude",
      title: "Aptitude",
      icon: "🧮",
      desc: "Quant, Probability, Puzzles & Verbal"
    },
    {
      id: "dsa",
      title: "DSA & Coding",
      icon: "💻",
      desc: "Arrays, Trees, Graphs & Dynamic Programming"
    },
    {
      id: "cs-core",
      title: "CS Core",
      icon: "🗄️",
      desc: "DBMS, SQL, OS, Networks & OOPs"
    },
    {
      id: "gd",
      title: "GD & Case",
      icon: "🗣️",
      desc: "Group Discussion topics & case frameworks"
    },
    {
      id: "hr",
      title: "HR & Behavioral",
      icon: "🤝",
      desc: "STAR answers, resume & tricky HR Qs"
    }
  ],

  qaList: [
    // ================= APTITUDE & REASONING =================
    {
      id: "apt-1",
      round: "aptitude",
      subtopic: "Time & Work",
      difficulty: "Easy",
      question: "A can finish a task in 12 days and B in 18 days. They work together for 4 days, then A leaves. In how many more days will B finish the remaining work?",
      summary: "Use the LCM total-work method: total work = 36 units. B finishes the remaining work in 8 more days.",
      answer: "Take LCM(12, 18) = 36 units as total work.\n• A's 1-day rate = 36 / 12 = 3 units/day\n• B's 1-day rate = 36 / 18 = 2 units/day\n• Combined rate = 3 + 2 = 5 units/day",
      bullets: [
        "Work done in 4 days together = 4 × 5 = 20 units.",
        "Remaining work = 36 − 20 = 16 units.",
        "Time taken by B alone = 16 / 2 = 8 days."
      ],
      tip: "Avoid fraction addition in timed OAs—always assume Total Work = LCM of given days for instant mental math."
    },
    {
      id: "apt-2",
      round: "aptitude",
      subtopic: "Profit & Percentage",
      difficulty: "Medium",
      question: "A shopkeeper marks an item 40% above cost price and offers a 20% discount. What is the net profit percentage?",
      summary: "Assume Cost Price (CP) = 100. Marked Price = 140, Selling Price = 112 → 12% profit.",
      answer: "Let CP = 100.\n• Marked Price (MP) = 100 + 40% of 100 = 140.\n• Discount = 20% of 140 = 28.\n• Selling Price (SP) = 140 − 28 = 112.\n• Net Profit% = (112 − 100) / 100 × 100 = 12%.",
      bullets: [
        "Successive percentage shortcut: a + b + (ab / 100).",
        "Here a = +40, b = −20 → 40 − 20 + (40 × −20)/100 = 20 − 8 = +12%."
      ],
      tip: "Double-check the sign in the successive percentage formula when discounts or losses are involved."
    },
    {
      id: "apt-3",
      round: "aptitude",
      subtopic: "Probability",
      difficulty: "Medium",
      question: "Two fair six-sided dice are thrown simultaneously. What is the probability that the sum of the numbers is at least 10?",
      summary: "There are 6 favorable outcomes out of 36 total outcomes → Probability = 6/36 = 1/6.",
      answer: "Total outcomes when rolling two dice = 6 × 6 = 36.\nFavorable outcomes for sum ≥ 10:",
      bullets: [
        "Sum = 10: (4,6), (5,5), (6,4) → 3 outcomes",
        "Sum = 11: (5,6), (6,5) → 2 outcomes",
        "Sum = 12: (6,6) → 1 outcome",
        "Total favorable = 3 + 2 + 1 = 6 → P = 6 / 36 = 1 / 6."
      ],
      tip: "Memorize the triangle distribution for two-dice sums: counts for sums 2..12 go 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1."
    },
    {
      id: "apt-4",
      round: "aptitude",
      subtopic: "Speed, Time & Distance",
      difficulty: "Medium",
      question: "A train 150 m long passes a pole in 10 seconds and a platform in 25 seconds. What is the length of the platform?",
      summary: "Speed = 15 m/s. Distance covered in 25 s = 375 m, so platform length = 375 − 150 = 225 m.",
      answer: "When passing a pole, the train covers only its own length.\n• Train speed = 150 m / 10 s = 15 m/s.\nWhen passing a platform, it covers (train length + platform length) in 25 s.\n• Total distance = 15 × 25 = 375 m.\n• Platform length = 375 − 150 = 225 m.",
      bullets: [
        "Shortcut: Extra 15 seconds (25 − 10) are spent solely crossing the platform.",
        "Platform length = 15 m/s × 15 s = 225 m."
      ],
      tip: "Convert km/h to m/s by multiplying by 5/18, and m/s to km/h by multiplying by 18/5."
    },
    {
      id: "apt-5",
      round: "aptitude",
      subtopic: "Logical Puzzle",
      difficulty: "Hard",
      question: "Classic Interview Puzzle: You have 8 identical-looking balls; 1 is slightly heavier. Using a balance scale, what is the minimum number of weighings needed to guarantee finding the heavy ball?",
      summary: "Minimum 2 weighings by splitting into groups of 3, 3, and 2.",
      answer: "Weighing 1: Put 3 balls on the left pan and 3 balls on the right pan (leave 2 aside).",
      bullets: [
        "Case A (Left and Right balance): The heavy ball is among the 2 left aside. Weighing 2 compares those 2 balls directly → heavier one wins.",
        "Case B (One side of 3 is heavier): Take the heavier group of 3. Weighing 2 puts 1 ball on left, 1 on right, 1 aside. If one dips, it's the heavy ball; if they balance, the one left aside is the heavy ball."
      ],
      tip: "Each balance weighing has 3 outcomes (Left, Right, Equal), so k weighings can distinguish up to 3^k cases (3² = 9 ≥ 8)."
    },
    {
      id: "apt-6",
      round: "aptitude",
      subtopic: "Verbal & Reasoning",
      difficulty: "Easy",
      question: "How do you quickly solve Para-Jumble questions in placement aptitude tests?",
      summary: "Anchor on Opening Sentence → Mandatory Pairs (Pronoun/Chronology) → Concluding Link.",
      answer: "Follow a 3-step elimination strategy instead of reading every permutation:",
      bullets: [
        "1. Find the independent opener: Introduces a topic/noun without starting with 'However', 'They', 'This', or 'Therefore'.",
        "2. Build mandatory pairs: Match pronouns ('Elon Musk' → 'He'), acronyms ('Artificial Intelligence' → 'AI'), and cause-effect words.",
        "3. Spot the conclusion: Sentences starting with 'Thus', 'Consequently', or summarizing future impact almost always go last."
      ],
      tip: "Once you lock even one mandatory pair (e.g., B-D), eliminate 2–3 MCQ options immediately."
    },

    // ================= DSA & CODING =================
    {
      id: "dsa-1",
      round: "dsa",
      subtopic: "Arrays & Hashing",
      difficulty: "Easy",
      question: "Given an integer array nums and an integer target, return indices of the two numbers that add up to target in O(n) time.",
      summary: "Use a HashMap storing value → index. For each num, check if (target - num) already exists.",
      answer: "A brute-force nested loop takes O(n²) time. By storing previously seen elements in a hash map, each lookup takes O(1) average time.",
      bullets: [
        "Time Complexity: O(n) single pass.",
        "Space Complexity: O(n) for the hash map."
      ],
      codeLang: "javascript",
      code: `function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) {
      return [seen.get(need), i];
    }
    seen.set(nums[i], i);
  }
  return [];
}`,
      tip: "Always clarify with the interviewer whether the array is sorted (if sorted, Two Pointers achieves O(1) extra space)."
    },
    {
      id: "dsa-2",
      round: "dsa",
      subtopic: "Arrays & DP",
      difficulty: "Medium",
      question: "Explain Kadane's Algorithm to find the maximum subarray sum.",
      summary: "Track current running sum; reset to 0 (or current element) whenever running sum hurts future sums.",
      answer: "At index i, either extend the previous subarray (curr + nums[i]) or start a fresh subarray at nums[i]. Handling all-negative arrays cleanly requires initializing both curr and best to nums[0].",
      bullets: [
        "Time Complexity: O(n)",
        "Space Complexity: O(1)"
      ],
      codeLang: "python",
      code: `def max_subarray(nums):
    curr = best = nums[0]
    for x in nums[1:]:
        curr = max(x, curr + x)
        best = max(best, curr)
    return best`,
      tip: "Interviewers often follow up with: 'How would you also return the start and end indices of that subarray?'"
    },
    {
      id: "dsa-3",
      round: "dsa",
      subtopic: "Linked Lists",
      difficulty: "Medium",
      question: "How do you detect a cycle in a linked list and find the starting node of the cycle using O(1) space?",
      summary: "Floyd's Tortoise and Hare: fast moves 2 steps, slow moves 1. After meeting, reset slow to head and move both 1 step.",
      answer: "Phase 1 (Detection): Move slow by 1 and fast by 2. If fast reaches null, no cycle exists. If slow === fast, a cycle exists.\nPhase 2 (Entry Point): Reset slow = head while keeping fast at the meeting point. Move both 1 step at a time; where they meet again is the cycle start.",
      bullets: [
        "Why it works: Distance from head to cycle start equals k * cycle_length minus distance from cycle start to meeting point.",
        "Time: O(n), Space: O(1)."
      ],
      codeLang: "cpp",
      code: `ListNode* detectCycle(ListNode* head) {
    ListNode *slow = head, *fast = head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) {
            slow = head;
            while (slow != fast) {
                slow = slow->next;
                fast = fast->next;
            }
            return slow;
        }
    }
    return nullptr;
}`,
      tip: "Walk through a small example (e.g., 3 → 2 → 0 → -4 → back to 2) so the interviewer sees you understand the math."
    },
    {
      id: "dsa-4",
      round: "dsa",
      subtopic: "Sliding Window",
      difficulty: "Medium",
      question: "Find the length of the longest substring without repeating characters.",
      summary: "Use a sliding window [left, right] with a map storing each character's last seen index.",
      answer: "Expand right pointer one character at a time. If s[right] was seen inside the current window (lastIndex >= left), jump left directly to lastIndex + 1.",
      bullets: [
        "Time Complexity: O(n) — each pointer moves at most n times.",
        "Space Complexity: O(min(n, alphabet_size))."
      ],
      codeLang: "javascript",
      code: `function lengthOfLongestSubstring(s) {
  const lastSeen = new Map();
  let left = 0, best = 0;
  for (let right = 0; right < s.length; right++) {
    const ch = s[right];
    if (lastSeen.has(ch) && lastSeen.get(ch) >= left) {
      left = lastSeen.get(ch) + 1;
    }
    lastSeen.set(ch, right);
    best = Math.max(best, right - left + 1);
  }
  return best;
}`,
      tip: "Note the crucial check `lastSeen.get(ch) >= left` so stale indices from before `left` don't move `left` backward."
    },
    {
      id: "dsa-5",
      round: "dsa",
      subtopic: "Trees",
      difficulty: "Medium",
      question: "How do you find the Lowest Common Ancestor (LCA) of two nodes p and q in a Binary Tree?",
      summary: "Recursively search left and right subtrees; if both return non-null, current node is the LCA.",
      answer: "Base case: if root is null, or root === p, or root === q, return root.\nRecurse left and right. If both left and right are non-null, p and q lie in different subtrees, so root is their LCA. Otherwise return whichever side is non-null.",
      bullets: [
        "Time Complexity: O(n) visiting each node at most once.",
        "Space Complexity: O(h) recursion stack (O(n) skewed, O(log n) balanced)."
      ],
      codeLang: "python",
      code: `def lowest_common_ancestor(root, p, q):
    if not root or root == p or root == q:
        return root
    left = lowest_common_ancestor(root.left, p, q)
    right = lowest_common_ancestor(root.right, p, q)
    if left and right:
        return root
    return left or right`,
      tip: "If the interviewer specifies a Binary Search Tree (BST), use BST ordering to solve it in O(h) time and O(1) iterative space!"
    },
    {
      id: "dsa-6",
      round: "dsa",
      subtopic: "Binary Search",
      difficulty: "Hard",
      question: "When should you apply 'Binary Search on Answer' and what is a classic example?",
      summary: "Use it when the answer lies in a monotonic range [low, high] and you can write an O(n) feasibility check.",
      answer: "Classic examples: Aggressive Cows, Allocate Minimum Pages, Koko Eating Bananas, Capacity to Ship Packages Within D Days.\nIf a capacity `mid` works, any larger capacity also works (monotonicity). Binary search finds the minimum valid capacity.",
      bullets: [
        "Step 1: Define tight search bounds [max(weights), sum(weights)].",
        "Step 2: Write `canShip(mid)` greedy check in O(n).",
        "Step 3: Total time O(n log(sum)), far faster than DP or brute force."
      ],
      tip: "Mentioning 'monotonic predicate function' immediately signals strong algorithmic maturity to interviewers."
    },
    {
      id: "dsa-7",
      round: "dsa",
      subtopic: "Dynamic Programming",
      difficulty: "Hard",
      question: "Explain the 0/1 Knapsack problem and how to optimize its space complexity from O(N × W) to O(W).",
      summary: "Use a 1D dp array of size W+1 and iterate capacity backward from W down to weight[i].",
      answer: "In 2D DP, dp[i][w] only depends on row i−1 (previous item). If we use a 1D array dp[w] and iterate w from W down to weight[i], dp[w - weight[i]] still holds the previous row's value (each item used at most once).",
      bullets: [
        "Forward loop (weight[i] → W) turns it into Unbounded Knapsack (unlimited item copies).",
        "Backward loop (W → weight[i]) preserves 0/1 constraint.",
        "Time: O(N × W), Space: O(W)."
      ],
      tip: "Always explain the 2D recurrence first before jumping to the 1D space optimization."
    },

    // ================= CS FUNDAMENTALS =================
    {
      id: "cs-1",
      round: "cs-core",
      subtopic: "DBMS & SQL",
      difficulty: "Easy",
      question: "What are ACID properties in DBMS? Explain each with a real-world banking example.",
      summary: "Atomicity, Consistency, Isolation, Durability ensure reliable database transactions.",
      answer: "Consider transferring ₹1,000 from Account A to Account B:",
      bullets: [
        "Atomicity (All or Nothing): Either both debit from A and credit to B happen, or neither happens.",
        "Consistency: Total balance across A + B before and after the transaction remains valid and follows constraints.",
        "Isolation: Concurrent transfers don't read partial/dirty balances from each other.",
        "Durability: Once committed, the transfer persists even if the server crashes immediately after."
      ],
      tip: "Be ready for follow-ups on Isolation Levels (Read Uncommitted, Read Committed, Repeatable Read, Serializable) and Dirty Reads."
    },
    {
      id: "cs-2",
      round: "cs-core",
      subtopic: "DBMS & SQL",
      difficulty: "Medium",
      question: "Write an SQL query to find the 2nd highest salary from an Employees table (handling duplicates and empty results).",
      summary: "Use DENSE_RANK() or MAX(salary) WHERE salary < (SELECT MAX(salary) FROM Employees).",
      answer: "Two clean approaches depending on whether you want NULL when fewer than 2 distinct salaries exist:",
      bullets: [
        "Approach 1 (Subquery): Works in every SQL dialect and returns NULL if there is no 2nd distinct salary.",
        "Approach 2 (Window Function): Scales to Nth highest salary easily using DENSE_RANK()."
      ],
      codeLang: "sql",
      code: `-- Approach 1: Portable & handles duplicates
SELECT MAX(salary) AS SecondHighestSalary
FROM Employees
WHERE salary < (SELECT MAX(salary) FROM Employees);

-- Approach 2: General Nth highest using DENSE_RANK
SELECT DISTINCT salary
FROM (
  SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk
  FROM Employees
) ranked
WHERE rnk = 2;`,
      tip: "Know the exact difference between ROW_NUMBER(), RANK(), and DENSE_RANK() — it is one of the most asked SQL questions."
    },
    {
      id: "cs-3",
      round: "cs-core",
      subtopic: "DBMS & SQL",
      difficulty: "Medium",
      question: "What is Normalization (1NF, 2NF, 3NF, BCNF), and why do systems sometimes denormalize?",
      summary: "Normalization removes redundancy and update/insert/delete anomalies; denormalization trades space for faster reads.",
      answer: "Quick progression of normal forms:",
      bullets: [
        "1NF: Atomic column values (no multi-valued lists in a cell) and unique rows.",
        "2NF: In 1NF + no partial dependency (non-key attribute depends on only part of a composite primary key).",
        "3NF: In 2NF + no transitive dependency (non-key attribute depends on another non-key attribute).",
        "BCNF: Stricter 3NF where for every non-trivial functional dependency X → Y, X must be a super key.",
        "Denormalization: Used in read-heavy analytics/reporting to avoid expensive multi-table JOINs."
      ],
      tip: "Never say 'Normalization is always good'—mention the read-performance vs write-integrity trade-off."
    },
    {
      id: "cs-4",
      round: "cs-core",
      subtopic: "Operating Systems",
      difficulty: "Easy",
      question: "What is the difference between a Process and a Thread?",
      summary: "A process is an independent program in execution with isolated memory; threads are lightweight execution units sharing a process's memory.",
      answer: "Key distinctions interviewers look for:",
      bullets: [
        "Memory Space: Processes have separate address spaces; threads within a process share heap, code, and open files (but each has its own stack and registers).",
        "Context Switching: Switching threads is much faster than switching processes (no page-table/TLB flush).",
        "Communication: Threads communicate directly via shared memory; processes need IPC (pipes, sockets, shared memory).",
        "Fault Isolation: One process crashing doesn't crash another; an unhandled exception in one thread can bring down the whole process."
      ],
      tip: "Bonus point: Mention why multithreading needs synchronization primitives (mutexes, semaphores) due to shared heap."
    },
    {
      id: "cs-5",
      round: "cs-core",
      subtopic: "Operating Systems",
      difficulty: "Medium",
      question: "What is Deadlock? State the 4 Coffman conditions and how to prevent or handle it.",
      summary: "Deadlock occurs when processes wait indefinitely for resources held by each other. All 4 Coffman conditions must hold simultaneously.",
      answer: "The 4 necessary conditions (Coffman conditions):",
      bullets: [
        "1. Mutual Exclusion: At least one resource is non-shareable.",
        "2. Hold and Wait: A process holds ≥1 resource while waiting for another.",
        "3. No Preemption: Resources cannot be forcibly taken away.",
        "4. Circular Wait: P1 waits for P2, P2 waits for ... Pn waits for P1.",
        "Handling: Prevent any one condition (e.g., enforce global lock ordering to break Circular Wait), use Banker's Algorithm for avoidance, or detect & recover."
      ],
      tip: "Breaking Circular Wait via strict lock-acquisition ordering is the most practical solution in real software engineering."
    },
    {
      id: "cs-6",
      round: "cs-core",
      subtopic: "Computer Networks",
      difficulty: "Easy",
      question: "Explain what happens step-by-step when you type https://example.com in a browser.",
      summary: "DNS lookup → TCP 3-way handshake → TLS handshake → HTTP request/response → Browser rendering.",
      answer: "Walk through the network stack in clean order:",
      bullets: [
        "1. DNS Resolution: Browser checks cache, OS cache, router, and recursive DNS resolver to map example.com → IP address.",
        "2. TCP 3-Way Handshake: SYN → SYN-ACK → ACK establishes a reliable connection.",
        "3. TLS Handshake (HTTPS): Verifies server SSL certificate and negotiates symmetric session keys.",
        "4. HTTP Request & Response: Browser sends GET /; server responds with status code (e.g., 200 OK) and HTML.",
        "5. Rendering: Browser parses HTML into DOM, CSS into CSSOM, executes JS, and paints pixels."
      ],
      tip: "This is a favorite open-ended question—keep your answer structured into 5 crisp stages so you can dive deeper wherever the interviewer asks."
    },
    {
      id: "cs-7",
      round: "cs-core",
      subtopic: "OOPs",
      difficulty: "Easy",
      question: "What is the difference between Compile-Time Polymorphism and Runtime Polymorphism?",
      summary: "Compile-time uses method/operator overloading (resolved early); Runtime uses method overriding via inheritance and virtual dispatch.",
      answer: "Compare both forms clearly:",
      bullets: [
        "Compile-Time (Static Binding): Method overloading — same method name, different parameter count/types in the same class. Resolved by compiler.",
        "Runtime (Dynamic Binding): Method overriding — subclass redefines a parent method with the same signature. Resolved at runtime based on the actual object type (vtable in C++, dynamic dispatch in Java)."
      ],
      tip: "Mention virtual destructors in C++ or `@Override` in Java to show practical language awareness."
    },

    // ================= GROUP DISCUSSION & CASE STUDY =================
    {
      id: "gd-1",
      round: "gd",
      subtopic: "GD Strategy",
      difficulty: "Easy",
      question: "How do you make a strong opening or entry in a Group Discussion without sounding aggressive?",
      summary: "Define the topic briefly, state a balanced stance, and use the PREP framework (Point → Reason → Example → Point).",
      answer: "If you open the GD (first 30 seconds): Don't jump straight into taking an extreme side. Define the core term, frame 2–3 dimensions (e.g., economic, ethical, practical), and invite discussion.\nIf entering mid-GD: Acknowledge the previous speaker briefly ('Building on what Rahul said about cost...') before introducing a fresh angle.",
      bullets: [
        "Ideal turn duration: 30 to 45 seconds — crisp and impactful.",
        "Use structured lenses like PESTLE (Political, Economic, Social, Tech, Legal, Environmental) if stuck.",
        "Never point fingers, raise your voice, or interrupt mid-sentence."
      ],
      tip: "Evaluators score listening, clarity, and team collaboration higher than speaking the loudest or longest."
    },
    {
      id: "gd-2",
      round: "gd",
      subtopic: "Trending Topics",
      difficulty: "Medium",
      question: "GD Topic: 'Will AI replace entry-level software engineers or empower them?' — How should you structure balanced points?",
      summary: "Take a nuanced 'Augmentation + Upskilling' stance backed by productivity, code review, and accountability arguments.",
      answer: "Structure your contribution across both sides before concluding:",
      bullets: [
        "Impact on Routine Tasks: Boilerplate CRUD code, unit tests, and syntax lookup are increasingly automated, raising the bar for freshers.",
        "Why Engineers Still Matter: Ambiguous requirements, system architecture, security, debugging distributed systems, and accountability still require human judgment.",
        "Conclusion / Way Forward: AI replaces engineers who only write syntax, not engineers who solve business problems—curriculum and upskilling must shift toward fundamentals and design."
      ],
      tip: "Avoid vague buzzwords; give concrete examples like AI code assistants speeding up boilerplate while still requiring human code review."
    },
    {
      id: "gd-3",
      round: "gd",
      subtopic: "GD Etiquette",
      difficulty: "Medium",
      question: "What should you do in a Group Discussion if it turns into a chaotic 'fish market'?",
      summary: "Stay calm, summarize the two main viewpoints briefly, and steer the group back to structured consensus.",
      answer: "Panelists closely watch who brings order to chaos:",
      bullets: [
        "Wait for a micro-pause, raise a polite hand gesture, and speak calmly at a steady volume.",
        "Say: 'Friends, we have two strong viewpoints here—one focusing on X and the other on Y. Let's hear one point on Z so we cover the full picture.'",
        "Invite a quieter member to speak—demonstrates leadership and empathy."
      ],
      tip: "Summarizing accurately at the end (without introducing brand-new arguments) is one of the highest-scoring moves in a GD."
    },
    {
      id: "gd-4",
      round: "gd",
      subtopic: "Case & Guesstimate",
      difficulty: "Hard",
      question: "Guesstimate Case: Estimate the number of cups of coffee sold daily in a major metro city like Bengaluru.",
      summary: "Break into Population → Target demographics → Working vs non-working segments → Consumption frequency.",
      answer: "Use a transparent top-down tree and state every assumption aloud:",
      bullets: [
        "1. City population ≈ 12 million.",
        "2. Age filter (18–60 coffee-drinking demographic) ≈ 65% → ~7.8 million.",
        "3. Assume 40% drink coffee regularly (~3.1M), and 30% of those buy at least 1 cup outside daily (office vending/cafes/darshinis) → ~930K people.",
        "4. Average purchased cups per buyer ≈ 1.3/day → ~1.2 million cups/day.",
        "5. Sanity check: At ₹30–₹150/cup, check if market size looks plausible."
      ],
      tip: "Interviewers do not care about the exact number—they evaluate structured breakdown, clean math, and sanity checks."
    },
    {
      id: "gd-5",
      round: "gd",
      subtopic: "Trending Topics",
      difficulty: "Easy",
      question: "GD Topic: 'Work From Home vs Work From Office for fresh graduates' — Key points to present.",
      summary: "Highlight mentorship & onboarding speed (WFO) vs flexibility & focus (WFH) and propose a structured hybrid model.",
      answer: "Present a balanced, empathetic perspective tailored to early-career talent:",
      bullets: [
        "Case for WFO: Faster informal mentorship, whiteboard problem-solving, stronger team bonding, and clearer work-life boundaries.",
        "Case for WFH: Zero commute fatigue, lower relocation costs, and deep uninterrupted coding blocks.",
        "Balanced Synthesis: Hybrid (e.g., 3 days in-office for collaboration/mentorship, 2 days remote for deep work) captures the best of both worlds."
      ],
      tip: "Relating the point to freshers' onboarding experience shows maturity and awareness of workplace reality."
    },

    // ================= HR & BEHAVIORAL =================
    {
      id: "hr-1",
      round: "hr",
      subtopic: "Introduction",
      difficulty: "Easy",
      question: "How should you answer 'Tell me about yourself' in 60–90 seconds?",
      summary: "Use Present → Past → Future: Current academic profile, 2–3 proof-point projects/internships, and why this role.",
      answer: "Avoid reciting your entire resume or family details. Follow a crisp 3-part narrative:",
      bullets: [
        "Present: Your degree, specialization, and core technical/analytical strengths.",
        "Past (Proof): 1 flagship project or internship with measurable impact ('Built X using Y, reducing Z by 30%').",
        "Future (Fit): Why this company and role excite you and how you can contribute from day one."
      ],
      tip: "End with a hook (like your favorite project) that naturally invites the interviewer's next question."
    },
    {
      id: "hr-2",
      round: "hr",
      subtopic: "Resume Defense",
      difficulty: "Medium",
      question: "How do you explain your Final Year / Capstone Project clearly to an interviewer?",
      summary: "Problem → Your Exact Role → Tech Stack & Architecture → Challenge Solved → Outcome.",
      answer: "Many students describe what the app looks like instead of the engineering behind it. Cover these 5 points in 90 seconds:",
      bullets: [
        "1. Problem Statement: What user pain point does it solve?",
        "2. Your Ownership: Clearly separate what YOU built from what teammates built.",
        "3. Architecture & Trade-offs: Why did you choose React/Node/SQL/MongoDB over alternatives?",
        "4. Hardest Bug / Bottleneck: One real technical challenge and how you fixed it.",
        "5. Impact / Metrics: Latency improvement, accuracy, or active users."
      ],
      tip: "Expect deep-dive questions on anything written on your resume—be ready to explain schema design, API endpoints, and edge cases."
    },
    {
      id: "hr-3",
      round: "hr",
      subtopic: "STAR Behavioral",
      difficulty: "Medium",
      question: "Tell me about a time you faced a conflict or disagreement in a team project.",
      summary: "Use STAR: Focus on data-driven resolution, active listening, and keeping the project goal above ego.",
      answer: "Sample STAR outline:",
      bullets: [
        "Situation: During our hackathon/capstone, two teammates disagreed on whether to build a custom auth service or use an existing library with 24 hours left.",
        "Task: As backend lead, I needed to align the team quickly without stalling progress.",
        "Action: I listed pros/cons on a quick doc—time to ship, security risk, and test coverage—and proposed a quick 1-hour spike on the library while keeping interfaces modular.",
        "Result: We integrated auth in 3 hours, shipped on schedule, and both teammates appreciated the objective decision."
      ],
      tip: "Never badmouth a teammate in an HR interview; emphasize empathy, objectivity, and shared outcomes."
    },
    {
      id: "hr-4",
      round: "hr",
      subtopic: "Self-Awareness",
      difficulty: "Easy",
      question: "What is your biggest weakness, and how do you answer without using fake strengths?",
      summary: "Pick a genuine, non-fatal skill gap and spend 70% of your answer on the concrete system you built to improve it.",
      answer: "Avoid clichés like 'I am a perfectionist' or 'I work too hard.' Instead:",
      bullets: [
        "Example 1 (Time estimation): 'Earlier I underestimated testing and edge-case time in projects. Now I add a 25% buffer and write integration checklists early.'",
        "Example 2 (Public speaking): 'I used to rush through technical presentations. Joining college tech talks and rehearsing with a timer helped me slow down and structure demos clearly.'"
      ],
      tip: "Never pick a core requirement of the job (e.g., don't say 'I hate coding' for an SDE role or 'I dislike talking to people' for a consulting role)."
    },
    {
      id: "hr-5",
      round: "hr",
      subtopic: "Motivation & Fit",
      difficulty: "Easy",
      question: "Why should we hire you over other candidates with similar grades?",
      summary: "Combine 3 pillars: Verified Execution (projects/internships), Fast Learning Curve, and Ownership Mindset.",
      answer: "Frame your answer around value to the team rather than desperation for a job:",
      bullets: [
        "1. Strong fundamentals proven via hands-on projects and problem-solving.",
        "2. Adaptability — cite an example where you picked up a new stack quickly to ship something.",
        "3. Ownership — you don't stop at 'my part works'; you test, document, and help unblock teammates."
      ],
      tip: "Research 2 specific things about the company (product, tech blog, recent launch) to tailor the final sentence."
    },
    {
      id: "hr-6",
      round: "hr",
      subtopic: "Logistics & Tricky Qs",
      difficulty: "Medium",
      question: "How do you handle tricky HR questions like relocation, low CGPA/academic gap, or salary expectations?",
      summary: "Be honest, calm, accountable (never defensive), and redirect quickly to current readiness.",
      answer: "Three practical templates:",
      bullets: [
        "Low CGPA / Gap: Own it briefly without excuses ('In my 2nd year I lacked focus / faced X, after which I changed my routine—my last 3 semesters and projects reflect my current consistency').",
        "Relocation: State clear willingness if true ('I am flexible to relocate where the team needs me; I look forward to learning directly with peers').",
        "Salary (Fresher): 'I'm open to the standard company package for this role; my priority right now is a strong learning curve and impactful work.'"
      ],
      tip: "Also prepare 2 thoughtful questions to ask the HR/interviewer at the end (e.g., onboarding structure, team engineering culture, 90-day expectations)."
    }
  ],

  quizBank: [
    {
      id: "q1",
      round: "aptitude",
      question: "A can complete a job in 10 days and B in 15 days. Working together, how many days will they take?",
      options: ["5 days", "6 days", "7.5 days", "8 days"],
      answerIndex: 1,
      explanation: "LCM(10, 15) = 30 units. A = 3 units/day, B = 2 units/day. Together = 5 units/day → 30 / 5 = 6 days."
    },
    {
      id: "q2",
      round: "aptitude",
      question: "If a price increases by 25% and then decreases by 20%, what is the net percentage change?",
      options: ["+5%", "0% (No change)", "-5%", "+2.5%"],
      answerIndex: 1,
      explanation: "Using a + b + ab/100: 25 − 20 + (25 × −20)/100 = 5 − 5 = 0%."
    },
    {
      id: "q3",
      round: "aptitude",
      question: "A bag has 4 red and 6 blue balls. One ball is drawn at random. What is the probability it is red?",
      options: ["2/5", "3/5", "4/6", "1/4"],
      answerIndex: 0,
      explanation: "4 red out of 10 total balls → 4/10 = 2/5."
    },
    {
      id: "q4",
      round: "aptitude",
      question: "How many 3-digit numbers can be formed using digits {1, 2, 3, 4} without repetition?",
      options: ["12", "24", "64", "16"],
      answerIndex: 1,
      explanation: "4 × 3 × 2 = 24."
    },
    {
      id: "q5",
      round: "dsa",
      question: "What is the worst-case time complexity of Binary Search on a sorted array of size n?",
      options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
      answerIndex: 1,
      explanation: "Each comparison halves the search space, yielding O(log n) worst-case time."
    },
    {
      id: "q6",
      round: "dsa",
      question: "Which sorting algorithm guarantees O(n log n) worst-case time AND is stable?",
      options: ["Quick Sort", "Heap Sort", "Merge Sort", "Selection Sort"],
      answerIndex: 2,
      explanation: "Merge Sort is stable and always O(n log n) in the worst case (Quick Sort is O(n²) worst-case; Heap Sort is unstable)."
    },
    {
      id: "q7",
      round: "dsa",
      question: "Which data structure is used by Breadth-First Search (BFS) on a graph?",
      options: ["Stack", "Queue", "Priority Queue", "Disjoint Set"],
      answerIndex: 1,
      explanation: "BFS explores level by level using a FIFO Queue."
    },
    {
      id: "q8",
      round: "dsa",
      question: "In 0/1 Knapsack space-optimized to a 1D array of size W+1, in what order must capacity w be iterated?",
      options: [
        "Forward from 0 to W",
        "Backward from W down to weight[i]",
        "Random order",
        "Only even capacities"
      ],
      answerIndex: 1,
      explanation: "Iterating backward ensures each item is considered at most once using states from the previous item."
    },
    {
      id: "q9",
      round: "cs-core",
      question: "Which ACID property guarantees that a committed transaction survives a power failure?",
      options: ["Atomicity", "Consistency", "Isolation", "Durability"],
      answerIndex: 3,
      explanation: "Durability ensures committed changes are persisted to non-volatile storage."
    },
    {
      id: "q10",
      round: "cs-core",
      question: "Which SQL clause filters groups created by GROUP BY?",
      options: ["WHERE", "HAVING", "ORDER BY", "DISTINCT"],
      answerIndex: 1,
      explanation: "WHERE filters individual rows before grouping; HAVING filters aggregated groups after GROUP BY."
    },
    {
      id: "q11",
      round: "cs-core",
      question: "Which of the following is NOT one of the 4 Coffman conditions for Deadlock?",
      options: ["Mutual Exclusion", "Circular Wait", "Starvation", "Hold and Wait"],
      answerIndex: 2,
      explanation: "The 4 Coffman conditions are Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait."
    },
    {
      id: "q12",
      round: "cs-core",
      question: "Which transport-layer protocol is connectionless and prioritizes low latency over guaranteed delivery?",
      options: ["TCP", "UDP", "HTTP", "SMTP"],
      answerIndex: 1,
      explanation: "UDP is connectionless with minimal header overhead, commonly used for DNS, video streaming, and gaming."
    },
    {
      id: "q13",
      round: "cs-core",
      question: "Which HTTP status code represents 'Resource Created'?",
      options: ["200", "201", "204", "301"],
      answerIndex: 1,
      explanation: "201 Created indicates a request succeeded and resulted in one or more new resources being created."
    },
    {
      id: "q14",
      round: "gd",
      question: "In the PREP framework for Group Discussions, what does 'E' stand for?",
      options: ["Emotion", "Example", "Evaluation", "Exclusion"],
      answerIndex: 1,
      explanation: "PREP stands for Point → Reason → Example → Point."
    },
    {
      id: "q15",
      round: "gd",
      question: "What is the most effective action if a GD turns noisy and off-track?",
      options: [
        "Speak louder than everyone else",
        "Stay completely silent for the entire GD",
        "Wait for a brief pause, summarize key viewpoints, and invite structured points",
        "Argue directly with one aggressive participant"
      ],
      answerIndex: 2,
      explanation: "Calmly summarizing existing points and guiding the group back on track demonstrates leadership and listening."
    },
    {
      id: "q16",
      round: "gd",
      question: "When solving a guesstimate case in an interview, what matters MOST?",
      options: [
        "Guessing the exact census figure from memory",
        "Clear logical breakdown, explicit assumptions, and a sanity check",
        "Finishing in under 10 seconds without explaining",
        "Using complex calculus formulas"
      ],
      answerIndex: 1,
      explanation: "Interviewers evaluate structured problem decomposition, transparent assumptions, and sanity checks."
    },
    {
      id: "q17",
      round: "hr",
      question: "In the STAR behavioral interview framework, which part should take the largest share (~60%) of your answer?",
      options: ["Situation", "Task", "Action", "Result"],
      answerIndex: 2,
      explanation: "Interviewers want to hear the specific Actions YOU took to solve the problem, backed by measurable Results."
    },
    {
      id: "q18",
      round: "hr",
      question: "When asked about your biggest weakness, what is the best approach?",
      options: [
        "Claim you have no weaknesses",
        "Use a disguised strength like 'I work too hard'",
        "Share a genuine non-fatal area of improvement plus concrete steps you take to manage it",
        "List a core skill required for the job as your weakness"
      ],
      answerIndex: 2,
      explanation: "Authenticity plus a concrete self-improvement system demonstrates self-awareness and growth mindset."
    },
    {
      id: "q19",
      round: "hr",
      question: "During 'Tell me about yourself' in a campus interview, what is the ideal length?",
      options: ["10 seconds", "60 to 90 seconds", "5 minutes", "10 minutes"],
      answerIndex: 1,
      explanation: "60–90 seconds following Present → Past (proof points) → Future (fit) keeps the interviewer engaged."
    },
    {
      id: "q20",
      round: "hr",
      question: "What should you do when the interviewer asks 'Do you have any questions for us?'",
      options: [
        "Say 'No, everything is clear'",
        "Ask about holidays and lunch timings only",
        "Ask 1–2 thoughtful questions about team culture, tech stack, or 90-day expectations",
        "Ask if you got the job immediately"
      ],
      answerIndex: 2,
      explanation: "Thoughtful questions show genuine interest and preparation."
    }
  ]
};
