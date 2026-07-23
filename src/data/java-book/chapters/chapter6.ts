import type { JavaBookPageData } from "../../../types/javaBook";

export const chapter6: JavaBookPageData[] = [
  {
    id: 601,
    type: "chapter",
    chapter: "Chapter 6",
    title: "Four Pillars of OOP",
    subtitle: "Encapsulation, inheritance, polymorphism and abstraction",
    paragraphs: [
      "This chapter explains the four major object-oriented principles and shows how they work together in practical Java design.",
    ],
  },

  {
    id: 602,
    type: "content",
    chapter: "Chapter 6 · Four Pillars of OOP",
    title: "Encapsulation",
    paragraphs: [
      "Encapsulation hides internal state and exposes controlled operations. It protects class invariants.",
    ],
    code: `class BankAccount {
    private double balance;

    public void deposit(double amount) {
        if (amount <= 0) {
            throw new IllegalArgumentException("Amount must be positive");
        }
        balance += amount;
    }

    public double getBalance() {
        return balance;
    }
}`,
    tip: "Encapsulation is not merely adding getters and setters. Expose operations that preserve valid business state.",
  },

  {
    id: 603,
    type: "content",
    chapter: "Chapter 6 · Four Pillars of OOP",
    title: "Access Modifiers",
    paragraphs: [
      "Access modifiers control where classes and members can be used.",
    ],
    points: [
      "private: only inside the declaring class",
      "package-private: inside the same package",
      "protected: same package and subclasses",
      "public: accessible from any permitted location",
    ],
    code: `public class Employee {
    private double salary;
    protected String department;
    String location;
    public String name;
}`,
    interviewQuestions: [
      {
        question: "What is the default access modifier?",
        answer: "When no modifier is written, the member has package-private access and is available within the same package.",
      },
    ],
  },

  {
    id: 604,
    type: "content",
    chapter: "Chapter 6 · Four Pillars of OOP",
    title: "Inheritance",
    paragraphs: [
      "Inheritance creates an is-a relationship. A subclass receives accessible members from its superclass and can add specialised behaviour.",
    ],
    code: `class Employee {
    String name;

    void work() {
        System.out.println("Employee working");
    }
}

class Developer extends Employee {
    void writeCode() {
        System.out.println("Writing Java code");
    }
}`,
    warning: "Use inheritance only for a genuine substitutable is-a relationship. Prefer composition when classes merely collaborate.",
  },

  {
    id: 605,
    type: "content",
    chapter: "Chapter 6 · Four Pillars of OOP",
    title: "The super Keyword",
    paragraphs: [
      "super refers to the superclass portion of the current object. It can call a superclass constructor or implementation.",
    ],
    code: `class Employee {
    final String name;

    Employee(String name) {
        this.name = name;
    }
}

class Developer extends Employee {
    String language;

    Developer(String name, String language) {
        super(name);
        this.language = language;
    }
}`,
    note: "A super(...) constructor call must be the first statement in a constructor.",
  },

  {
    id: 606,
    type: "content",
    chapter: "Chapter 6 · Four Pillars of OOP",
    title: "Method Overriding",
    paragraphs: [
      "A subclass overrides an inherited instance method to provide specialised behaviour.",
    ],
    code: `class Employee {
    void work() {
        System.out.println("General work");
    }
}

class Developer extends Employee {
    @Override
    void work() {
        System.out.println("Developing software");
    }
}`,
    tip: "Always use @Override so the compiler can detect signature mistakes.",
  },

  {
    id: 607,
    type: "content",
    chapter: "Chapter 6 · Four Pillars of OOP",
    title: "Runtime Polymorphism",
    paragraphs: [
      "A superclass reference can point to a subclass object. The overridden method selected at runtime depends on the actual object.",
    ],
    code: `Employee employee = new Developer();
employee.work();`,
    output: "Developing software",
    interviewQuestions: [
      {
        question: "What is runtime polymorphism?",
        answer: "It is dynamic method dispatch: an overridden instance method is selected at runtime according to the actual object type.",
      },
    ],
  },

  {
    id: 608,
    type: "content",
    chapter: "Chapter 6 · Four Pillars of OOP",
    title: "Upcasting and Downcasting",
    paragraphs: [
      "Upcasting a subclass object to a superclass type is automatic. Downcasting requires an explicit cast and must match the actual object type.",
    ],
    code: `Employee employee = new Developer();

if (employee instanceof Developer developer) {
    developer.writeCode();
}`,
    warning: "An invalid explicit downcast throws ClassCastException. Check the type or redesign to avoid unnecessary downcasting.",
  },

  {
    id: 609,
    type: "content",
    chapter: "Chapter 6 · Four Pillars of OOP",
    title: "Abstraction with Abstract Classes",
    paragraphs: [
      "An abstract class can define shared state and implemented methods while leaving selected behaviour abstract.",
    ],
    code: `abstract class Payment {
    private final double amount;

    Payment(double amount) {
        this.amount = amount;
    }

    double getAmount() {
        return amount;
    }

    abstract void process();
}

class CardPayment extends Payment {
    CardPayment(double amount) {
        super(amount);
    }

    @Override
    void process() {
        System.out.println("Card payment: " + getAmount());
    }
}`,
  },

  {
    id: 610,
    type: "content",
    chapter: "Chapter 6 · Four Pillars of OOP",
    title: "Abstraction with Interfaces",
    paragraphs: [
      "An interface defines a contract that unrelated classes can implement. A class can implement multiple interfaces.",
    ],
    code: `interface Notifier {
    void send(String message);
}

class EmailNotifier implements Notifier {
    @Override
    public void send(String message) {
        System.out.println("Email: " + message);
    }
}`,
    points: [
      "Interface methods are public by contract",
      "Interfaces can contain default and static methods",
      "A class can implement multiple interfaces",
    ],
  },

  {
    id: 611,
    type: "content",
    chapter: "Chapter 6 · Four Pillars of OOP",
    title: "Abstract Class vs Interface",
    paragraphs: [
      "Both represent abstraction, but they serve different design needs.",
    ],
    points: [
      "Use an abstract class for closely related types sharing state or implementation",
      "Use an interface to define a capability or contract",
      "A class can extend only one class",
      "A class can implement multiple interfaces",
      "Interfaces support default methods but not ordinary instance fields",
    ],
    interviewQuestions: [
      {
        question: "Can an abstract class have a constructor?",
        answer: "Yes. It cannot be instantiated directly, but its constructor runs while constructing a concrete subclass.",
      },
    ],
  },

  {
    id: 612,
    type: "content",
    chapter: "Chapter 6 · Four Pillars of OOP",
    title: "The final Keyword in OOP",
    paragraphs: [
      "final can prevent reassignment, overriding or inheritance depending on where it is used.",
    ],
    code: `final class Utility {
}

class Employee {
    final void validateId() {
        System.out.println("Validated");
    }
}

final int maxRetries = 3;`,
    points: [
      "A final variable cannot be reassigned",
      "A final method cannot be overridden",
      "A final class cannot be extended",
    ],
  },

  {
    id: 613,
    type: "content",
    chapter: "Chapter 6 · Four Pillars of OOP",
    title: "Polymorphic Payment Example",
    paragraphs: [
      "Programming to an abstraction makes the calling code independent of concrete payment types.",
    ],
    code: `interface PaymentProcessor {
    void pay(double amount);
}

class UpiProcessor implements PaymentProcessor {
    public void pay(double amount) {
        System.out.println("UPI payment: " + amount);
    }
}

class CardProcessor implements PaymentProcessor {
    public void pay(double amount) {
        System.out.println("Card payment: " + amount);
    }
}

static void checkout(PaymentProcessor processor) {
    processor.pay(1500);
}`,
  },

  {
    id: 614,
    type: "content",
    chapter: "Chapter 6 · Four Pillars of OOP",
    title: "Chapter Summary",
    points: [
      "Encapsulation protects state and invariants",
      "Inheritance models an is-a relationship",
      "Overriding enables specialised behaviour",
      "Runtime polymorphism dispatches to the actual object",
      "Abstract classes share state and partial implementation",
      "Interfaces define flexible contracts",
      "Composition is often safer than deep inheritance",
    ],
    practice: [
      "Encapsulate a BankAccount and reject invalid withdrawals.",
      "Create Employee, Developer and Tester classes with overridden work methods.",
      "Design a Shape interface with area implementations.",
      "Replace an inheritance relationship with composition and compare the design.",
    ],
  },

];