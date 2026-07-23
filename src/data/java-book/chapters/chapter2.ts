import type { JavaBookPageData } from "../../../types/javaBook";

export const chapter2: JavaBookPageData[] = [
  {
    id: 201,
    type: "chapter",
    chapter: "Chapter 2",
    title: "Java Program Basics",
    subtitle: "Learn the building blocks of a Java program",
    paragraphs: [
      "This chapter explains classes, methods, packages, imports, comments, identifiers and the basic syntax used in everyday Java programs.",
    ],
  },

  {
    id: 202,
    type: "content",
    chapter: "Chapter 2 · Java Program Basics",
    title: "Structure of a Java Program",
    paragraphs: [
      "A Java source file can contain package declarations, import statements, classes, fields, constructors and methods. A simple application needs a class and a main method.",
    ],
    code: `package com.practicaljava.basics;

public class Main {

    public static void main(String[] args) {
        System.out.println("Hello Java");
    }
}`,
    points: [
      "The package statement appears first when it is present",
      "Import statements appear after the package statement",
      "The public class name normally matches the filename",
      "Program statements are written inside methods",
    ],
    tip: "Read a Java file from the outside inward: package, imports, class, members and methods.",
  },

  {
    id: 203,
    type: "content",
    chapter: "Chapter 2 · Java Program Basics",
    title: "Classes and Source Files",
    paragraphs: [
      "A class groups data and behaviour under one name. Java allows multiple classes in one source file, but only one top-level class can be public.",
    ],
    code: `public class EmployeeApp {

    public static void main(String[] args) {
        Employee employee = new Employee();
        employee.name = "Vijay";
        System.out.println(employee.name);
    }
}

class Employee {
    String name;
}`,
    output: "Vijay",
    warning: "Store a public class named EmployeeApp in a file named EmployeeApp.java.",
    interviewQuestions: [
      {
        question: "Can one Java file contain multiple classes?",
        answer: "Yes. A source file can contain multiple top-level classes, but at most one can be public, and the filename must match that public class.",
      },
    ],
  },

  {
    id: 204,
    type: "content",
    chapter: "Chapter 2 · Java Program Basics",
    title: "The main Method",
    paragraphs: [
      "The JVM uses the standard main method as the entry point for a traditional standalone application.",
    ],
    code: `public static void main(String[] args) {
    System.out.println("Application started");
}`,
    points: [
      "public makes the method accessible to the launcher",
      "static allows the method to run without an object",
      "void means no value is returned",
      "String[] args stores command-line arguments",
    ],
    interviewQuestions: [
      {
        question: "Can String[] args be written as String args[]?",
        answer: "Yes. Both forms compile, although String[] args is the commonly preferred style.",
      },
      {
        question: "Can the main method return an int?",
        answer: "Not as the JVM entry point. The standard entry method must return void.",
      },
    ],
  },

  {
    id: 205,
    type: "content",
    chapter: "Chapter 2 · Java Program Basics",
    title: "Statements, Blocks and Semicolons",
    paragraphs: [
      "A statement performs an action and usually ends with a semicolon. A block groups statements inside curly braces.",
    ],
    code: `int quantity = 5;
int price = 100;

if (quantity > 0) {
    int total = quantity * price;
    System.out.println(total);
}`,
    output: "500",
    note: "Do not place a semicolon immediately after an if, for or while condition unless an empty statement is intentional.",
  },

  {
    id: 206,
    type: "content",
    chapter: "Chapter 2 · Java Program Basics",
    title: "Printing Output",
    paragraphs: [
      "System.out.print writes without adding a new line. System.out.println adds a line break. System.out.printf formats values.",
    ],
    code: `String product = "Laptop";
double price = 54999.50;

System.out.print(product + " ");
System.out.println("is available");
System.out.printf("Price: %.2f%n", price);`,
    output: `Laptop is available
Price: 54999.50`,
    tip: "Use %n instead of \\n in printf when you want a platform-independent line separator.",
  },

  {
    id: 207,
    type: "content",
    chapter: "Chapter 2 · Java Program Basics",
    title: "Comments",
    paragraphs: [
      "Comments explain intent, assumptions and non-obvious decisions. They are ignored by the compiler.",
    ],
    code: `// Single-line comment
int age = 30;

/*
 Multi-line comment
 describing a calculation
*/
int retirementAge = 60;

/**
 * Returns the employee name.
 */
String getName() {
    return "Vijay";
}`,
    warning: "Avoid comments that only repeat what clear code already says. Explain why a decision exists.",
  },

  {
    id: 208,
    type: "content",
    chapter: "Chapter 2 · Java Program Basics",
    title: "Identifiers and Naming Rules",
    paragraphs: [
      "Identifiers are names given to classes, methods, variables and packages. Java identifiers are case-sensitive.",
    ],
    points: [
      "An identifier can contain letters, digits, underscore and dollar sign",
      "An identifier cannot begin with a digit",
      "A Java keyword cannot be used as an identifier",
      "Class names normally use PascalCase",
      "Methods and variables normally use camelCase",
      "Constants normally use UPPER_SNAKE_CASE",
    ],
    code: `class OrderService {

    static final int MAX_RETRIES = 3;

    void processOrder() {
        int retryCount = 0;
    }
}`,
    interviewQuestions: [
      {
        question: "Are employee and Employee the same identifier?",
        answer: "No. Java is case-sensitive, so they are different identifiers.",
      },
    ],
  },

  {
    id: 209,
    type: "content",
    chapter: "Chapter 2 · Java Program Basics",
    title: "Keywords and Reserved Words",
    paragraphs: [
      "Keywords have predefined meanings in the Java language and cannot be used as identifiers.",
    ],
    points: [
      "Examples include class, public, static, if, else, return and new",
      "true, false and null are literals, not ordinary identifiers",
      "The underscore character by itself cannot be used as an identifier in modern Java",
    ],
    code: `int class = 10; // Does not compile

int classCount = 10; // Valid`,
    output: "The compiler reports an error for the first declaration.",
  },

  {
    id: 210,
    type: "content",
    chapter: "Chapter 2 · Java Program Basics",
    title: "Packages",
    paragraphs: [
      "A package organises related classes and helps prevent naming conflicts. Package names normally use lowercase reverse-domain notation.",
    ],
    code: `package com.practicaljava.orders;

public class OrderService {

    public void createOrder() {
        System.out.println("Order created");
    }
}`,
    points: [
      "The directory structure should normally match the package name",
      "Packages provide a namespace",
      "Package access can restrict visibility within the same package",
    ],
    note: "For package com.practicaljava.orders, the file normally sits under com/practicaljava/orders.",
  },

  {
    id: 211,
    type: "content",
    chapter: "Chapter 2 · Java Program Basics",
    title: "Imports",
    paragraphs: [
      "An import lets a source file use a type by its simple name instead of writing its fully qualified name each time.",
    ],
    code: `import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

public class ImportExample {

    public static void main(String[] args) {
        LocalDate today = LocalDate.now();
        List<String> names = new ArrayList<>();
        names.add("Vijay");
        System.out.println(today);
    }
}`,
    warning: "A wildcard import such as java.util.* imports types from that package, not from its subpackages.",
  },

  {
    id: 212,
    type: "content",
    chapter: "Chapter 2 · Java Program Basics",
    title: "Command-Line Arguments",
    paragraphs: [
      "Values written after the class name are passed to the main method as strings.",
    ],
    code: `public class GreetingApp {

    public static void main(String[] args) {
        if (args.length == 0) {
            System.out.println("Please provide a name");
            return;
        }

        System.out.println("Hello " + args[0]);
    }
}

// Run with: java GreetingApp Vijay`,
    output: "Hello Vijay",
    practice: [
      "Accept two numbers from command-line arguments and print their sum.",
      "Print all command-line arguments using a loop.",
    ],
  },

  {
    id: 213,
    type: "content",
    chapter: "Chapter 2 · Java Program Basics",
    title: "Reading Keyboard Input",
    paragraphs: [
      "The Scanner class is a simple choice for learning how to read keyboard input.",
    ],
    code: `import java.util.Scanner;

public class InputExample {

    public static void main(String[] args) {
        try (Scanner scanner = new Scanner(System.in)) {
            System.out.print("Enter your name: ");
            String name = scanner.nextLine();

            System.out.print("Enter your age: ");
            int age = scanner.nextInt();

            System.out.println(name + " is " + age);
        }
    }
}`,
    tip: "When mixing nextInt and nextLine, remember that nextInt does not consume the final line separator.",
  },

  {
    id: 214,
    type: "content",
    chapter: "Chapter 2 · Java Program Basics",
    title: "Chapter Summary",
    points: [
      "A Java application is organised into packages, classes and methods",
      "The public class name normally matches the source filename",
      "The main method is the entry point of a standalone application",
      "Identifiers follow naming rules and conventions",
      "Imports allow convenient access to types from other packages",
      "Comments should explain intent rather than repeat obvious code",
    ],
    practice: [
      "Create a package named com.practicaljava.demo and add a Main class.",
      "Use print, println and printf in one program.",
      "Read a name and salary using Scanner and display formatted output.",
      "Create two classes in one file and identify which one can be public.",
    ],
  },

];