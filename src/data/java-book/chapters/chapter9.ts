import type { JavaBookPageData } from "../../../types/javaBook";

export const chapter9: JavaBookPageData[] = [
  {
    id: 901,
    type: "chapter",
    chapter: "Chapter 9",
    title: "Exception Handling",
    subtitle: "Detect failures and recover safely",
    paragraphs: [
      "This chapter explains exception categories, try-catch, finally, throw, throws, custom exceptions and practical handling guidelines.",
    ],
  },

  {
    id: 902,
    type: "content",
    chapter: "Chapter 9 · Exception Handling",
    title: "Exception Hierarchy",
    paragraphs: [
      "Throwable is the root type for Error and Exception. Applications normally handle selected Exception types, not serious JVM Errors.",
    ],
    code: `Throwable
├── Error
│   ├── OutOfMemoryError
│   └── StackOverflowError
└── Exception
    ├── IOException
    └── RuntimeException
        ├── NullPointerException
        └── IllegalArgumentException`,
    points: [
      "Checked exceptions are Exception subclasses excluding RuntimeException",
      "Unchecked exceptions are RuntimeException subclasses",
      "Errors usually represent serious environment or JVM failures",
    ],
  },

  {
    id: 903,
    type: "content",
    chapter: "Chapter 9 · Exception Handling",
    title: "try and catch",
    paragraphs: [
      "Place code that may fail inside try and handle a specific expected exception in catch.",
    ],
    code: `try {
    int result = 10 / 0;
    System.out.println(result);
} catch (ArithmeticException exception) {
    System.out.println("Cannot divide by zero");
}`,
    output: "Cannot divide by zero",
    tip: "Catch the most specific exception that the code can meaningfully handle.",
  },

  {
    id: 904,
    type: "content",
    chapter: "Chapter 9 · Exception Handling",
    title: "Multiple catch Blocks",
    paragraphs: [
      "Multiple catch blocks can handle different failures separately. More specific types must appear before broader types.",
    ],
    code: `try {
    int index = Integer.parseInt("abc");
    System.out.println(new int[2][index]);
} catch (NumberFormatException exception) {
    System.out.println("Invalid number");
} catch (RuntimeException exception) {
    System.out.println("Runtime problem");
}`,
    output: "Invalid number",
  },

  {
    id: 905,
    type: "content",
    chapter: "Chapter 9 · Exception Handling",
    title: "Multi-catch",
    paragraphs: [
      "When different exception types require the same handling, one catch block can list them using |.",
    ],
    code: `try {
    String value = args[0];
    int number = Integer.parseInt(value);
    System.out.println(number);
} catch (ArrayIndexOutOfBoundsException | NumberFormatException exception) {
    System.out.println("Provide one valid integer");
}`,
  },

  {
    id: 906,
    type: "content",
    chapter: "Chapter 9 · Exception Handling",
    title: "finally",
    paragraphs: [
      "finally normally executes after try and catch and is used for cleanup that must happen regardless of success.",
    ],
    code: `try {
    System.out.println("Processing");
} finally {
    System.out.println("Cleanup");
}`,
    output: `Processing
Cleanup`,
    warning: "Avoid returning from finally because it can hide an exception or override an earlier return value.",
  },

  {
    id: 907,
    type: "content",
    chapter: "Chapter 9 · Exception Handling",
    title: "Checked vs Unchecked Exceptions",
    paragraphs: [
      "Checked exceptions must be caught or declared. Unchecked exceptions do not have that compile-time requirement.",
    ],
    code: `static String readFirstLine(Path path) throws IOException {
    return Files.readAllLines(path).get(0);
}

static void validateAge(int age) {
    if (age < 18) {
        throw new IllegalArgumentException("Age must be at least 18");
    }
}`,
    interviewQuestions: [
      {
        question: "Should every RuntimeException be caught?",
        answer: "No. Many indicate programming or validation errors. Catch one only where you can add context, recover or convert it appropriately.",
      },
    ],
  },

  {
    id: 908,
    type: "content",
    chapter: "Chapter 9 · Exception Handling",
    title: "throw and throws",
    paragraphs: [
      "throw creates or rethrows one exception object. throws declares possible exceptions in a method signature.",
    ],
    code: `static void withdraw(double balance, double amount) {
    if (amount > balance) {
        throw new IllegalStateException(
            "Insufficient balance"
        );
    }
}

static String load(Path path) throws IOException {
    return Files.readString(path);
}`,
  },

  {
    id: 909,
    type: "content",
    chapter: "Chapter 9 · Exception Handling",
    title: "Custom Exceptions",
    paragraphs: [
      "A custom exception communicates a domain-specific failure more clearly than a generic exception.",
    ],
    code: `class InsufficientBalanceException extends RuntimeException {
    InsufficientBalanceException(String message) {
        super(message);
    }
}

class BankAccount {
    private double balance;

    void withdraw(double amount) {
        if (amount > balance) {
            throw new InsufficientBalanceException(
                "Requested " + amount + ", available " + balance
            );
        }
        balance -= amount;
    }
}`,
  },

  {
    id: 910,
    type: "content",
    chapter: "Chapter 9 · Exception Handling",
    title: "Exception Chaining",
    paragraphs: [
      "Wrap a lower-level exception when translating it to a domain or service-level exception, and preserve the original cause.",
    ],
    code: `class DataAccessException extends RuntimeException {
    DataAccessException(String message, Throwable cause) {
        super(message, cause);
    }
}

try {
    Files.readString(Path.of("employee.txt"));
} catch (IOException exception) {
    throw new DataAccessException(
        "Could not load employee data", exception
    );
}`,
    tip: "Preserving the cause keeps the original stack trace available for debugging.",
  },

  {
    id: 911,
    type: "content",
    chapter: "Chapter 9 · Exception Handling",
    title: "Try-with-resources",
    paragraphs: [
      "Try-with-resources automatically closes AutoCloseable resources, even when an exception occurs.",
    ],
    code: `Path path = Path.of("employees.txt");

try (BufferedReader reader = Files.newBufferedReader(path)) {
    String line;
    while ((line = reader.readLine()) != null) {
        System.out.println(line);
    }
} catch (IOException exception) {
    System.out.println("Read failed: " + exception.getMessage());
}`,
    note: "Resources are closed in reverse order of declaration.",
  },

  {
    id: 912,
    type: "content",
    chapter: "Chapter 9 · Exception Handling",
    title: "Logging and User Messages",
    paragraphs: [
      "Detailed technical information belongs in logs; users should receive clear, safe messages.",
    ],
    code: `try {
    processPayment();
} catch (PaymentException exception) {
    logger.error("Payment failed for order {}", orderId, exception);
    return "Payment could not be completed. Please retry.";
}`,
    warning: "Do not expose stack traces, database details or secrets in user-facing messages.",
  },

  {
    id: 913,
    type: "content",
    chapter: "Chapter 9 · Exception Handling",
    title: "Exception Handling Best Practices",
    points: [
      "Validate input at system boundaries",
      "Catch only exceptions you can handle meaningfully",
      "Do not catch Throwable or Error in normal business code",
      "Do not silently ignore exceptions",
      "Preserve the original cause when wrapping",
      "Use try-with-resources for closeable resources",
      "Give exceptions descriptive messages without secrets",
      "Avoid using exceptions for ordinary control flow",
    ],
  },

  {
    id: 914,
    type: "content",
    chapter: "Chapter 9 · Exception Handling",
    title: "Chapter Summary",
    points: [
      "Exceptions separate failure handling from normal logic",
      "Checked exceptions must be caught or declared",
      "Unchecked exceptions are RuntimeException subclasses",
      "finally supports cleanup",
      "throw and throws have different purposes",
      "Custom exceptions express domain failures",
      "Try-with-resources closes resources automatically",
    ],
    practice: [
      "Handle invalid integer input without crashing.",
      "Create an InvalidOrderException with order details.",
      "Read a file using try-with-resources.",
      "Wrap IOException in a custom DataAccessException while preserving the cause.",
    ],
  },

];