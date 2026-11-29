/**
 * prep-hub.js
 * Elite Campus Placement & LeetCode DSA Arena for Placeonix
 * Powers LeetCode DSA Solver, Company-Specific Filtered Archives (Google, Amazon, TCS, Wipro, Infosys, Cognizant),
 * Placement Pro Pass Subscriptions, Aptitude Quizzes, Core CS Toolkits, and AI Mock Interviews.
 */

(function () {
  const $ = (id) => document.getElementById(id);

  /* ── 1. PLACEONIX PRO PASS SUBSCRIPTION STATE ───────────────────── */
  let subscriptionState = { isPro: false, plan: 'none', status: 'inactive', expiresAt: null };

  function isProActive() {
    return subscriptionState.isPro === true;
  }

  function setSubscription(subscription = {}) {
    subscriptionState = {
      isPro: subscription.isPro === true,
      plan: subscription.plan || 'none',
      status: subscription.status || (subscription.isPro ? 'active' : 'inactive'),
      expiresAt: subscription.expiresAt || null,
    };
    updateProUI();
  }

  function updateProUI() {
    const badge = $('prep-pro-status-badge');
    const btn = $('btn-open-subscription');
    const hint = $('prep-subscription-hint');
    const active = isProActive();

    if (badge) {
      if (active) {
        badge.textContent = `PRO · ${subscriptionState.plan === 'lifetime' ? 'LIFETIME' : 'ACTIVE'}`;
        badge.style.background = 'linear-gradient(135deg, #10b981, #059669)';
        badge.style.color = '#ffffff';
      } else {
        badge.textContent = subscriptionState.status === 'expired' ? 'PRO EXPIRED' : 'FREE · 3 DSA PROBLEMS';
        badge.style.background = 'rgba(255,255,255,0.15)';
        badge.style.color = '#e0e7ff';
      }
    }

    if (btn) {
      if (active) {
        btn.textContent = 'Pro access active';
        btn.disabled = true;
        btn.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
        btn.style.color = '#ffffff';
      } else {
        btn.textContent = 'View Pro plans';
        btn.disabled = false;
        btn.style.background = 'linear-gradient(135deg, #fbbf24 0%, #d97706 100%)';
        btn.style.color = '#451a03';
      }
    }

    if (hint) {
      hint.textContent = active
        ? (subscriptionState.expiresAt ? `Access through ${new Date(subscriptionState.expiresAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}` : 'Full preparation library access')
        : 'Free includes 3 DSA problems. Pro unlocks the full question set and drive archives.';
    }
  }

  /* ── 2. LEETCODE & DSA QUESTION BANK ────────────────────────────── */
  const LEETCODE_DSA_QUESTIONS = [
    {
      id: 'dsa-1',
      title: '1. Two Sum',
      difficulty: 'Easy',
      companies: ['Google', 'Amazon', 'TCS', 'Microsoft', 'Infosys'],
      topic: 'Arrays',
      frequency: '99% Asked in 2025-26',
      description: 'Given an array of integers <code>nums</code> and an integer <code>target</code>, return indices of the two numbers such that they add up to <code>target</code>.<br/><br/>You may assume that each input would have exactly one solution, and you may not use the same element twice.',
      exampleInput: 'nums = [2, 7, 11, 15], target = 9',
      exampleOutput: '[0, 1]',
      explanation: 'Because nums[0] + nums[1] == 2 + 7 == 9, we return [0, 1].',
      constraints: ['2 <= nums.length <= 10^4', '-10^9 <= nums[i] <= 10^9', 'Only one valid answer exists.'],
      starterCode: {
        python: 'class Solution:\n    def twoSum(self, nums: list[int], target: int) -> list[int]:\n        # Write your optimal O(N) hash map solution here\n        seen = {}\n        for i, num in enumerate(nums):\n            diff = target - num\n            if diff in seen:\n                return [seen[diff], i]\n            seen[num] = i\n        return []',
        cpp: 'class Solution {\npublic:\n    vector<int> twoSum(vector<int>& nums, int target) {\n        unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int complement = target - nums[i];\n            if (seen.find(complement) != seen.end()) {\n                return {seen[complement], i};\n            }\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};',
        java: 'class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        Map<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int complement = target - nums[i];\n            if (map.containsKey(complement)) {\n                return new int[] { map.get(complement), i };\n            }\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}',
        javascript: 'function twoSum(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const complement = target - nums[i];\n    if (map.has(complement)) {\n      return [map.get(complement), i];\n    }\n    map.set(nums[i], i);\n  }\n  return [];\n}'
      },
      editorial: `
        <h4 style="font-weight:800; color:#1e293b; margin-top:0;">Optimal Solution: One-Pass Hash Map</h4>
        <p>While iterating through the array, check if <code>target - current_element</code> already exists in the Hash Map. If it does, return the stored index and current index. Otherwise, store <code>current_element: index</code>.</p>
        <div style="background:#f1f5f9; padding:10px 14px; border-radius:8px; font-size:12.5px; margin:10px 0;">
          <strong>Time Complexity:</strong> O(N) — Single pass lookup.<br/>
          <strong>Space Complexity:</strong> O(N) — Hash map stores up to N elements.
        </div>
      `
    },
    {
      id: 'dsa-2',
      title: '2. Best Time to Buy and Sell Stock',
      difficulty: 'Easy',
      companies: ['Amazon', 'Wipro', 'Infosys', 'Cognizant', 'TCS'],
      topic: 'Arrays',
      frequency: '96% Asked in 2025-26',
      description: 'You are given an array <code>prices</code> where <code>prices[i]</code> is the price of a given stock on the <code>i-th</code> day. Maximize your profit by choosing a single day to buy one stock and choosing a different day in the future to sell that stock.',
      exampleInput: 'prices = [7, 1, 5, 3, 6, 4]',
      exampleOutput: '5',
      explanation: 'Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6 - 1 = 5.',
      constraints: ['1 <= prices.length <= 10^5', '0 <= prices[i] <= 10^4'],
      starterCode: {
        python: 'class Solution:\n    def maxProfit(self, prices: list[int]) -> int:\n        min_price = float("inf")\n        max_profit = 0\n        for p in prices:\n            min_price = min(min_price, p)\n            max_profit = max(max_profit, p - min_price)\n        return max_profit',
        cpp: 'class Solution {\npublic:\n    int maxProfit(vector<int>& prices) {\n        int minPrice = INT_MAX, maxProfit = 0;\n        for (int p : prices) {\n            minPrice = min(minPrice, p);\n            maxProfit = max(maxProfit, p - minPrice);\n        }\n        return maxProfit;\n    }\n};',
        java: 'class Solution {\n    public int maxProfit(int[] prices) {\n        int minPrice = Integer.MAX_VALUE;\n        int maxProfit = 0;\n        for (int p : prices) {\n            if (p < minPrice) minPrice = p;\n            else if (p - minPrice > maxProfit) maxProfit = p - minPrice;\n        }\n        return maxProfit;\n    }\n}',
        javascript: 'function maxProfit(prices) {\n  let minPrice = Infinity;\n  let maxProfit = 0;\n  for (const p of prices) {\n    minPrice = Math.min(minPrice, p);\n    maxProfit = Math.max(maxProfit, p - minPrice);\n  }\n  return maxProfit;\n}'
      },
      editorial: `
        <h4 style="font-weight:800; color:#1e293b; margin-top:0;">Optimal Solution: Single Pass Min Tracker</h4>
        <p>Maintain the lowest price encountered so far. At each step, calculate the potential profit if we sold today, and update the global max profit.</p>
        <div style="background:#f1f5f9; padding:10px 14px; border-radius:8px; font-size:12.5px; margin:10px 0;">
          <strong>Time Complexity:</strong> O(N) — Linear scan.<br/>
          <strong>Space Complexity:</strong> O(1) — Constant extra space.
        </div>
      `
    },
    {
      id: 'dsa-3',
      title: '3. Longest Substring Without Repeating Characters',
      difficulty: 'Medium',
      companies: ['Google', 'Amazon', 'Microsoft', 'Goldman Sachs'],
      topic: 'Arrays',
      frequency: '98% Asked in 2025-26',
      description: 'Given a string <code>s</code>, find the length of the longest substring without repeating characters.',
      exampleInput: 's = "abcabcbb"',
      exampleOutput: '3',
      explanation: 'The answer is "abc", with the length of 3.',
      constraints: ['0 <= s.length <= 5 * 10^4', 's consists of English letters, digits, symbols and spaces.'],
      starterCode: {
        python: 'class Solution:\n    def lengthOfLongestSubstring(self, s: str) -> int:\n        char_map = {}\n        left = max_len = 0\n        for right, ch in enumerate(s):\n            if ch in char_map and char_map[ch] >= left:\n                left = char_map[ch] + 1\n            char_map[ch] = right\n            max_len = max(max_len, right - left + 1)\n        return max_len',
        cpp: 'class Solution {\npublic:\n    int lengthOfLongestSubstring(string s) {\n        vector<int> lastIndex(128, -1);\n        int left = 0, maxLen = 0;\n        for (int right = 0; right < s.size(); ++right) {\n            if (lastIndex[s[right]] >= left) left = lastIndex[s[right]] + 1;\n            lastIndex[s[right]] = right;\n            maxLen = max(maxLen, right - left + 1);\n        }\n        return maxLen;\n    }\n};',
        java: 'class Solution {\n    public int lengthOfLongestSubstring(String s) {\n        int[] map = new int[128];\n        Arrays.fill(map, -1);\n        int left = 0, maxLen = 0;\n        for (int right = 0; right < s.length(); right++) {\n            char c = s.charAt(right);\n            if (map[c] >= left) left = map[c] + 1;\n            map[c] = right;\n            maxLen = Math.max(maxLen, right - left + 1);\n        }\n        return maxLen;\n    }\n}',
        javascript: 'function lengthOfLongestSubstring(s) {\n  const map = new Map();\n  let left = 0, maxLen = 0;\n  for (let right = 0; right < s.length; right++) {\n    const ch = s[right];\n    if (map.has(ch) && map.get(ch) >= left) {\n      left = map.get(ch) + 1;\n    }\n    map.set(ch, right);\n    maxLen = Math.max(maxLen, right - left + 1);\n  }\n  return maxLen;\n}'
      },
      editorial: `
        <h4 style="font-weight:800; color:#1e293b; margin-top:0;">Optimal Solution: Sliding Window with Last Index Cache</h4>
        <p>Maintain two pointers <code>[left, right]</code>. When a repeating character is found within the current window, shift <code>left</code> to <code>last_seen_index + 1</code>.</p>
        <div style="background:#f1f5f9; padding:10px 14px; border-radius:8px; font-size:12.5px; margin:10px 0;">
          <strong>Time Complexity:</strong> O(N)<br/>
          <strong>Space Complexity:</strong> O(min(N, M)) where M is character alphabet size.
        </div>
      `
    },
    {
      id: 'dsa-4',
      title: '4. Trapping Rain Water',
      difficulty: 'Hard',
      companies: ['Google', 'Amazon', 'Goldman Sachs', 'Microsoft'],
      topic: 'Arrays',
      frequency: '94% Asked in 2025-26',
      description: 'Given <code>n</code> non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.',
      exampleInput: 'height = [0,1,0,2,1,0,1,3,2,1,2,1]',
      exampleOutput: '6',
      explanation: 'The above elevation map traps 6 units of rain water.',
      constraints: ['n == height.length', '1 <= n <= 2 * 10^4', '0 <= height[i] <= 10^5'],
      starterCode: {
        python: 'class Solution:\n    def trap(self, height: list[int]) -> int:\n        left, right = 0, len(height) - 1\n        left_max, right_max = 0, 0\n        water = 0\n        while left < right:\n            if height[left] < height[right]:\n                if height[left] >= left_max: left_max = height[left]\n                else: water += left_max - height[left]\n                left += 1\n            else:\n                if height[right] >= right_max: right_max = height[right]\n                else: water += right_max - height[right]\n                right -= 1\n        return water',
        cpp: 'class Solution {\npublic:\n    int trap(vector<int>& height) {\n        int left = 0, right = height.size() - 1;\n        int leftMax = 0, rightMax = 0, water = 0;\n        while (left < right) {\n            if (height[left] < height[right]) {\n                if (height[left] >= leftMax) leftMax = height[left];\n                else water += leftMax - height[left];\n                left++;\n            } else {\n                if (height[right] >= rightMax) rightMax = height[right];\n                else water += rightMax - height[right];\n                right--;\n            }\n        }\n        return water;\n    }\n};',
        java: 'class Solution {\n    public int trap(int[] height) {\n        int left = 0, right = height.length - 1;\n        int leftMax = 0, rightMax = 0, water = 0;\n        while (left < right) {\n            if (height[left] < height[right]) {\n                if (height[left] >= leftMax) leftMax = height[left];\n                else water += leftMax - height[left];\n                left++;\n            } else {\n                if (height[right] >= rightMax) rightMax = height[right];\n                else water += rightMax - height[right];\n                right--;\n            }\n        }\n        return water;\n    }\n}',
        javascript: 'function trap(height) {\n  let left = 0, right = height.length - 1;\n  let leftMax = 0, rightMax = 0, water = 0;\n  while (left < right) {\n    if (height[left] < height[right]) {\n      if (height[left] >= leftMax) leftMax = height[left];\n      else water += leftMax - height[left];\n      left++;\n    } else {\n      if (height[right] >= rightMax) rightMax = height[right];\n      else water += rightMax - height[right];\n      right--;\n    }\n  }\n  return water;\n}'
      },
      editorial: `
        <h4 style="font-weight:800; color:#1e293b; margin-top:0;">Optimal Solution: Two Pointers Approach</h4>
        <p>The water level at any index is bounded by <code>min(max_left, max_right) - height[i]</code>. With two pointers, we process from whichever side has a smaller boundary.</p>
        <div style="background:#f1f5f9; padding:10px 14px; border-radius:8px; font-size:12.5px; margin:10px 0;">
          <strong>Time Complexity:</strong> O(N)<br/>
          <strong>Space Complexity:</strong> O(1)
        </div>
      `
    },
    {
      id: 'dsa-5',
      title: '5. LRU Cache (Least Recently Used)',
      difficulty: 'Medium',
      companies: ['Amazon', 'Microsoft', 'Google', 'TCS'],
      topic: 'Linked Lists',
      frequency: '97% Asked in 2025-26',
      description: 'Design a data structure that follows the constraints of a Least Recently Used (LRU) cache. Implement <code>get(key)</code> and <code>put(key, value)</code> in O(1) average time complexity.',
      exampleInput: '["LRUCache", "put", "put", "get", "put", "get"]\n[[2], [1, 1], [2, 2], [1], [3, 3], [2]]',
      exampleOutput: '[null, null, null, 1, null, -1]',
      explanation: 'Key 2 was evicted because Key 1 and Key 3 were used more recently.',
      constraints: ['1 <= capacity <= 3000', '0 <= key <= 10^4', 'At most 2 * 10^5 calls to get and put.'],
      starterCode: {
        python: 'from collections import OrderedDict\n\nclass LRUCache:\n    def __init__(self, capacity: int):\n        self.cap = capacity\n        self.cache = OrderedDict()\n\n    def get(self, key: int) -> int:\n        if key not in self.cache:\n            return -1\n        self.cache.move_to_end(key)\n        return self.cache[key]\n\n    def put(self, key: int, value: int) -> None:\n        if key in self.cache:\n            self.cache.move_to_end(key)\n        self.cache[key] = value\n        if len(self.cache) > self.cap:\n            self.cache.popitem(last=False)',
        cpp: '// Implement using Doubly Linked List + unordered_map<int, list<Node>::iterator>',
        java: '// Implement using Doubly Linked List with dummy head & tail + HashMap',
        javascript: 'class LRUCache {\n  constructor(capacity) {\n    this.capacity = capacity;\n    this.map = new Map();\n  }\n  get(key) {\n    if (!this.map.has(key)) return -1;\n    const val = this.map.get(key);\n    this.map.delete(key);\n    this.map.set(key, val);\n    return val;\n  }\n  put(key, value) {\n    if (this.map.has(key)) this.map.delete(key);\n    this.map.set(key, value);\n    if (this.map.size > this.capacity) {\n      this.map.delete(this.map.keys().next().value);\n    }\n  }\n}'
      },
      editorial: `
        <h4 style="font-weight:800; color:#1e293b; margin-top:0;">Optimal Solution: Doubly Linked List + Hash Map</h4>
        <p>A Doubly Linked List allows O(1) removal and insertion at the front/back, while a Hash Map provides O(1) pointer lookups for cache hits.</p>
        <div style="background:#f1f5f9; padding:10px 14px; border-radius:8px; font-size:12.5px; margin:10px 0;">
          <strong>Time Complexity:</strong> O(1) for both get and put.<br/>
          <strong>Space Complexity:</strong> O(capacity)
        </div>
      `
    },
    {
      id: 'dsa-6',
      title: '6. Course Schedule (Graph Cycle Detection)',
      difficulty: 'Medium',
      companies: ['Google', 'Amazon', 'Microsoft'],
      topic: 'Graphs',
      frequency: '92% Asked in 2025-26',
      description: 'There are a total of <code>numCourses</code> courses you have to take, labeled from <code>0</code> to <code>numCourses - 1</code>. Given an array <code>prerequisites[i] = [a, b]</code> indicating course <code>b</code> must be taken before <code>a</code>, return true if you can finish all courses.',
      exampleInput: 'numCourses = 2, prerequisites = [[1,0]]',
      exampleOutput: 'true',
      explanation: 'To take course 1 you should have finished course 0. So it is possible.',
      constraints: ['1 <= numCourses <= 2000', '0 <= prerequisites.length <= 5000'],
      starterCode: {
        python: 'from collections import deque, defaultdict\n\nclass Solution:\n    def canFinish(self, numCourses: int, prerequisites: list[list[int]]) -> bool:\n        graph = defaultdict(list)\n        indegree = [0] * numCourses\n        for dest, src in prerequisites:\n            graph[src].append(dest)\n            indegree[dest] += 1\n        \n        queue = deque([i for i in range(numCourses) if indegree[i] == 0])\n        visited = 0\n        while queue:\n            curr = queue.popleft()\n            visited += 1\n            for neighbor in graph[curr]:\n                indegree[neighbor] -= 1\n                if indegree[neighbor] == 0:\n                    queue.append(neighbor)\n        return visited == numCourses',
        cpp: '// Kahn\'s Algorithm (Topological Sort using BFS queue)',
        java: '// Kahn\'s Algorithm with in-degree array',
        javascript: 'function canFinish(numCourses, prerequisites) {\n  const graph = Array.from({ length: numCourses }, () => []);\n  const inDegree = new Array(numCourses).fill(0);\n  for (const [dest, src] of prerequisites) {\n    graph[src].push(dest);\n    inDegree[dest]++;\n  }\n  const q = [];\n  for (let i = 0; i < numCourses; i++) {\n    if (inDegree[i] === 0) q.push(i);\n  }\n  let visited = 0;\n  while (q.length > 0) {\n    const node = q.shift();\n    visited++;\n    for (const neighbor of graph[node]) {\n      inDegree[neighbor]--;\n      if (inDegree[neighbor] === 0) q.push(neighbor);\n    }\n  }\n  return visited === numCourses;\n}'
      },
      editorial: `
        <h4 style="font-weight:800; color:#1e293b; margin-top:0;">Optimal Solution: Kahn\'s Algorithm (Topological Sort)</h4>
        <p>A cycle in a directed dependency graph means it is impossible to finish all courses. In Kahn\'s algorithm, nodes with 0 in-degree are processed first in BFS fashion.</p>
        <div style="background:#f1f5f9; padding:10px 14px; border-radius:8px; font-size:12.5px; margin:10px 0;">
          <strong>Time Complexity:</strong> O(V + E)<br/>
          <strong>Space Complexity:</strong> O(V + E)
        </div>
      `
    },
    {
      id: 'dsa-7',
      title: '7. Coin Change (Fewest Coins for Amount)',
      difficulty: 'Medium',
      companies: ['Amazon', 'TCS', 'Infosys', 'Goldman Sachs'],
      topic: 'DP',
      frequency: '95% Asked in 2025-26',
      description: 'You are given an integer array <code>coins</code> representing coins of different denominations and an integer <code>amount</code>. Return the fewest number of coins that you need to make up that amount. If impossible, return -1.',
      exampleInput: 'coins = [1, 2, 5], amount = 11',
      exampleOutput: '3',
      explanation: '11 = 5 + 5 + 1 (3 coins)',
      constraints: ['1 <= coins.length <= 12', '1 <= coins[i] <= 2^31 - 1', '0 <= amount <= 10^4'],
      starterCode: {
        python: 'class Solution:\n    def coinChange(self, coins: list[int], amount: int) -> int:\n        dp = [float("inf")] * (amount + 1)\n        dp[0] = 0\n        for c in coins:\n            for i in range(c, amount + 1):\n                dp[i] = min(dp[i], dp[i - c] + 1)\n        return dp[amount] if dp[amount] != float("inf") else -1',
        cpp: '// 1D DP tabulation from 1 to amount',
        java: '// Bottom-up DP: dp[i] = min(dp[i], dp[i - coin] + 1)',
        javascript: 'function coinChange(coins, amount) {\n  const dp = new Array(amount + 1).fill(Infinity);\n  dp[0] = 0;\n  for (const c of coins) {\n    for (let i = c; i <= amount; i++) {\n      dp[i] = Math.min(dp[i], dp[i - c] + 1);\n    }\n  }\n  return dp[amount] === Infinity ? -1 : dp[amount];\n}'
      },
      editorial: `
        <h4 style="font-weight:800; color:#1e293b; margin-top:0;">Optimal Solution: 1D Bottom-Up Dynamic Programming</h4>
        <p>Define <code>dp[i]</code> as the minimum coins needed for sub-amount <code>i</code>. For each coin <code>c</code>, <code>dp[i] = min(dp[i], dp[i - c] + 1)</code>.</p>
        <div style="background:#f1f5f9; padding:10px 14px; border-radius:8px; font-size:12.5px; margin:10px 0;">
          <strong>Time Complexity:</strong> O(Amount * len(coins))<br/>
          <strong>Space Complexity:</strong> O(Amount)
        </div>
      `
    },
    {
      id: 'dsa-8',
      title: '8. Maximum Subarray (Kadane\'s Algorithm)',
      difficulty: 'Easy',
      companies: ['TCS', 'Wipro', 'Infosys', 'Cognizant', 'Amazon'],
      topic: 'Arrays',
      frequency: '99% Asked in 2025-26',
      description: 'Given an integer array <code>nums</code>, find the subarray with the largest sum, and return its sum.',
      exampleInput: 'nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]',
      exampleOutput: '6',
      explanation: 'The subarray [4, -1, 2, 1] has the largest sum 6.',
      constraints: ['1 <= nums.length <= 10^5', '-10^4 <= nums[i] <= 10^4'],
      starterCode: {
        python: 'class Solution:\n    def maxSubArray(self, nums: list[int]) -> int:\n        curr_sum = max_sum = nums[0]\n        for x in nums[1:]:\n            curr_sum = max(x, curr_sum + x)\n            max_sum = max(max_sum, curr_sum)\n        return max_sum',
        cpp: '// Kadane\'s linear scan in O(N)',
        java: '// Kadane\'s Algorithm keeping running max',
        javascript: 'function maxSubArray(nums) {\n  let currSum = nums[0];\n  let maxSum = nums[0];\n  for (let i = 1; i < nums.length; i++) {\n    currSum = Math.max(nums[i], currSum + nums[i]);\n    maxSum = Math.max(maxSum, currSum);\n  }\n  return maxSum;\n}'
      },
      editorial: `
        <h4 style="font-weight:800; color:#1e293b; margin-top:0;">Optimal Solution: Kadane\'s Algorithm</h4>
        <p>At each index, decide whether to append the current element to the ongoing subarray or start a fresh subarray at this element.</p>
        <div style="background:#f1f5f9; padding:10px 14px; border-radius:8px; font-size:12.5px; margin:10px 0;">
          <strong>Time Complexity:</strong> O(N)<br/>
          <strong>Space Complexity:</strong> O(1)
        </div>
      `
    }
  ];

  /* ── 3. REAL COMPANY DRIVE ARCHIVES (2025/2026 BATCH) ───────────── */
  const DRIVE_ARCHIVES_QUESTIONS = [
    {
      id: 'drv-1',
      company: 'TCS',
      title: 'TCS NQT 2025/2026: Prime Factorial Subarray Sum',
      tier: 'Prime (₹9.0 LPA) / Digital (₹7.0 LPA)',
      difficulty: 'Medium',
      frequency: '🔥 High Frequency Recall',
      description: 'Given an array of positive integers <code>Arr</code> of size <code>N</code> and an integer <code>K</code>, find the total count of contiguous subarrays whose total sum consists only of prime factors strictly less than or equal to <code>K</code>.',
      sampleInput: 'N = 5, K = 3, Arr = [2, 3, 5, 1, 4]',
      sampleOutput: '6 Subarrays',
      tags: ['Sliding Window', 'Prime Sieve', 'Math'],
      analysis: 'Precompute 2-smooth & 3-smooth numbers using a prime sieve up to the maximum subarray sum. Then use a sliding window / prefix frequency array to count valid spans in O(N).'
    },
    {
      id: 'drv-2',
      company: 'Wipro',
      title: 'Wipro Turbo 2025/2026: Optimal Network Packet Routing',
      tier: 'Wipro Turbo (₹6.5 LPA) / Elite',
      difficulty: 'Medium',
      frequency: '🔥 Asked in August 2025 Drive',
      description: 'Given <code>N</code> server nodes connected by bidirectional communication channels with latency weights and bandwidth capacity constraints, find the path with minimum total latency that maintains a minimum bandwidth of <code>B_min</code>.',
      sampleInput: 'Nodes = 6, Edges = 8, B_min = 50 Mbps',
      sampleOutput: 'Minimum Latency = 18 ms',
      tags: ['Dijkstra', 'Graph Filtering', 'Priority Queue'],
      analysis: 'Filter out edges with capacity less than B_min. On the remaining subgraph, execute Dijkstra\'s algorithm with a min-priority queue starting from the source server.'
    },
    {
      id: 'drv-3',
      company: 'Amazon',
      title: 'Amazon SDE-1 OA 2025/2026: Package Delivery Trucks Utilization',
      tier: 'Amazon SDE-1 (₹28 - ₹45 LPA)',
      difficulty: 'Hard',
      frequency: '🔥 Top Asked OA 2025',
      description: 'Amazon logistics has <code>N</code> parcel weights in order along a conveyor belt and <code>K</code> available trucks. Parcels must be loaded sequentially onto trucks without splitting. Find the minimum truck capacity required so all parcels are delivered in at most <code>K</code> trips.',
      sampleInput: 'weights = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], K = 5',
      sampleOutput: 'Minimum Capacity = 15',
      tags: ['Binary Search on Answer', 'Greedy'],
      analysis: 'The search range is bounded by [max(weights), sum(weights)]. For a candidate capacity M, greedily fill trucks and check if total trucks <= K. Time complexity: O(N log(Sum)).'
    },
    {
      id: 'drv-4',
      company: 'Infosys',
      title: 'Infosys SP / DSE 2025/2026: Lexicographical Tree Paths',
      tier: 'Specialist Programmer (₹9.5 LPA)',
      difficulty: 'Hard',
      frequency: '🔥 HackWithInfy Finalist Question',
      description: 'Given a tree with <code>N</code> vertices labeled with English characters, determine the lexicographically smallest string that can be generated along any simple path between any pair of leaf nodes.',
      sampleInput: 'N = 7, Tree nodes = [a, b, a, c, z, b, a]',
      sampleOutput: '"abac"',
      tags: ['Tree DFS', 'String Hashing', 'Centroid Decomposition'],
      analysis: 'Perform double-ended DFS from leaf nodes combined with polynomial string hashing or suffix comparisons.'
    },
    {
      id: 'drv-5',
      company: 'Google',
      title: 'Google University Grad 2025/2026: Distributed Sliding Window Invalidation',
      tier: 'Software Engineer L3 (₹35 - ₹55 LPA)',
      difficulty: 'Hard',
      frequency: '🔥 Google APAC Drive Question',
      description: 'Given a stream of distributed events with timestamps and access keys, implement an eviction policy that computes the maximum key frequency within sliding time window <code>T</code> while discarding stale timestamps in O(1) amortized time.',
      sampleInput: 'Stream events = [(1, "A"), (3, "B"), (4, "A"), (7, "A")], T = 5',
      sampleOutput: 'Peak Frequency = 3 ("A")',
      tags: ['Monotonic Deque', 'Sliding Window', 'Hash Map'],
      analysis: 'Maintain a deque of active timestamps alongside a frequency hash map. Evict stale elements from the head of the deque as current timestamp exceeds window T.'
    },
    {
      id: 'drv-6',
      company: 'Cognizant',
      title: 'Cognizant Elevate 2025/2026: String Anagram Frequency Diff',
      tier: 'GenC Elevate (₹5.5 LPA)',
      difficulty: 'Easy',
      frequency: '🔥 Common On-Campus Question',
      description: 'Given two strings <code>s1</code> and <code>s2</code>, find the minimum number of character alterations required to make both strings valid anagrams of each other.',
      sampleInput: 's1 = "cognizant", s2 = "conqueror"',
      sampleOutput: '5 alterations required',
      tags: ['Hash Map', 'Frequency Counting', 'Strings'],
      analysis: 'Count character frequencies in two size-26 integer arrays. Sum positive differences |count1[i] - count2[i]|.'
    },
    {
      id: 'drv-7',
      company: 'Goldman Sachs',
      title: 'Goldman Sachs 2025/2026: High-Frequency Stock Trading Profit',
      tier: 'Analyst (₹24 - ₹32 LPA)',
      difficulty: 'Hard',
      frequency: '🔥 Quantitative Trading Round',
      description: 'Given daily prices and a transaction fee per completed trade, calculate maximum profit achievable with at most <code>K</code> completed transactions with a 1-day cooling period.',
      sampleInput: 'prices = [3, 2, 6, 5, 0, 3], K = 2, fee = 1',
      sampleOutput: 'Maximum Profit = 6',
      tags: ['3D DP', 'State Machine', 'Optimization'],
      analysis: 'Maintain 3D DP states <code>dp[day][k][has_stock]</code> or compress state variables with cooling day transitions.'
    }
  ];

  /* ── 4. APTITUDE & CORE CS & INTERVIEW DATA ──────────────────────── */
  const APTITUDE_DATA = {
    quant: {
      title: 'Quantitative Reasoning',
      icon: '📐',
      subtitle: 'Speed Math, Arithmetic, Algebra & Number Systems',
      questions: [
        {
          q: 'A train 240 m long passes a pole in 24 seconds. How long will it take to pass a platform 650 m long?',
          options: ['65 sec', '89 sec', '100 sec', '150 sec'],
          correct: 1,
          explanation: 'Speed = 240 / 24 = 10 m/s. Total distance = 240 + 650 = 890 m. Time = 890 / 10 = 89 seconds.'
        },
        {
          q: 'A man buys a cycle for ₹1400 and sells it at a loss of 15%. What is the selling price?',
          options: ['₹1090', '₹1160', '₹1190', '₹1202'],
          correct: 2,
          explanation: 'Loss = 15% of 1400 = ₹210. Selling price = 1400 - 210 = ₹1190.'
        },
        {
          q: 'A and B together can do work in 12 days; B alone in 30 days. In how many days can A alone finish?',
          options: ['18 days', '20 days', '24 days', '25 days'],
          correct: 1,
          explanation: 'A\'s 1-day work = 1/12 - 1/30 = 3/60 = 1/20. Thus, A alone takes 20 days.'
        }
      ]
    },
    logic: {
      title: 'Logical Reasoning',
      icon: '🧩',
      subtitle: 'Syllogisms, Blood Relations, Coding-Decoding & Puzzles',
      questions: [
        {
          q: 'Pointing to a boy in a photo, Suresh said, "He is the son of the only son of my mother." How is Suresh related?',
          options: ['Brother', 'Uncle', 'Father', 'Grandfather'],
          correct: 2,
          explanation: 'The only son of Suresh\'s mother is Suresh himself. So the boy is his son (Suresh is Father).'
        },
        {
          q: 'If "COGNIZANT" is written as "DPHOJABOU", how is "INFOSYS" written in that code?',
          options: ['JOGPTZT', 'JPGPTZT', 'JOGPTZU', 'JOFRTZT'],
          correct: 0,
          explanation: 'Each letter is shifted +1 in alphabet: I->J, N->O, F->G, O->P, S->T, Y->Z, S->T => JOGPTZT.'
        }
      ]
    },
    verbal: {
      title: 'Verbal Ability',
      icon: '📖',
      subtitle: 'Sentence Correction, Reading Comprehension & Vocabulary',
      questions: [
        {
          q: 'Choose the correct synonym for "METICULOUS":',
          options: ['Careless', 'Painstaking & Thorough', 'Hasty', 'Arrogant'],
          correct: 1,
          explanation: '"Meticulous" means showing great attention to detail; very careful and precise.'
        },
        {
          q: 'Find the grammatically correct sentence:',
          options: [
            'Neither the manager nor the employees was present.',
            'Neither the manager nor the employees were present.',
            'Neither the manager or the employees was present.',
            'Neither the manager nor the employees is present.'
          ],
          correct: 1,
          explanation: 'In "neither...nor" constructions, the verb agrees with the subject closest to it ("employees", which is plural => "were present").'
        }
      ]
    },
    di: {
      title: 'Data Interpretation',
      icon: '🔢',
      subtitle: 'Bar Charts, Pie Charts, Tables & Trend Analysis',
      questions: [
        {
          q: 'In a company of 500 employees, a pie chart shows IT department occupies 72°. How many employees are in IT?',
          options: ['80', '100', '120', '140'],
          correct: 1,
          explanation: 'Percentage = 72° / 360° = 20%. Employees = 20% of 500 = 100 employees.'
        }
      ]
    }
  };

  /* ── 5. RENDER FUNCTIONS ────────────────────────────────────────── */
  let currentCompanyFilter = 'all';
  let currentDifficultyFilter = 'all';
  let currentTopicFilter = 'all';
  let searchQuery = '';
  let activeCodingProblem = null;

  function renderLeetCodeGrid() {
    const grid = $('prep-questions-grid');
    if (!grid) return;

    const allFiltered = LEETCODE_DSA_QUESTIONS.filter((q) => {
      const matchCompany = currentCompanyFilter === 'all' || q.companies.some((c) => c.toLowerCase().includes(currentCompanyFilter.toLowerCase()));
      const matchDiff = currentDifficultyFilter === 'all' || q.difficulty.toLowerCase() === currentDifficultyFilter.toLowerCase();
      const matchTopic = currentTopicFilter === 'all' || q.topic.toLowerCase().includes(currentTopicFilter.toLowerCase());
      const matchSearch = !searchQuery || q.title.toLowerCase().includes(searchQuery) || q.description.toLowerCase().includes(searchQuery);
      return matchCompany && matchDiff && matchTopic && matchSearch;
    });

    const filtered = isProActive() ? allFiltered : allFiltered.filter((q) => LEETCODE_DSA_QUESTIONS.indexOf(q) < 3);
    $('count-dsa-badge') && ($('count-dsa-badge').textContent = isProActive() ? filtered.length : `${filtered.length}/${allFiltered.length}`);

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div style="grid-column:1/-1; text-align:center; padding:40px 20px; background:#f8fafc; border:1px dashed #cbd5e1; border-radius:12px;">
          <div style="font-size:32px; margin-bottom:8px;">🔍</div>
          <div style="font-size:15px; font-weight:700; color:#1e293b;">No matching DSA questions found</div>
          <div style="font-size:12.5px; color:#64748b; margin-top:4px;">Try changing the company filter or clearing your search term.</div>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered.map((q) => {
      const diffColor = q.difficulty === 'Easy' ? '#16a34a' : q.difficulty === 'Medium' ? '#d97706' : '#dc2626';
      const diffBg = q.difficulty === 'Easy' ? '#dcfce7' : q.difficulty === 'Medium' ? '#fef3c7' : '#fee2e2';

      return `
        <div class="card p-5" style="display:flex; flex-direction:column; justify-content:space-between; border:1px solid #e2e8f0; transition:all 0.2s; position:relative; background:#ffffff;">
          <div>
            <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:8px;">
              <span class="badge" style="background:${diffBg}; color:${diffColor}; font-weight:800; font-size:11px; padding:2px 8px; border-radius:6px;">
                ${q.difficulty.toUpperCase()}
              </span>
              <span style="font-size:11px; font-weight:700; color:#475569; background:#f1f5f9; padding:2px 8px; border-radius:10px;">
                ${q.frequency}
              </span>
            </div>

            <div style="font-size:15px; font-weight:800; color:#0f172a; margin-bottom:6px;">
              ${q.title}
            </div>

            <div style="font-size:12px; color:#64748b; line-height:1.5; margin-bottom:12px; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden;">
              ${q.description.replace(/<[^>]*>?/gm, '')}
            </div>

            <div style="display:flex; flex-wrap:wrap; gap:4px; margin-bottom:14px;">
              ${q.companies.map((c) => `
                <span style="font-size:10.5px; font-weight:600; color:#334155; background:#f8fafc; border:1px solid #cbd5e1; padding:2px 6px; border-radius:4px;">
                  ${c}
                </span>
              `).join('')}
            </div>
          </div>

          <div style="display:flex; gap:8px; border-top:1px solid #f1f5f9; padding-top:12px;">
            <button type="button" class="btn btn-sm btn-primary btn-solve-dsa" data-id="${q.id}" style="flex:1; justify-content:center; font-weight:700;">
              💻 Solve &amp; Run Code
            </button>
            <button type="button" class="btn btn-sm btn-outline btn-editorial-dsa" data-id="${q.id}" title="View Solution & Complexity">
              💡 Editorial
            </button>
          </div>
        </div>
      `;
    }).join('');

    // Bind solve buttons
    grid.querySelectorAll('.btn-solve-dsa').forEach((btn) => {
      btn.addEventListener('click', () => {
        openCodingModal(btn.dataset.id, 'code');
      });
    });

    grid.querySelectorAll('.btn-editorial-dsa').forEach((btn) => {
      btn.addEventListener('click', () => {
        openCodingModal(btn.dataset.id, 'editorial');
      });
    });
  }

  function renderDriveArchivesGrid() {
    const grid = $('prep-archives-grid');
    if (!grid) return;

    const filtered = DRIVE_ARCHIVES_QUESTIONS.filter((q) => {
      const matchCompany = currentCompanyFilter === 'all' || q.company.toLowerCase().includes(currentCompanyFilter.toLowerCase());
      const matchDiff = currentDifficultyFilter === 'all' || q.difficulty.toLowerCase() === currentDifficultyFilter.toLowerCase();
      const matchSearch = !searchQuery || q.title.toLowerCase().includes(searchQuery) || q.description.toLowerCase().includes(searchQuery);
      return matchCompany && matchDiff && matchSearch;
    });

    $('count-archives-badge') && ($('count-archives-badge').textContent = filtered.length);

    if (!isProActive()) {
      grid.innerHTML = `<div class="card p-5" style="grid-column:1/-1;text-align:center;padding:40px;border:1px dashed #cbd5e1;background:#f8fafc"><div style="font-size:28px">🔒</div><h3 style="margin:8px 0;color:#0f172a">Drive archives are part of Pro</h3><p style="color:#64748b;margin:0 0 16px">Free accounts can practice the first three DSA questions. Pro opens the complete DSA set and company drive archives.</p><button type="button" class="btn btn-primary" data-open-pro>View Pro access</button></div>`;
      grid.querySelector('[data-open-pro]')?.addEventListener('click', openSubscriptionModal);
      return;
    }

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div style="grid-column:1/-1; text-align:center; padding:40px 20px; background:#f8fafc; border:1px dashed #cbd5e1; border-radius:12px;">
          <div style="font-size:32px; margin-bottom:8px;">🏢</div>
          <div style="font-size:15px; font-weight:700; color:#1e293b;">No matching Drive recall questions found</div>
          <div style="font-size:12.5px; color:#64748b; margin-top:4px;">Try selecting "⭐ All Companies" or clearing search.</div>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered.map((q) => {
      return `
        <div class="card p-5" style="border:1px solid #e2e8f0; display:flex; flex-direction:column; justify-content:space-between; background:#ffffff;">
          <div>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
              <span class="badge" style="background:#fef3c7; color:#92400e; font-weight:800; font-size:11px; padding:2px 8px; border-radius:6px;">
                ${q.company} DRIVE RECALL
              </span>
              <span style="font-size:11px; font-weight:700; color:#2563eb; background:#eff6ff; padding:2px 8px; border-radius:10px;">
                ${q.tier}
              </span>
            </div>

            <div style="font-size:15px; font-weight:800; color:#0f172a; margin-bottom:6px;">
              ${q.title}
            </div>

            <div style="font-size:12.5px; color:#475569; line-height:1.5; margin-bottom:10px;">
              ${q.description}
            </div>

            <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:6px; padding:8px 10px; font-size:11.5px; font-family:monospace; color:#334155; margin-bottom:12px;">
              <strong>Sample I/O:</strong> ${q.sampleInput} &rarr; <strong>${q.sampleOutput}</strong>
            </div>

            <div style="font-size:12px; color:#065f46; background:#ecfdf5; border:1px solid #a7f3d0; border-radius:6px; padding:8px 10px; margin-bottom:14px;">
              <strong>💡 Drive Approach:</strong> ${q.analysis}
            </div>
          </div>

          <div style="display:flex; gap:8px;">
            <button type="button" class="btn btn-sm btn-primary btn-solve-archive" data-id="${q.id}" style="flex:1; justify-content:center; font-weight:700;">
              🚀 Practice Drive Solution
            </button>
          </div>
        </div>
      `;
    }).join('');

    grid.querySelectorAll('.btn-solve-archive').forEach((btn) => {
      btn.addEventListener('click', () => {
        // Map to corresponding problem or solver
        const item = DRIVE_ARCHIVES_QUESTIONS.find((x) => x.id === btn.dataset.id);
        if (item) {
          openDriveArchiveModal(item);
        }
      });
    });
  }

  /* ── 6. CODING PROBLEM MODAL CONTROLLER ─────────────────────────── */
  function openCodingModal(problemId, initialTab = 'code') {
    const q = LEETCODE_DSA_QUESTIONS.find((x) => x.id === problemId);
    if (!q) return;
    if (!isProActive() && LEETCODE_DSA_QUESTIONS.indexOf(q) >= 3) {
      openSubscriptionModal();
      return;
    }

    activeCodingProblem = q;
    const modal = $('modal-prep-coding');
    if (!modal) return;

    $('ide-modal-title').textContent = q.title;
    $('ide-modal-badge').textContent = q.difficulty.toUpperCase();
    $('ide-modal-badge').style.background = q.difficulty === 'Easy' ? '#22c55e' : q.difficulty === 'Medium' ? '#f59e0b' : '#ef4444';
    $('ide-modal-companies').textContent = q.companies.join(', ');

    $('ide-problem-description').innerHTML = q.description;
    $('ide-example-box').innerHTML = `<strong>Input:</strong> ${q.exampleInput}<br/><strong>Output:</strong> ${q.exampleOutput}<br/><strong>Explanation:</strong> ${q.explanation}`;
    $('ide-constraints-list').innerHTML = q.constraints.map((c) => `<li>${c}</li>`).join('');

    $('ide-editorial-content').innerHTML = q.editorial;

    const langSelect = $('ide-lang-select');
    const editor = $('ide-code-editor');

    const updateEditorCode = () => {
      const lang = langSelect.value;
      editor.value = q.starterCode[lang] || q.starterCode.python || '// Write your solution here...';
    };

    updateEditorCode();
    langSelect.onchange = updateEditorCode;

    // Reset Console
    $('ide-output-console').innerHTML = `<span style="color:#fbbf24;">Editor only.</span> Code execution and submission evaluation are not available.`;

    if (initialTab === 'editorial') {
      switchIdeTab('editorial');
    } else {
      switchIdeTab('desc');
    }

    modal.style.display = 'flex';
  }

  function switchIdeTab(tab) {
    if (tab === 'desc') {
      $('ide-tab-desc-btn').classList.add('active');
      $('ide-tab-editorial-btn').classList.remove('active');
      $('ide-pane-description').classList.remove('hidden');
      $('ide-pane-editorial').classList.add('hidden');
    } else {
      $('ide-tab-editorial-btn').classList.add('active');
      $('ide-tab-desc-btn').classList.remove('active');
      $('ide-pane-editorial').classList.remove('hidden');
      $('ide-pane-description').classList.add('hidden');
    }
  }

  function runCodeSimulation() {
    const consoleBox = $('ide-output-console');
    if (!consoleBox) return;
    consoleBox.innerHTML = '<span style="color:#fbbf24;font-weight:700">Code execution is unavailable.</span><br/><span style="color:#94a3b8">Your code has not been run or evaluated. Copy it into a compiler for the selected language.</span>';
  }

  function submitCodeSimulation() {
    const consoleBox = $('ide-output-console');
    if (!consoleBox) return;

    consoleBox.innerHTML = '<span style="color:#fbbf24;font-weight:700">Submission evaluation is unavailable.</span><br/><span style="color:#94a3b8">No hidden tests were run and no progress score was recorded.</span>';
  }

  function closeCodingModal() {
    const modal = $('modal-prep-coding');
    if (modal) modal.style.display = 'none';
  }

  /* ── 7. SUBSCRIPTION MODAL CONTROLLER ───────────────────────────── */
  function openSubscriptionModal() {
    const modal = $('modal-prep-subscription');
    if (modal) modal.style.display = 'flex';
  }

  function closeSubscriptionModal() {
    const modal = $('modal-prep-subscription');
    if (modal) modal.style.display = 'none';
  }

  async function activateProSubscription() {
    try {
      if (window.apiFetch) {
        const res = await apiFetch('/student/subscription/activate', {
          method: 'POST',
          body: JSON.stringify({ plan: $('plan-lifetime-pass')?.classList.contains('active-plan') ? 'lifetime' : 'season_pass' }),
        });
        if (res?.success) setSubscription(res.subscription);
      }
    } catch (err) {
      if (window.showToast) showToast(err.message || 'Checkout is not available yet.', 'warning');
      return;
    }
    if (window.showToast) showToast('Checkout is not available yet.', 'warning');
  }

  function openDriveArchiveModal(item) {
    // Open in interactive code runner with item details
    const pseudoProblem = {
      id: item.id,
      title: item.title,
      difficulty: item.difficulty,
      companies: [item.company],
      description: item.description,
      exampleInput: item.sampleInput,
      exampleOutput: item.sampleOutput,
      explanation: item.analysis,
      constraints: ['Constraints matching ' + item.tier, 'Time Limit: 1.0s'],
      starterCode: {
        python: `# ${item.title}\n# Tier: ${item.tier}\n\ndef solve():\n    # Implement optimal approach: ${item.tags.join(', ')}\n    pass\n\nif __name__ == '__main__':\n    solve()`,
        cpp: `// ${item.title}\n#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    // Optimal Drive Implementation\n    return 0;\n}`,
        java: `// ${item.title}\nimport java.util.*;\n\npublic class Solution {\n    public static void main(String[] args) {\n        // Drive Solution\n    }\n}`,
        javascript: `// ${item.title}\nfunction solve() {\n  // Drive Solution\n}\nsolve();`
      },
      editorial: `
        <h4 style="font-weight:800; color:#1e293b; margin-top:0;">Drive Analysis: ${item.company}</h4>
        <p>${item.analysis}</p>
        <div style="background:#f1f5f9; padding:10px 14px; border-radius:8px; font-size:12.5px; margin:10px 0;">
          <strong>Target Role:</strong> ${item.tier}<br/>
          <strong>Key Topics:</strong> ${item.tags.join(' · ')}
        </div>
      `
    };

    LEETCODE_DSA_QUESTIONS.push(pseudoProblem);
    openCodingModal(pseudoProblem.id, 'code');
  }

  /* ── 8. APTITUDE QUIZ MODAL CONTROLLER ──────────────────────────── */
  let currentQuiz = null;
  let currentQIndex = 0;
  let quizScore = 0;

  function openAptitudeModule(topicKey) {
    const data = APTITUDE_DATA[topicKey];
    if (!data) return;

    currentQuiz = data;
    currentQIndex = 0;
    quizScore = 0;

    renderQuizStep();
  }

  function renderQuizStep() {
    const data = currentQuiz;
    const q = data.questions[currentQIndex];

    const html = `
      <div style="margin-bottom:16px;">
        <div style="display:flex; justify-content:space-between; align-items:center; font-size:12.5px; color:#64748b; margin-bottom:8px;">
          <span>Question <strong>${currentQIndex + 1}</strong> of ${data.questions.length}</span>
          <span>Score: <strong style="color:#2563eb;">${quizScore}/${data.questions.length}</strong></span>
        </div>
        <div style="font-size:14.5px; font-weight:700; color:#1e293b; line-height:1.5; margin-bottom:16px;">
          ${q.q}
        </div>
        <div style="display:flex; flex-direction:column; gap:10px;" id="quiz-options-box">
          ${q.options.map((opt, i) => `
            <button type="button" class="btn btn-secondary quiz-opt-btn" data-index="${i}" style="justify-content:flex-start; text-align:left; font-size:13.5px; padding:10px 14px;">
              <span style="font-weight:700; margin-right:8px;">${String.fromCharCode(65 + i)}.</span> ${opt}
            </button>
          `).join('')}
        </div>
        <div id="quiz-feedback-box" style="display:none; margin-top:14px; padding:12px; border-radius:8px; font-size:13px;"></div>
        <div id="quiz-next-bar" style="display:none; margin-top:14px; text-align:right;">
          <button type="button" class="btn btn-primary" id="btn-quiz-next">
            ${currentQIndex < data.questions.length - 1 ? 'Next Question &rarr;' : 'Finish Quiz'}
          </button>
        </div>
      </div>
    `;

    openGenericModal(`${data.icon} ${data.title} Quiz`, html);

    // Bind option selection
    document.querySelectorAll('.quiz-opt-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const selected = parseInt(btn.dataset.index, 10);
        handleQuizAnswer(selected, q.correct, q.explanation);
      });
    });
  }

  function handleQuizAnswer(selected, correct, explanation) {
    document.querySelectorAll('.quiz-opt-btn').forEach((b) => (b.disabled = true));
    const feedback = $('quiz-feedback-box');
    const nextBar = $('quiz-next-bar');

    if (selected === correct) {
      quizScore++;
      feedback.style.display = 'block';
      feedback.style.background = '#ecfdf5';
      feedback.style.border = '1px solid #a7f3d0';
      feedback.style.color = '#065f46';
      feedback.innerHTML = `<strong>✅ Correct!</strong> ${explanation}`;
    } else {
      feedback.style.display = 'block';
      feedback.style.background = '#fef2f2';
      feedback.style.border = '1px solid #fecaca';
      feedback.style.color = '#991b1b';
      feedback.innerHTML = `<strong>❌ Incorrect.</strong> ${explanation}`;
    }

    nextBar.style.display = 'block';
    $('btn-quiz-next').addEventListener('click', () => {
      if (currentQIndex < currentQuiz.questions.length - 1) {
        currentQIndex++;
        renderQuizStep();
      } else {
        showQuizResults();
      }
    });
  }

  function showQuizResults() {
    const html = `
      <div style="text-align:center; padding:20px 0;">
        <div style="font-size:44px; margin-bottom:10px;">🏆</div>
        <h3 style="font-size:18px; font-weight:800; color:#1e293b; margin:0 0 6px;">Quiz Completed!</h3>
        <p style="font-size:14px; color:#64748b; margin-bottom:16px;">
          You scored <strong>${quizScore}</strong> out of <strong>${currentQuiz.questions.length}</strong>!
        </p>
        <button type="button" class="btn btn-primary" id="btn-quiz-retry" style="margin:0 auto;">
          🔄 Retry Quiz
        </button>
      </div>
    `;
    openGenericModal(`Quiz Complete`, html);
    $('btn-quiz-retry')?.addEventListener('click', () => {
      currentQIndex = 0;
      quizScore = 0;
      renderQuizStep();
    });
  }

  /* ── 9. GENERIC MODAL WRAPPER ───────────────────────────────────── */
  function openGenericModal(title, bodyHtml) {
    let modal = $('prep-generic-modal');
    if (!modal) {
      const modalEl = document.createElement('div');
      modalEl.id = 'prep-generic-modal';
      modalEl.className = 'modal-overlay';
      modalEl.style.display = 'none';
      modalEl.innerHTML = `
        <div class="modal" style="max-width:560px; width:100%; border-radius:14px; overflow:hidden;">
          <div class="modal-header" style="background:#f8fafc; border-bottom:1px solid #e2e8f0; padding:14px 20px;">
            <h2 class="modal-title" id="generic-modal-title" style="font-size:16px; font-weight:800; color:#1e293b; margin:0;">Modal</h2>
            <button class="modal-close" id="generic-modal-close">&times;</button>
          </div>
          <div class="modal-body" id="generic-modal-body" style="padding:20px; max-height:480px; overflow-y:auto;"></div>
        </div>
      `;
      document.body.appendChild(modalEl);
      modal = modalEl;
      $('generic-modal-close').addEventListener('click', () => (modal.style.display = 'none'));
      modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.style.display = 'none';
      });
    }

    $('generic-modal-title').textContent = title;
    $('generic-modal-body').innerHTML = bodyHtml;
    modal.style.display = 'flex';
  }

  /* ── 10. INITIALIZATION & EVENT BINDINGS ─────────────────────────── */
  async function syncSubscriptionFromServer() {
    try {
      if (window.apiFetch) {
        const res = await apiFetch('/student/subscription/status');
        if (res && res.success && res.subscription) {
          setSubscription(res.subscription);
          renderLeetCodeGrid();
          renderDriveArchivesGrid();
        }
      }
    } catch (e) {
      // Fail closed: local browser state never grants subscription access.
      setSubscription({ isPro: false, plan: 'none', status: 'inactive' });
      renderLeetCodeGrid();
      renderDriveArchivesGrid();
    }
  }

  function initPrepHub() {
    updateProUI();
    syncSubscriptionFromServer();
    renderLeetCodeGrid();
    renderDriveArchivesGrid();

    // Pro Subscription Triggers
    $('btn-open-subscription')?.addEventListener('click', openSubscriptionModal);
    $('modal-subscription-close')?.addEventListener('click', closeSubscriptionModal);
    $('modal-subscription-cancel')?.addEventListener('click', closeSubscriptionModal);
    $('btn-activate-subscription-pro')?.addEventListener('click', activateProSubscription);

    // Plan Card selection
    $('plan-season-pass')?.addEventListener('click', () => {
      $('plan-season-pass').classList.add('active-plan');
      $('plan-season-pass').style.border = '2px solid #2563eb';
      $('plan-season-pass').style.background = '#eff6ff';
      $('plan-lifetime-pass').classList.remove('active-plan');
      $('plan-lifetime-pass').style.border = '1px solid #cbd5e1';
      $('plan-lifetime-pass').style.background = '#ffffff';
    });

    $('plan-lifetime-pass')?.addEventListener('click', () => {
      $('plan-lifetime-pass').classList.add('active-plan');
      $('plan-lifetime-pass').style.border = '2px solid #2563eb';
      $('plan-lifetime-pass').style.background = '#eff6ff';
      $('plan-season-pass').classList.remove('active-plan');
      $('plan-season-pass').style.border = '1px solid #cbd5e1';
      $('plan-season-pass').style.background = '#ffffff';
    });

    // Company Filter Chips
    document.querySelectorAll('.company-chip-btn').forEach((chip) => {
      chip.addEventListener('click', () => {
        document.querySelectorAll('.company-chip-btn').forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        currentCompanyFilter = chip.dataset.company;
        renderLeetCodeGrid();
        renderDriveArchivesGrid();
      });
    });

    // Main Category Tabs
    document.querySelectorAll('.prep-tab-nav-btn').forEach((tabBtn) => {
      tabBtn.addEventListener('click', () => {
        document.querySelectorAll('.prep-tab-nav-btn').forEach((b) => b.classList.remove('active'));
        tabBtn.classList.add('active');
        const tab = tabBtn.dataset.tab;

        $('prep-tab-content-dsa')?.classList.add('hidden');
        $('prep-tab-content-archives')?.classList.add('hidden');
        $('prep-tab-content-aptitude')?.classList.add('hidden');
        $('prep-tab-content-core-cs')?.classList.add('hidden');
        $('prep-tab-content-interview-hr')?.classList.add('hidden');

        if (tab === 'dsa-arena') $('prep-tab-content-dsa')?.classList.remove('hidden');
        if (tab === 'drive-archives') $('prep-tab-content-archives')?.classList.remove('hidden');
        if (tab === 'aptitude') $('prep-tab-content-aptitude')?.classList.remove('hidden');
        if (tab === 'core-cs') $('prep-tab-content-core-cs')?.classList.remove('hidden');
        if (tab === 'interview-hr') $('prep-tab-content-interview-hr')?.classList.remove('hidden');
      });
    });

    // Search and Dropdown Filters
    $('prep-search-input')?.addEventListener('input', (e) => {
      searchQuery = e.target.value.toLowerCase().trim();
      renderLeetCodeGrid();
      renderDriveArchivesGrid();
    });

    $('prep-difficulty-filter')?.addEventListener('change', (e) => {
      currentDifficultyFilter = e.target.value;
      renderLeetCodeGrid();
      renderDriveArchivesGrid();
    });

    $('prep-topic-filter')?.addEventListener('change', (e) => {
      currentTopicFilter = e.target.value;
      renderLeetCodeGrid();
    });

    // IDE Modal Tabs & Runner
    $('ide-modal-close')?.addEventListener('click', closeCodingModal);
    $('ide-tab-desc-btn')?.addEventListener('click', () => switchIdeTab('desc'));
    $('ide-tab-editorial-btn')?.addEventListener('click', () => switchIdeTab('editorial'));
    $('ide-run-code-btn')?.addEventListener('click', runCodeSimulation);
    $('ide-submit-code-btn')?.addEventListener('click', submitCodeSimulation);
    $('ide-reset-code-btn')?.addEventListener('click', () => {
      if (activeCodingProblem) {
        const lang = $('ide-lang-select').value;
        $('ide-code-editor').value = activeCodingProblem.starterCode[lang] || '';
      }
    });

    // Aptitude buttons
    $('btn-apt-quant')?.addEventListener('click', () => openAptitudeModule('quant'));
    $('btn-apt-logic')?.addEventListener('click', () => openAptitudeModule('logic'));
    $('btn-apt-verbal')?.addEventListener('click', () => openAptitudeModule('verbal'));
    $('btn-apt-di')?.addEventListener('click', () => openAptitudeModule('di'));

    // Core CS cheat sheet buttons
    $('btn-tech-dbms')?.addEventListener('click', () => {
      openGenericModal('🗄️ DBMS Master Interview Toolkit', `
        <div style="font-size:13px; color:#334155; line-height:1.6;">
          <h4 style="color:#0f172a; margin-top:0;">1. ACID Properties Explained</h4>
          <p><strong>Atomicity:</strong> Transactions execute completely or roll back entirely.<br/>
          <strong>Consistency:</strong> Ensures database transitions from one valid state to another.<br/>
          <strong>Isolation:</strong> Concurrent transactions don't interfere with each other.<br/>
          <strong>Durability:</strong> Committed data persists even in hardware failure.</p>
          <h4 style="color:#0f172a;">2. High-Frequency SQL: Nth Highest Salary</h4>
          <pre style="background:#f1f5f9; padding:8px 12px; border-radius:6px; font-family:monospace;">SELECT DISTINCT salary FROM Employees ORDER BY salary DESC LIMIT 1 OFFSET N-1;</pre>
        </div>
      `);
    });

    $('btn-tech-os')?.addEventListener('click', () => {
      openGenericModal('💻 Operating Systems Blueprint', `
        <div style="font-size:13px; color:#334155; line-height:1.6;">
          <h4 style="color:#0f172a; margin-top:0;">1. Process vs Thread</h4>
          <p>A <strong>process</strong> has its own address space, heap and descriptors. A <strong>thread</strong> is a lightweight execution stream sharing the process address space.</p>
          <h4 style="color:#0f172a;">2. 4 Conditions for Deadlock</h4>
          <p>1. Mutual Exclusion · 2. Hold and Wait · 3. No Preemption · 4. Circular Wait.</p>
        </div>
      `);
    });

    $('btn-tech-cn')?.addEventListener('click', () => {
      openGenericModal('🌐 Computer Networks Blueprint', `
        <div style="font-size:13px; color:#334155; line-height:1.6;">
          <h4 style="color:#0f172a; margin-top:0;">1. TCP 3-Way Handshake</h4>
          <p>Client sends <strong>SYN</strong> &rarr; Server responds with <strong>SYN-ACK</strong> &rarr; Client acknowledges with <strong>ACK</strong>.</p>
          <h4 style="color:#0f172a;">2. What happens when you type google.com?</h4>
          <p>1. Browser cache check &rarr; 2. DNS query to resolve IP &rarr; 3. TCP handshake &rarr; 4. TLS cryptographic negotiation &rarr; 5. HTTP GET request &rarr; 6. Web server renders DOM.</p>
        </div>
      `);
    });

    $('btn-tech-dsa')?.addEventListener('click', () => {
      // Switch to DSA tab
      $('prep-nav-dsa')?.click();
    });

    $('btn-int-hr')?.addEventListener('click', () => {
      openGenericModal('🤝 HR STAR Method Framework', `
        <div style="font-size:13px; color:#334155; line-height:1.6;">
          <h4 style="color:#0f172a; margin-top:0;">The STAR Method Formula</h4>
          <p><strong>S</strong>ituation: Set the scene.<br/>
          <strong>T</strong>ask: Describe your responsibility.<br/>
          <strong>A</strong>ction: Explain the specific steps you took.<br/>
          <strong>R</strong>esult: Quantify the impact with numbers!</p>
          <h4 style="color:#0f172a;">Example: "Tell me about a challenging bug you fixed."</h4>
          <p><em>"During our project testing (Situation), we noticed the login session expired immediately (Task). I used Chrome DevTools network inspect and identified a missing CORS credentials header in our Express middleware (Action). Fixing this boosted session stability to 99.9% across 200 student users (Result)."</em></p>
        </div>
      `);
    });

    $('btn-int-tech')?.addEventListener('click', () => {
      openGenericModal('⚙️ Technical Whiteboard Blueprint', `
        <div style="font-size:13px; color:#334155; line-height:1.6;">
          <h4 style="color:#0f172a; margin-top:0;">The 5-Step Coding Interview Blueprint</h4>
          <ol style="padding-left:18px;">
            <li><strong>Clarify Constraints:</strong> Ask about input size, negatives, nulls, and duplicate values.</li>
            <li><strong>State the Brute Force:</strong> Mention the O(N^2) naive approach first to establish a baseline.</li>
            <li><strong>Optimize Algorithm:</strong> Propose O(N) or O(N log N) using hash maps, binary search or two pointers.</li>
            <li><strong>Write Clean Code:</strong> Modular, well-named variables, handling edge cases.</li>
            <li><strong>Dry Run Test Cases:</strong> Trace with a sample input before saying you are done!</li>
          </ol>
        </div>
      `);
    });

    $('btn-int-patterns')?.addEventListener('click', () => {
      openGenericModal('🏢 Company Hiring Patterns & Rounds', `
        <div style="font-size:13px; color:#334155; line-height:1.6;">
          <p><strong>TCS:</strong> NQT Cognitive + Advanced Coding (2 problems, 90 mins) &rarr; Tech &amp; HR Interview.</p>
          <p><strong>Amazon:</strong> Online Assessment (2 LeetCode Mediums + Work Style Assessment) &rarr; 3 Technical Rounds.</p>
          <p><strong>Infosys:</strong> HackWithInfy / SP Round (3 DSA Hard problems) &rarr; System Architecture Interview.</p>
          <p><strong>Wipro:</strong> Elite / Turbo National Talent Hunt (Quant + Logic + 2 Coding problems).</p>
        </div>
      `);
    });

    $('btn-int-mock')?.addEventListener('click', () => {
      openGenericModal('🤝 Interview practice prompt', `
        <div style="text-align:center; padding:16px 0;">
          <div style="font-size:36px; margin-bottom:10px;">💬</div>
          <h4 style="font-size:16px; font-weight:800; color:#1e293b; margin:0 0 6px;">Practice a behavioral answer</h4>
          <p style="font-size:13px; color:#64748b; margin-bottom:16px;">
            Describe a technically challenging project. Explain the situation, the decisions you made, and the result. Draft your answer below; automated feedback is not available.
          </p>
          <textarea class="form-control" rows="5" placeholder="Draft your response using Situation, Task, Action, and Result…" style="margin-bottom:12px; font-size:13px;"></textarea>
        </div>
      `);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPrepHub);
  } else {
    initPrepHub();
  }

  window.PrepHub = {
    init: initPrepHub,
    openCodingModal,
    openSubscriptionModal,
    openAptitude: openAptitudeModule,
    isPro: isProActive,
  };
})();
