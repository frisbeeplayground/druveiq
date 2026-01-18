import { 
  type User, 
  type InsertUser, 
  type Topic, 
  type InsertTopic,
  type LearningSession,
  type InsertSession,
  type UserProgress,
  type InsertProgress,
  type UserStats,
  type TopicContent
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getAllTopics(): Promise<Topic[]>;
  getTopic(id: string): Promise<Topic | undefined>;
  createTopic(topic: InsertTopic): Promise<Topic>;
  
  getAllSessions(): Promise<LearningSession[]>;
  getSession(id: string): Promise<LearningSession | undefined>;
  createSession(session: InsertSession): Promise<LearningSession>;
  updateSession(id: string, updates: Partial<LearningSession>): Promise<LearningSession | undefined>;
  
  getAllProgress(): Promise<UserProgress[]>;
  getProgress(topicId: string): Promise<UserProgress | undefined>;
  createProgress(progress: InsertProgress): Promise<UserProgress>;
  updateProgress(topicId: string, updates: Partial<UserProgress>): Promise<UserProgress | undefined>;
  
  getStats(): Promise<UserStats>;
}

const dsaTopics: Array<InsertTopic & { id: string }> = [
  {
    id: "arrays",
    name: "Arrays",
    category: "Data Structures",
    description: "Master array fundamentals, operations, and common patterns used in technical interviews.",
    difficulty: "easy",
    estimatedMinutes: 15,
    icon: "layers",
    content: {
      explanation: "An array is a collection of elements stored at contiguous memory locations. Arrays provide O(1) access time for elements when you know the index. They are the foundation of many other data structures and algorithms. Key operations include insertion, deletion, traversal, and searching. Arrays can be one-dimensional or multi-dimensional, and understanding array manipulation is crucial for solving many coding problems.",
      commonMistakes: [
        "Off-by-one errors when iterating",
        "Not handling empty array cases",
        "Modifying array while iterating over it",
        "Forgetting that arrays are zero-indexed"
      ],
      keyPoints: [
        "O(1) random access by index",
        "O(n) for insertion/deletion in middle",
        "Fixed size in some languages",
        "Contiguous memory allocation"
      ],
      quizQuestions: [
        {
          question: "What is the time complexity to access an element in an array by its index?",
          answer: "O(1) - constant time, because arrays provide direct access through memory address calculation.",
          hints: [
            "Think about how arrays store elements in memory",
            "Each element's position can be calculated directly"
          ]
        },
        {
          question: "Why is insertion at the beginning of an array expensive?",
          answer: "Because all existing elements need to be shifted one position to the right, resulting in O(n) time complexity.",
          hints: [
            "Consider what happens to existing elements",
            "Each element after the insertion point needs to move"
          ]
        }
      ]
    }
  },
  {
    id: "binary-search",
    name: "Binary Search",
    category: "Algorithms",
    description: "Learn the divide-and-conquer approach to efficiently search in sorted collections.",
    difficulty: "medium",
    estimatedMinutes: 20,
    icon: "search",
    content: {
      explanation: "Binary Search is an efficient algorithm for finding an element in a sorted array. It works by repeatedly dividing the search interval in half. If the target value is less than the middle element, search continues in the lower half; otherwise, it continues in the upper half. This process continues until the target is found or the interval is empty. The time complexity is O(log n), making it much faster than linear search for large datasets.",
      commonMistakes: [
        "Forgetting to check if array is sorted first",
        "Integer overflow when calculating mid: use (left + right) / 2 can overflow",
        "Off-by-one errors in boundary conditions",
        "Infinite loops due to incorrect pointer updates"
      ],
      keyPoints: [
        "Only works on sorted arrays",
        "O(log n) time complexity",
        "Use mid = left + (right - left) / 2 to avoid overflow",
        "Can be used to find first/last occurrence"
      ],
      quizQuestions: [
        {
          question: "What is the time complexity of binary search?",
          answer: "O(log n) - logarithmic time, because we eliminate half the search space with each comparison.",
          hints: [
            "Think about how many comparisons are needed",
            "Each step halves the remaining elements to search"
          ]
        },
        {
          question: "What happens if you apply binary search to an unsorted array?",
          answer: "The algorithm may return incorrect results or fail to find elements that exist, because it relies on the sorted property to decide which half to search.",
          hints: [
            "Consider how the algorithm decides which half to search",
            "What assumption does binary search make about the data?"
          ]
        }
      ]
    }
  },
  {
    id: "recursion",
    name: "Recursion",
    category: "Patterns",
    description: "Understand recursive thinking, base cases, and how the call stack works.",
    difficulty: "medium",
    estimatedMinutes: 25,
    icon: "repeat",
    content: {
      explanation: "Recursion is a technique where a function calls itself to solve a problem by breaking it down into smaller subproblems. Every recursive solution needs a base case (the simplest case that doesn't require further recursion) and a recursive case (where the function calls itself with a modified input). Understanding the call stack is crucial - each recursive call adds a frame to the stack, and they resolve in reverse order (LIFO).",
      commonMistakes: [
        "Missing or incorrect base case causing infinite recursion",
        "Not progressing toward the base case",
        "Stack overflow from too many recursive calls",
        "Not understanding how values are returned up the call stack"
      ],
      keyPoints: [
        "Every recursion needs a base case",
        "Each call should progress toward base case",
        "Call stack stores function states",
        "Tail recursion can be optimized by compilers"
      ],
      quizQuestions: [
        {
          question: "What happens if a recursive function has no base case?",
          answer: "It causes infinite recursion, eventually leading to a stack overflow error when the call stack exceeds its limit.",
          hints: [
            "What stops a recursive function from calling itself forever?",
            "Consider what happens to memory as calls pile up"
          ]
        },
        {
          question: "What is the relationship between recursion and iteration?",
          answer: "Every recursive solution can be converted to an iterative one and vice versa. Recursion uses the call stack implicitly, while iteration uses explicit loops. Some problems are more naturally expressed recursively.",
          hints: [
            "Think about what the call stack does automatically",
            "How would you simulate that with a loop?"
          ]
        }
      ]
    }
  },
  {
    id: "sorting",
    name: "Sorting Algorithms",
    category: "Algorithms",
    description: "Compare different sorting algorithms, their complexities, and when to use each.",
    difficulty: "medium",
    estimatedMinutes: 30,
    icon: "arrow-up-down",
    content: {
      explanation: "Sorting is the process of arranging elements in a specific order. Common algorithms include Bubble Sort O(n²), Selection Sort O(n²), Insertion Sort O(n²), Merge Sort O(n log n), Quick Sort O(n log n) average, and Heap Sort O(n log n). Each has trade-offs in terms of time complexity, space complexity, and stability. Understanding when to use each algorithm is key to efficient problem solving.",
      commonMistakes: [
        "Using inefficient algorithms for large datasets",
        "Not considering stability requirements",
        "Ignoring space complexity in memory-constrained situations",
        "Choosing Quick Sort without considering worst-case scenarios"
      ],
      keyPoints: [
        "O(n log n) is optimal for comparison-based sorting",
        "Stable sorts preserve relative order of equal elements",
        "In-place algorithms use O(1) extra space",
        "Quick Sort is fastest in practice but O(n²) worst case"
      ],
      quizQuestions: [
        {
          question: "Why is O(n log n) considered the optimal bound for comparison-based sorting?",
          answer: "Because you need log(n!) comparisons to determine the correct permutation, and log(n!) is asymptotically equal to O(n log n). This is proven mathematically as the lower bound.",
          hints: [
            "Think about how many possible orderings exist for n elements",
            "Each comparison can only distinguish between two possibilities"
          ]
        },
        {
          question: "When would you choose Insertion Sort over Quick Sort?",
          answer: "For small arrays (typically n < 10-20), nearly sorted arrays, or when simplicity is preferred. Insertion Sort has lower constant factors and is adaptive to partially sorted input.",
          hints: [
            "Consider the overhead of Quick Sort's recursive calls",
            "What happens when data is almost sorted?"
          ]
        }
      ]
    }
  },
  {
    id: "linked-lists",
    name: "Linked Lists",
    category: "Data Structures",
    description: "Learn about nodes, pointers, and operations on singly and doubly linked lists.",
    difficulty: "easy",
    estimatedMinutes: 20,
    icon: "link",
    content: {
      explanation: "A linked list is a linear data structure where elements are stored in nodes, and each node contains data and a reference (pointer) to the next node. Unlike arrays, linked lists don't require contiguous memory. There are singly linked lists (one-way traversal), doubly linked lists (two-way traversal), and circular linked lists. Linked lists excel at insertions and deletions but have O(n) access time.",
      commonMistakes: [
        "Losing reference to head when modifying the list",
        "Not handling null/None pointers properly",
        "Memory leaks by not properly removing references",
        "Off-by-one errors when counting nodes"
      ],
      keyPoints: [
        "O(1) insertion/deletion at known position",
        "O(n) access time (no random access)",
        "Dynamic size - grows as needed",
        "Extra memory for storing pointers"
      ],
      quizQuestions: [
        {
          question: "What is the main advantage of linked lists over arrays?",
          answer: "Dynamic size and O(1) insertion/deletion at any known position without shifting elements. Arrays require shifting elements for middle insertions.",
          hints: [
            "Think about what happens when you insert in the middle",
            "Consider memory allocation flexibility"
          ]
        },
        {
          question: "How would you detect a cycle in a linked list?",
          answer: "Use Floyd's cycle detection algorithm (tortoise and hare): have two pointers, one moving one step and another moving two steps. If they meet, there's a cycle.",
          hints: [
            "You need two pointers moving at different speeds",
            "What happens when a fast pointer catches up to a slow one?"
          ]
        }
      ]
    }
  }
];

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private topics: Map<string, Topic>;
  private sessions: Map<string, LearningSession>;
  private progress: Map<string, UserProgress>;

  constructor() {
    this.users = new Map();
    this.topics = new Map();
    this.sessions = new Map();
    this.progress = new Map();
    
    this.initializeTopics();
  }
  
  private initializeTopics() {
    dsaTopics.forEach(topic => {
      this.topics.set(topic.id, topic as Topic);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      id,
      username: insertUser.username,
      password: insertUser.password,
      skillLevel: insertUser.skillLevel ?? "beginner",
      focusArea: insertUser.focusArea ?? "dsa"
    };
    this.users.set(id, user);
    return user;
  }
  
  async getAllTopics(): Promise<Topic[]> {
    return Array.from(this.topics.values());
  }
  
  async getTopic(id: string): Promise<Topic | undefined> {
    return this.topics.get(id);
  }
  
  async createTopic(insertTopic: InsertTopic): Promise<Topic> {
    const id = randomUUID();
    const topic: Topic = { id, ...insertTopic };
    this.topics.set(id, topic);
    return topic;
  }
  
  async getAllSessions(): Promise<LearningSession[]> {
    return Array.from(this.sessions.values())
      .sort((a, b) => new Date(b.startedAt).getTime() - new Date(a.startedAt).getTime());
  }
  
  async getSession(id: string): Promise<LearningSession | undefined> {
    return this.sessions.get(id);
  }
  
  async createSession(insertSession: InsertSession): Promise<LearningSession> {
    const id = randomUUID();
    const session: LearningSession = {
      id,
      topicId: insertSession.topicId,
      mode: insertSession.mode ?? "explain",
      startedAt: new Date(),
      endedAt: null,
      durationSeconds: 0,
      hintsUsed: 0,
      questionsAttempted: 0,
      correctAnswers: 0
    };
    this.sessions.set(id, session);
    
    const existingProgress = await this.getProgress(insertSession.topicId);
    if (!existingProgress) {
      await this.createProgress({
        topicId: insertSession.topicId,
        masteryScore: 0,
        totalAttempts: 1,
        totalCorrect: 0,
        totalHints: 0,
        weakAreas: [],
        lastSessionAt: new Date(),
        status: "in_progress"
      });
    } else {
      await this.updateProgress(insertSession.topicId, {
        totalAttempts: existingProgress.totalAttempts + 1,
        lastSessionAt: new Date(),
        status: "in_progress"
      });
    }
    
    return session;
  }
  
  async updateSession(id: string, updates: Partial<LearningSession>): Promise<LearningSession | undefined> {
    const session = this.sessions.get(id);
    if (!session) return undefined;
    
    const updatedSession = { ...session, ...updates };
    this.sessions.set(id, updatedSession);
    
    if (updates.endedAt && updatedSession.questionsAttempted) {
      const correctRatio = updatedSession.correctAnswers! / updatedSession.questionsAttempted;
      const progress = await this.getProgress(session.topicId);
      if (progress) {
        const newScore = Math.min(100, Math.round(progress.masteryScore + (correctRatio * 15)));
        const status = newScore >= 75 ? "mastered" : "in_progress";
        await this.updateProgress(session.topicId, {
          masteryScore: newScore,
          totalCorrect: progress.totalCorrect + (updatedSession.correctAnswers ?? 0),
          totalHints: progress.totalHints + (updatedSession.hintsUsed ?? 0),
          status
        });
      }
    }
    
    return updatedSession;
  }
  
  async getAllProgress(): Promise<UserProgress[]> {
    return Array.from(this.progress.values());
  }
  
  async getProgress(topicId: string): Promise<UserProgress | undefined> {
    return this.progress.get(topicId);
  }
  
  async createProgress(insertProgress: InsertProgress): Promise<UserProgress> {
    const id = randomUUID();
    const progressEntry: UserProgress = {
      id,
      topicId: insertProgress.topicId,
      masteryScore: insertProgress.masteryScore ?? 0,
      totalAttempts: insertProgress.totalAttempts ?? 0,
      totalCorrect: insertProgress.totalCorrect ?? 0,
      totalHints: insertProgress.totalHints ?? 0,
      weakAreas: insertProgress.weakAreas ?? [],
      lastSessionAt: insertProgress.lastSessionAt ?? null,
      status: insertProgress.status ?? "not_started"
    };
    this.progress.set(insertProgress.topicId, progressEntry);
    return progressEntry;
  }
  
  async updateProgress(topicId: string, updates: Partial<UserProgress>): Promise<UserProgress | undefined> {
    const progressEntry = this.progress.get(topicId);
    if (!progressEntry) return undefined;
    
    const updatedProgress = { ...progressEntry, ...updates };
    this.progress.set(topicId, updatedProgress);
    return updatedProgress;
  }
  
  async getStats(): Promise<UserStats> {
    const allProgress = await this.getAllProgress();
    const allSessions = await this.getAllSessions();
    const allTopics = await this.getAllTopics();
    
    const completedTopics = allProgress.filter(p => p.status === "mastered").length;
    const progressWithScore = allProgress.filter(p => p.masteryScore > 0);
    const avgMastery = progressWithScore.length > 0
      ? Math.round(progressWithScore.reduce((sum, p) => sum + p.masteryScore, 0) / progressWithScore.length)
      : 0;
    
    const totalMinutes = Math.round(
      allSessions.reduce((sum, s) => sum + (s.durationSeconds ?? 0), 0) / 60
    );
    
    const streak = this.calculateStreak(allSessions);
    
    return {
      totalTopics: allTopics.length,
      completedTopics,
      avgMastery,
      totalSessions: allSessions.length,
      totalMinutes,
      currentStreak: streak.current,
      longestStreak: streak.longest
    };
  }
  
  private calculateStreak(sessions: LearningSession[]): { current: number; longest: number } {
    if (sessions.length === 0) return { current: 0, longest: 0 };
    
    const dates = [...new Set(
      sessions.map(s => new Date(s.startedAt).toDateString())
    )].sort((a, b) => new Date(b).getTime() - new Date(a).getTime());
    
    let currentStreak = 0;
    let longestStreak = 0;
    let tempStreak = 1;
    
    const today = new Date().toDateString();
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    
    if (dates[0] === today || dates[0] === yesterday) {
      currentStreak = 1;
      for (let i = 1; i < dates.length; i++) {
        const prev = new Date(dates[i - 1]);
        const curr = new Date(dates[i]);
        const diff = (prev.getTime() - curr.getTime()) / 86400000;
        
        if (diff === 1) {
          currentStreak++;
        } else {
          break;
        }
      }
    }
    
    for (let i = 1; i < dates.length; i++) {
      const prev = new Date(dates[i - 1]);
      const curr = new Date(dates[i]);
      const diff = (prev.getTime() - curr.getTime()) / 86400000;
      
      if (diff === 1) {
        tempStreak++;
      } else {
        longestStreak = Math.max(longestStreak, tempStreak);
        tempStreak = 1;
      }
    }
    longestStreak = Math.max(longestStreak, tempStreak, currentStreak);
    
    return { current: currentStreak, longest: longestStreak };
  }
}

export const storage = new MemStorage();
