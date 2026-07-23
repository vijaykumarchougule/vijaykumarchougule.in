import type { JavaBookPageData } from "../../../types/javaBook";

export const chapter11: JavaBookPageData[] = [
  {
    id: 1101,
    type: "chapter",
    chapter: "Chapter 11",
    title: "Multithreading Basics",
    subtitle: "Run tasks concurrently and protect shared state",
    paragraphs: [
      "This chapter introduces threads, Runnable, thread lifecycle, race conditions, synchronisation, locks, executors, Callable and futures.",
    ],
  },

  {
    id: 1102,
    type: "content",
    chapter: "Chapter 11 · Multithreading Basics",
    title: "Process, Thread and Concurrency",
    paragraphs: [
      "A process is a running program. A thread is an execution path within a process. Concurrency means tasks make progress during overlapping time periods.",
    ],
    points: [
      "Threads in one process share heap memory",
      "Each thread has its own call stack",
      "Concurrency can improve responsiveness and throughput",
      "Shared mutable state creates correctness risks",
    ],
  },

  {
    id: 1103,
    type: "content",
    chapter: "Chapter 11 · Multithreading Basics",
    title: "Creating a Thread",
    code: `Thread worker = new Thread(() -> {
    System.out.println(
        "Running on " + Thread.currentThread().getName()
    );
});

worker.start();`,
    note: "Call start to schedule a new thread. Calling run directly executes on the current thread.",
  },

  {
    id: 1104,
    type: "content",
    chapter: "Chapter 11 · Multithreading Basics",
    title: "Runnable",
    paragraphs: [
      "Runnable represents a task that produces no result and cannot declare checked exceptions in its run method.",
    ],
    code: `Runnable task = () -> {
    for (int count = 1; count <= 3; count++) {
        System.out.println("Count: " + count);
    }
};

Thread thread = new Thread(task, "counter-thread");
thread.start();`,
  },

  {
    id: 1105,
    type: "content",
    chapter: "Chapter 11 · Multithreading Basics",
    title: "Thread Lifecycle and join",
    paragraphs: [
      "A thread moves through states such as NEW, RUNNABLE, WAITING, TIMED_WAITING, BLOCKED and TERMINATED. join waits for another thread to finish.",
    ],
    code: `Thread worker = new Thread(() -> {
    System.out.println("Work completed");
});

worker.start();
worker.join();
System.out.println("Main continues");`,
    output: `Work completed
Main continues`,
    warning: "The exact scheduling order is generally not guaranteed unless coordination establishes it.",
  },

  {
    id: 1106,
    type: "content",
    chapter: "Chapter 11 · Multithreading Basics",
    title: "sleep and Interruption",
    code: `try {
    Thread.sleep(1000);
} catch (InterruptedException exception) {
    Thread.currentThread().interrupt();
    return;
}`,
    tip: "Restore the interrupt status when you cannot rethrow InterruptedException and need to stop processing.",
  },

  {
    id: 1107,
    type: "content",
    chapter: "Chapter 11 · Multithreading Basics",
    title: "Race Conditions",
    paragraphs: [
      "A race condition occurs when a result depends on unpredictable interleaving of operations on shared data. value++ is not one atomic action.",
    ],
    code: `class Counter {
    private int value;

    void increment() {
        value++;
    }

    int getValue() {
        return value;
    }
}`,
    warning: "Running increment concurrently can lose updates even though the code looks simple.",
  },

  {
    id: 1108,
    type: "content",
    chapter: "Chapter 11 · Multithreading Basics",
    title: "synchronized",
    paragraphs: [
      "synchronized provides mutual exclusion and memory visibility for code guarded by the same monitor.",
    ],
    code: `class Counter {
    private int value;

    synchronized void increment() {
        value++;
    }

    synchronized int getValue() {
        return value;
    }
}`,
    interviewQuestions: [
      {
        question: "What problem does synchronized solve?",
        answer: "It allows one thread at a time to execute a guarded critical section and establishes visibility guarantees for the same monitor.",
      },
    ],
  },

  {
    id: 1109,
    type: "content",
    chapter: "Chapter 11 · Multithreading Basics",
    title: "Atomic Variables",
    paragraphs: [
      "Atomic classes provide lock-free thread-safe operations for individual variables.",
    ],
    code: `class Counter {
    private final AtomicInteger value = new AtomicInteger();

    void increment() {
        value.incrementAndGet();
    }

    int getValue() {
        return value.get();
    }
}`,
    note: "Atomic variables are excellent for simple counters but do not automatically protect multi-variable invariants.",
  },

  {
    id: 1110,
    type: "content",
    chapter: "Chapter 11 · Multithreading Basics",
    title: "volatile",
    paragraphs: [
      "volatile provides visibility of the latest written value and prevents selected reorderings. It does not make compound actions atomic.",
    ],
    code: `class Worker implements Runnable {
    private volatile boolean running = true;

    public void run() {
        while (running) {
            // Perform work
        }
    }

    void stop() {
        running = false;
    }
}`,
    warning: "volatile int count does not make count++ thread-safe.",
  },

  {
    id: 1111,
    type: "content",
    chapter: "Chapter 11 · Multithreading Basics",
    title: "Lock",
    paragraphs: [
      "Lock provides explicit locking with capabilities such as tryLock and interruptible acquisition. Always unlock in finally.",
    ],
    code: `class Inventory {
    private final Lock lock = new ReentrantLock();
    private int quantity = 10;

    void reduce() {
        lock.lock();
        try {
            if (quantity > 0) {
                quantity--;
            }
        } finally {
            lock.unlock();
        }
    }
}`,
  },

  {
    id: 1112,
    type: "content",
    chapter: "Chapter 11 · Multithreading Basics",
    title: "ExecutorService",
    paragraphs: [
      "ExecutorService separates task submission from thread creation and reuses worker threads.",
    ],
    code: `ExecutorService executor = Executors.newFixedThreadPool(2);

try {
    executor.submit(() -> System.out.println("Task 1"));
    executor.submit(() -> System.out.println("Task 2"));
} finally {
    executor.shutdown();
}`,
    tip: "Prefer executors over manually creating a new Thread for every task.",
  },

  {
    id: 1113,
    type: "content",
    chapter: "Chapter 11 · Multithreading Basics",
    title: "Callable and Future",
    paragraphs: [
      "Callable can return a value and throw checked exceptions. Future represents the pending result.",
    ],
    code: `ExecutorService executor = Executors.newSingleThreadExecutor();

try {
    Callable<Integer> task = () -> 20 + 30;
    Future<Integer> future = executor.submit(task);

    System.out.println(future.get());
} finally {
    executor.shutdown();
}`,
    output: "50",
    warning: "Future.get blocks. Use timeouts or asynchronous composition when indefinite waiting is unacceptable.",
  },

  {
    id: 1114,
    type: "content",
    chapter: "Chapter 11 · Multithreading Basics",
    title: "Deadlock",
    paragraphs: [
      "Deadlock can occur when threads wait forever for locks held by each other.",
    ],
    points: [
      "Acquire multiple locks in a consistent global order",
      "Keep critical sections small",
      "Avoid calling unknown external code while holding a lock",
      "Use tryLock with timeout when appropriate",
      "Prefer higher-level concurrency utilities",
    ],
    code: `// Risky pattern
synchronized (firstLock) {
    synchronized (secondLock) {
        // Work
    }
}

// Every thread must acquire locks in the same order.`,
  },

  {
    id: 1115,
    type: "content",
    chapter: "Chapter 11 · Multithreading Basics",
    title: "Thread-Safe Design",
    points: [
      "Prefer immutable objects",
      "Confine mutable data to one thread",
      "Use concurrent collections when suitable",
      "Protect invariants with one clear locking policy",
      "Avoid shared global mutable state",
      "Document thread-safety assumptions",
      "Measure before adding parallelism",
    ],
  },

  {
    id: 1116,
    type: "content",
    chapter: "Chapter 11 · Multithreading Basics",
    title: "Chapter Summary",
    points: [
      "Threads share process memory but have separate stacks",
      "start launches work on another thread",
      "join waits for completion",
      "Race conditions arise from unsynchronised shared mutation",
      "synchronized, locks and atomics provide coordination",
      "volatile gives visibility but not compound atomicity",
      "Executors manage reusable thread pools",
    ],
    practice: [
      "Run two named threads and print their names.",
      "Demonstrate a race condition with a shared counter.",
      "Fix the counter using synchronized and AtomicInteger.",
      "Submit Callable tasks and collect their results.",
    ],
  },

];