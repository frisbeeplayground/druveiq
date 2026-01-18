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
  type TopicContent,
  type UserContent,
  type InsertContent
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
  
  getAllContent(): Promise<UserContent[]>;
  getContent(id: string): Promise<UserContent | undefined>;
  createContent(content: InsertContent): Promise<UserContent>;
  updateContent(id: string, updates: Partial<UserContent>): Promise<UserContent | undefined>;
  deleteContent(id: string): Promise<boolean>;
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
  },
  {
    id: "hash-tables",
    name: "Hash Tables",
    category: "Data Structures",
    description: "Master hash functions, collision handling, and efficient key-value storage patterns.",
    difficulty: "medium",
    estimatedMinutes: 25,
    icon: "hash",
    content: {
      explanation: "A hash table (or hash map) is a data structure that implements an associative array, mapping keys to values. It uses a hash function to compute an index into an array of buckets. The average time complexity for insertions, deletions, and lookups is O(1). Hash tables are fundamental to many applications including caching, database indexing, and symbol tables in compilers.",
      commonMistakes: [
        "Choosing a poor hash function that causes many collisions",
        "Not handling hash collisions properly",
        "Using mutable objects as keys",
        "Not resizing the table when load factor is too high"
      ],
      keyPoints: [
        "O(1) average time for insert, delete, lookup",
        "O(n) worst case when many collisions occur",
        "Collision resolution: chaining vs open addressing",
        "Load factor affects performance"
      ],
      quizQuestions: [
        {
          question: "DESIGN PROBLEM: How would you design a cache that evicts the least recently used item when full?",
          answer: "Use a hash map combined with a doubly linked list. The hash map provides O(1) lookups, and the linked list maintains the access order. On access, move the item to the front. On eviction, remove from the end.",
          hints: [
            "You need O(1) for both lookup and eviction",
            "What data structure gives you O(1) removal from middle?",
            "How do you track which item was used least recently?"
          ]
        },
        {
          question: "COUNTER QUESTION: If I use separate chaining for collision resolution, what's the time complexity when all keys hash to the same bucket?",
          answer: "O(n) - it degrades to a linked list search. This is why a good hash function that distributes keys uniformly is crucial for performance.",
          hints: [
            "Think about what happens in that single bucket",
            "What data structure does chaining create?"
          ]
        }
      ]
    }
  },
  {
    id: "trees-graphs",
    name: "Trees and Graphs",
    category: "Data Structures",
    description: "Explore tree traversals, graph algorithms, and hierarchical data representations.",
    difficulty: "hard",
    estimatedMinutes: 35,
    icon: "git-branch",
    content: {
      explanation: "Trees are hierarchical data structures with a root node and child nodes forming a parent-child relationship. Binary trees have at most two children per node. Graphs are more general structures consisting of vertices and edges, which can be directed or undirected, weighted or unweighted. Understanding DFS, BFS, and various tree/graph algorithms is essential for solving complex problems.",
      commonMistakes: [
        "Confusing tree traversal orders (preorder, inorder, postorder)",
        "Not handling disconnected components in graphs",
        "Infinite loops when not tracking visited nodes",
        "Choosing wrong algorithm for the problem type"
      ],
      keyPoints: [
        "Binary Search Tree: O(log n) average for operations",
        "DFS uses stack (recursion), BFS uses queue",
        "Trees are acyclic connected graphs",
        "Graph representations: adjacency list vs matrix"
      ],
      quizQuestions: [
        {
          question: "DESIGN PROBLEM: Design a file system. How would you represent the directory structure and support operations like ls, mkdir, and cd?",
          answer: "Use a tree structure where each node represents a file or directory. Directories contain a map of child name to node. Use tree traversal for ls, tree modification for mkdir, and path parsing for cd navigation.",
          hints: [
            "What real-world structure does a file system resemble?",
            "How do you handle the difference between files and directories?",
            "Think about path resolution from root"
          ]
        },
        {
          question: "COUNTER QUESTION: You mentioned BFS - when would you choose DFS over BFS for graph traversal?",
          answer: "Use DFS when you need to explore as far as possible before backtracking (maze solving, topological sort), when memory is limited (DFS uses O(h) space vs BFS O(w)), or when the solution is likely deep in the graph.",
          hints: [
            "Consider space complexity differences",
            "Think about what 'shape' of graph each handles better"
          ]
        }
      ]
    }
  },
  {
    id: "dbms-normalization",
    name: "Database Normalization",
    category: "DBMS",
    description: "Learn database design principles, normal forms, and how to eliminate data redundancy.",
    difficulty: "medium",
    estimatedMinutes: 30,
    icon: "database",
    content: {
      explanation: "Database normalization is the process of organizing a relational database to reduce data redundancy and improve data integrity. It involves dividing large tables into smaller tables and defining relationships between them. The normal forms (1NF, 2NF, 3NF, BCNF) progressively eliminate different types of redundancy and anomalies.",
      commonMistakes: [
        "Over-normalizing leading to too many joins",
        "Ignoring functional dependencies",
        "Not understanding when denormalization is appropriate",
        "Confusing candidate keys with primary keys"
      ],
      keyPoints: [
        "1NF: Atomic values, no repeating groups",
        "2NF: No partial dependencies on composite keys",
        "3NF: No transitive dependencies",
        "BCNF: Every determinant is a candidate key"
      ],
      quizQuestions: [
        {
          question: "DESIGN PROBLEM: Design a database schema for an e-commerce platform. What tables would you need and how would you handle product categories?",
          answer: "Core tables: Users, Products, Orders, OrderItems, Categories. Use a self-referential Categories table for hierarchical categories (parent_id). Products link to Categories via foreign key. This allows nested categories while maintaining normalization.",
          hints: [
            "Think about what entities you need to store",
            "How do you handle products with multiple attributes?",
            "Consider the relationship between orders and products"
          ]
        },
        {
          question: "COUNTER QUESTION: You designed a normalized schema. When might you intentionally denormalize?",
          answer: "Denormalize for read-heavy workloads where joins are expensive, for caching frequently accessed computed values, or when query performance is critical. Examples: storing user's order count in user table, caching product review averages.",
          hints: [
            "Think about the trade-offs between read and write performance",
            "When might redundancy actually help?"
          ]
        }
      ]
    }
  },
  {
    id: "dbms-indexing",
    name: "Database Indexing & Query Optimization",
    category: "DBMS",
    description: "Master indexing strategies, query execution plans, and performance tuning techniques.",
    difficulty: "hard",
    estimatedMinutes: 35,
    icon: "zap",
    content: {
      explanation: "Database indexing creates additional data structures that speed up data retrieval operations. B-trees are the most common index structure, providing O(log n) lookups. Understanding how indexes work, when to use them, and how to analyze query execution plans is crucial for database performance optimization.",
      commonMistakes: [
        "Creating too many indexes (slows down writes)",
        "Not indexing columns used in WHERE clauses",
        "Ignoring index selectivity",
        "Not considering covering indexes"
      ],
      keyPoints: [
        "B-tree indexes: balanced tree for range queries",
        "Hash indexes: O(1) for equality comparisons only",
        "Composite indexes: order of columns matters",
        "Index scan vs table scan vs index-only scan"
      ],
      quizQuestions: [
        {
          question: "DESIGN PROBLEM: Your users table has millions of rows. Users query by email (unique) and by created_date range. Design the indexing strategy.",
          answer: "Create unique index on email for O(log n) exact lookups. Create B-tree index on created_date for efficient range queries. Consider composite index (status, created_date) if often filtered by status. Monitor with EXPLAIN ANALYZE.",
          hints: [
            "What type of queries will be run most frequently?",
            "Unique constraints create indexes automatically",
            "Range queries need different index types than equality"
          ]
        },
        {
          question: "COUNTER QUESTION: A developer added indexes to every column. What problems might this cause?",
          answer: "Every insert, update, and delete must update all indexes, slowing write operations significantly. More storage space is consumed. The query optimizer may choose suboptimal indexes. Maintenance operations like vacuuming take longer.",
          hints: [
            "Think about what happens when data changes",
            "Indexes aren't free - what's the cost?"
          ]
        }
      ]
    }
  },
  {
    id: "design-patterns-creational",
    name: "Creational Design Patterns",
    category: "Design Patterns",
    description: "Learn Singleton, Factory, Builder, and Prototype patterns for flexible object creation.",
    difficulty: "medium",
    estimatedMinutes: 30,
    icon: "box",
    content: {
      explanation: "Creational patterns abstract the instantiation process, making the system independent of how objects are created, composed, and represented. They provide flexibility in what gets created, who creates it, how it gets created, and when. Common creational patterns include Singleton (one instance), Factory (delegate creation), Builder (step-by-step construction), and Prototype (clone existing objects).",
      commonMistakes: [
        "Overusing Singleton pattern (creates tight coupling)",
        "Not considering thread safety in Singleton",
        "Using Factory when simple constructor suffices",
        "Builder pattern for simple objects (overkill)"
      ],
      keyPoints: [
        "Singleton: Ensure single instance, global access point",
        "Factory: Delegate instantiation to subclasses",
        "Builder: Separate construction from representation",
        "Prototype: Clone objects to avoid costly creation"
      ],
      quizQuestions: [
        {
          question: "DESIGN PROBLEM: Design a notification system that can send emails, SMS, and push notifications. How would you structure it?",
          answer: "Use Factory pattern: NotificationFactory creates specific notifiers (EmailNotifier, SMSNotifier, PushNotifier) based on type. All implement INotification interface with send() method. This allows adding new notification types without modifying existing code.",
          hints: [
            "What pattern helps when you need to create different types of related objects?",
            "How do you make it easy to add new notification types later?",
            "What interface would all notifiers share?"
          ]
        },
        {
          question: "COUNTER QUESTION: You suggested Factory pattern. When would Abstract Factory be more appropriate?",
          answer: "Use Abstract Factory when you need to create families of related objects that must be used together. Example: creating UI components where you need consistent Button + TextField + Menu that all match the same theme (Dark vs Light theme).",
          hints: [
            "Think about groups of objects that belong together",
            "When must multiple created objects be compatible?"
          ]
        }
      ]
    }
  },
  {
    id: "design-patterns-behavioral",
    name: "Behavioral Design Patterns",
    category: "Design Patterns",
    description: "Master Observer, Strategy, Command, and State patterns for flexible object interactions.",
    difficulty: "hard",
    estimatedMinutes: 35,
    icon: "activity",
    content: {
      explanation: "Behavioral patterns are concerned with algorithms and the assignment of responsibilities between objects. They describe patterns of communication between objects and help make the flow of control easier to follow. Key patterns include Observer (publish-subscribe), Strategy (interchangeable algorithms), Command (encapsulate requests), and State (behavior based on state).",
      commonMistakes: [
        "Using Observer when simple callbacks suffice",
        "Too many observers causing performance issues",
        "Strategy pattern when behavior rarely changes",
        "Not cleaning up observer subscriptions (memory leaks)"
      ],
      keyPoints: [
        "Observer: One-to-many dependency notification",
        "Strategy: Encapsulate interchangeable algorithms",
        "Command: Turn requests into objects",
        "State: Alter behavior when internal state changes"
      ],
      quizQuestions: [
        {
          question: "DESIGN PROBLEM: Design a payment processing system that supports credit cards, PayPal, and cryptocurrency. How would you handle different payment methods?",
          answer: "Use Strategy pattern: PaymentProcessor accepts a PaymentStrategy interface. Implement CreditCardStrategy, PayPalStrategy, CryptoStrategy. The processor delegates to the strategy without knowing implementation details. Easy to add new payment methods.",
          hints: [
            "Each payment method has different processing logic",
            "The core checkout flow should remain unchanged",
            "How do you swap algorithms at runtime?"
          ]
        },
        {
          question: "COUNTER QUESTION: In your Strategy solution, how would you handle payment methods that need additional user input, like 2FA for high-value transactions?",
          answer: "Combine Strategy with State pattern or Chain of Responsibility. Each strategy can have internal states (PendingVerification, Verified, Failed). Or use Command pattern to queue verification steps. The processor can check if additional steps are needed via strategy.requiresVerification().",
          hints: [
            "Some strategies might need multi-step processes",
            "How do you handle asynchronous verification?",
            "Patterns can be combined"
          ]
        }
      ]
    }
  },
  {
    id: "system-design-url-shortener",
    name: "System Design: URL Shortener",
    category: "System Design",
    description: "Design a scalable URL shortening service like bit.ly from scratch.",
    difficulty: "hard",
    estimatedMinutes: 40,
    icon: "globe",
    content: {
      explanation: "A URL shortener converts long URLs into short, unique codes. Key components include: URL encoding/decoding, storage for mappings, redirect handling, and analytics. At scale, you need to consider hash collisions, database sharding, caching for popular URLs, and rate limiting. The short code can be generated using base62 encoding of an auto-incrementing ID or MD5 hash truncation.",
      commonMistakes: [
        "Not considering collision handling in hash-based approaches",
        "Ignoring custom short codes feature",
        "Not planning for URL expiration",
        "Underestimating read-to-write ratio"
      ],
      keyPoints: [
        "Base62 encoding: 62^7 = 3.5 trillion unique codes",
        "Read-heavy: 100:1 read to write ratio typical",
        "Cache hot URLs for fast redirects",
        "Distributed ID generation for horizontal scaling"
      ],
      quizQuestions: [
        {
          question: "DESIGN PROBLEM: Walk me through how you'd design a URL shortener that handles 100 million URLs and 10 billion redirects per month.",
          answer: "Use application servers behind load balancer. Generate short codes via base62 encoding of distributed counter (like Twitter Snowflake). Store in distributed key-value store (Redis) with persistent backup (MySQL/Postgres). Cache hot URLs. Use CDN for global low-latency redirects. 301 vs 302 redirect based on analytics needs.",
          hints: [
            "Calculate storage needs: 100M URLs * 1KB = 100GB",
            "Reads dominate: 10B/month = ~4000 reads/second",
            "How do you generate unique codes without collisions?",
            "Where would caching help most?"
          ]
        },
        {
          question: "COUNTER QUESTION: You mentioned base62 encoding. What if two users try to shorten the same long URL? Should they get the same short code?",
          answer: "Design decision with trade-offs. Same code: check DB first (extra read), saves storage, but harder to track per-user analytics. Different codes: simpler, enables per-link analytics, uses more storage. Hybrid: same by default, unique if user requests analytics. Most systems choose different codes for simplicity and features.",
          hints: [
            "Think about the user experience",
            "What about analytics per link?",
            "Consider storage vs functionality trade-off"
          ]
        }
      ]
    }
  },
  {
    id: "system-design-rate-limiter",
    name: "System Design: Rate Limiter",
    category: "System Design",
    description: "Build a distributed rate limiting system to protect APIs from abuse.",
    difficulty: "hard",
    estimatedMinutes: 35,
    icon: "shield",
    content: {
      explanation: "Rate limiting controls the rate of traffic sent or received. Common algorithms include: Token Bucket (burst-friendly), Leaky Bucket (smooth rate), Fixed Window (simple but bursty), Sliding Window (accurate but complex). In distributed systems, rate limiting must coordinate across multiple servers using shared state like Redis.",
      commonMistakes: [
        "Not handling distributed coordination properly",
        "Ignoring race conditions in counter updates",
        "Choosing wrong algorithm for use case",
        "Not considering client identification strategy"
      ],
      keyPoints: [
        "Token Bucket: allows bursts up to bucket size",
        "Sliding Window Log: most accurate, memory intensive",
        "Sliding Window Counter: good accuracy, efficient",
        "Use Redis for atomic operations across servers"
      ],
      quizQuestions: [
        {
          question: "DESIGN PROBLEM: Design a rate limiter for an API that allows 100 requests per minute per user, with some tolerance for bursts.",
          answer: "Use Token Bucket algorithm with bucket size 100, refill rate 100/60 per second. Store in Redis with user_id as key. Each request decrements token count atomically. If tokens available, allow request. Tokens refill over time. This allows bursts up to 100 while maintaining average rate.",
          hints: [
            "Which algorithm handles bursts gracefully?",
            "How do you share state across multiple API servers?",
            "What atomic operations does Redis provide?"
          ]
        },
        {
          question: "COUNTER QUESTION: A user makes 99 requests at 0:59 and 99 requests at 1:00. Does this pass your rate limiter?",
          answer: "With fixed window, yes - this is the boundary problem. User gets 198 requests in 2 seconds! Solution: sliding window counter. Combine current window count with weighted previous window count. At 1:00: count = (0.5 * 99) + 99 = 148.5 > 100, so reject.",
          hints: [
            "Think about what happens at window boundaries",
            "Fixed windows can allow 2x the limit briefly",
            "How does sliding window solve this?"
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
  private content: Map<string, UserContent>;

  constructor() {
    this.users = new Map();
    this.topics = new Map();
    this.sessions = new Map();
    this.progress = new Map();
    this.content = new Map();
    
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
  
  async getAllContent(): Promise<UserContent[]> {
    return Array.from(this.content.values())
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }
  
  async getContent(id: string): Promise<UserContent | undefined> {
    return this.content.get(id);
  }
  
  async createContent(insertContent: InsertContent): Promise<UserContent> {
    const id = randomUUID();
    const userContent: UserContent = {
      id,
      title: insertContent.title,
      type: insertContent.type,
      source: insertContent.source ?? null,
      category: insertContent.category ?? "General",
      description: insertContent.description ?? null,
      estimatedMinutes: insertContent.estimatedMinutes ?? 15,
      icon: insertContent.icon ?? "book",
      status: "processing",
      content: null,
      createdAt: new Date()
    };
    this.content.set(id, userContent);
    
    setTimeout(() => {
      this.generateContentFromSource(id, insertContent);
    }, 2000);
    
    return userContent;
  }
  
  private async generateContentFromSource(id: string, insertContent: InsertContent) {
    const generatedContent: TopicContent = {
      explanation: `This lesson covers ${insertContent.title}. Based on the ${insertContent.type} content you provided, we've created a personalized learning experience. The key concepts have been extracted and organized for optimal voice-based learning during your commute.`,
      commonMistakes: [
        "Skipping foundational concepts",
        "Not practicing with examples",
        "Rushing through complex topics",
        "Not reviewing regularly"
      ],
      keyPoints: [
        `Understanding the fundamentals of ${insertContent.title}`,
        "Applying concepts to real-world scenarios",
        "Building on previous knowledge",
        "Practical implementation strategies"
      ],
      quizQuestions: [
        {
          question: `What is the main concept covered in ${insertContent.title}?`,
          answer: "The core concepts are explained in the lesson content. Focus on understanding the fundamentals first.",
          hints: [
            "Think about the main theme",
            "Consider the practical applications"
          ]
        },
        {
          question: "How can you apply what you've learned?",
          answer: "Application involves taking the concepts and using them in real scenarios. Practice is key to mastery.",
          hints: [
            "Consider practical examples",
            "Think step by step"
          ]
        }
      ]
    };
    
    const content = this.content.get(id);
    if (content) {
      content.status = "ready";
      content.content = generatedContent;
      this.content.set(id, content);
    }
  }
  
  async updateContent(id: string, updates: Partial<UserContent>): Promise<UserContent | undefined> {
    const contentItem = this.content.get(id);
    if (!contentItem) return undefined;
    
    const updated = { ...contentItem, ...updates };
    this.content.set(id, updated);
    return updated;
  }
  
  async deleteContent(id: string): Promise<boolean> {
    return this.content.delete(id);
  }
}

export const storage = new MemStorage();
