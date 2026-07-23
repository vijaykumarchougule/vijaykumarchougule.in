import type { JavaBookPageData } from "../../../types/javaBook";

export const chapter5: JavaBookPageData[] = [
  {
    id: 501,
    type: "chapter",
    chapter: "Chapter 5",
    title: "Object-Oriented Programming Basics",
    subtitle: "Model real-world data and behaviour with classes",
    paragraphs: [
      "This chapter introduces classes, objects, fields, methods, constructors, this, static members and object relationships.",
    ],
  },

  {
    id: 502,
    type: "content",
    chapter: "Chapter 5 · OOP Basics",
    title: "Classes and Objects",
    paragraphs: [
      "A class is a blueprint. An object is a runtime instance created from that blueprint.",
    ],
    code: `class Employee {
    String name;
    int experience;
}

Employee first = new Employee();
first.name = "Vijay";
first.experience = 10;

System.out.println(first.name);`,
    output: "Vijay",
    interviewQuestions: [
      {
        question: "What is the difference between a class and an object?",
        answer: "A class defines structure and behaviour. An object is a concrete instance of that class in memory.",
      },
    ],
  },

  {
    id: 503,
    type: "content",
    chapter: "Chapter 5 · OOP Basics",
    title: "Fields and Object State",
    paragraphs: [
      "Fields store the state of an object. Each object gets its own copy of instance fields.",
    ],
    code: `class BankAccount {
    String accountNumber;
    double balance;
}

BankAccount first = new BankAccount();
first.balance = 1000;

BankAccount second = new BankAccount();
second.balance = 5000;`,
    note: "Instance fields receive default values, but explicit initialisation makes intent clearer.",
  },

  {
    id: 504,
    type: "content",
    chapter: "Chapter 5 · OOP Basics",
    title: "Methods and Behaviour",
    paragraphs: [
      "Methods define actions that an object or class can perform. A method can accept parameters and return a result.",
    ],
    code: `class Calculator {

    int add(int first, int second) {
        return first + second;
    }
}

Calculator calculator = new Calculator();
int result = calculator.add(10, 20);
System.out.println(result);`,
    output: "30",
  },

  {
    id: 505,
    type: "content",
    chapter: "Chapter 5 · OOP Basics",
    title: "Constructors",
    paragraphs: [
      "A constructor initialises a new object. It has the same name as the class and no return type.",
    ],
    code: `class Employee {
    String name;
    int experience;

    Employee(String name, int experience) {
        this.name = name;
        this.experience = experience;
    }
}

Employee employee = new Employee("Vijay", 10);`,
    warning: "Writing void before a constructor name creates a normal method, not a constructor.",
  },

  {
    id: 506,
    type: "content",
    chapter: "Chapter 5 · OOP Basics",
    title: "Default and Overloaded Constructors",
    paragraphs: [
      "When no constructor is declared, the compiler provides a no-argument constructor. Once any constructor is written, that automatic constructor is no longer added.",
    ],
    code: `class Product {
    String name;
    double price;

    Product() {
        this("Unknown", 0.0);
    }

    Product(String name, double price) {
        this.name = name;
        this.price = price;
    }
}`,
    interviewQuestions: [
      {
        question: "Does Java always provide a default constructor?",
        answer: "Only when the class declares no constructor. If any constructor is declared, create a no-argument constructor explicitly when it is needed.",
      },
    ],
  },

  {
    id: 507,
    type: "content",
    chapter: "Chapter 5 · OOP Basics",
    title: "The this Keyword",
    paragraphs: [
      "this refers to the current object. It can resolve naming conflicts, call another constructor or pass the current object.",
    ],
    code: `class Customer {
    String name;

    Customer(String name) {
        this.name = name;
    }

    void printName() {
        System.out.println(this.name);
    }
}`,
    note: "A this(...) constructor call must be the first statement in the constructor.",
  },

  {
    id: 508,
    type: "content",
    chapter: "Chapter 5 · OOP Basics",
    title: "Static Members",
    paragraphs: [
      "Static members belong to the class rather than one object. They are useful for shared data and stateless utility operations.",
    ],
    code: `class Employee {
    static String company = "Practical Tech";
    static int employeeCount;

    Employee() {
        employeeCount++;
    }
}

new Employee();
new Employee();
System.out.println(Employee.employeeCount);`,
    output: "2",
    warning: "A static method cannot directly access instance fields because it has no current object.",
  },

  {
    id: 509,
    type: "content",
    chapter: "Chapter 5 · OOP Basics",
    title: "Method Overloading",
    paragraphs: [
      "Overloading defines multiple methods with the same name but different parameter lists. The compiler selects the matching method.",
    ],
    code: `class Printer {

    void print(String value) {
        System.out.println(value);
    }

    void print(int value) {
        System.out.println(value);
    }

    void print(String label, int value) {
        System.out.println(label + value);
    }
}`,
    interviewQuestions: [
      {
        question: "Can methods be overloaded only by changing the return type?",
        answer: "No. The parameter list must differ. Return type alone is not enough for overload resolution.",
      },
    ],
  },

  {
    id: 510,
    type: "content",
    chapter: "Chapter 5 · OOP Basics",
    title: "Passing Values to Methods",
    paragraphs: [
      "Java always passes arguments by value. For objects, the copied value is the reference, so a method can mutate the same object but cannot replace the caller variable itself.",
    ],
    code: `class Box {
    int value;
}

static void change(Box box) {
    box.value = 99;
    box = new Box();
    box.value = 500;
}

Box original = new Box();
original.value = 10;
change(original);
System.out.println(original.value);`,
    output: "99",
    interviewQuestions: [
      {
        question: "Is Java pass-by-reference?",
        answer: "No. Java is always pass-by-value. For object arguments, the value copied into the method is an object reference.",
      },
    ],
  },

  {
    id: 511,
    type: "content",
    chapter: "Chapter 5 · OOP Basics",
    title: "Object References and Aliasing",
    paragraphs: [
      "Two variables can refer to the same object. A change through one reference is visible through the other.",
    ],
    code: `Employee first = new Employee("Vijay", 10);
Employee second = first;

second.name = "Vijaykumar";
System.out.println(first.name);`,
    output: "Vijaykumar",
    tip: "Be careful with shared mutable objects because changes can appear in multiple parts of an application.",
  },

  {
    id: 512,
    type: "content",
    chapter: "Chapter 5 · OOP Basics",
    title: "Composition: Has-a Relationship",
    paragraphs: [
      "Composition builds a class using other objects. It often creates flexible designs without deep inheritance.",
    ],
    code: `class Address {
    String city;

    Address(String city) {
        this.city = city;
    }
}

class Employee {
    String name;
    Address address;

    Employee(String name, Address address) {
        this.name = name;
        this.address = address;
    }
}`,
    points: [
      "Employee has an Address",
      "Composition separates responsibilities",
      "Objects can be reused and replaced independently",
    ],
  },

  {
    id: 513,
    type: "content",
    chapter: "Chapter 5 · OOP Basics",
    title: "A Small Employee Model",
    paragraphs: [
      "The following class combines fields, validation, constructors and behaviour.",
    ],
    code: `class Employee {
    private final int id;
    private String name;
    private double salary;

    Employee(int id, String name, double salary) {
        if (salary < 0) {
            throw new IllegalArgumentException("Salary cannot be negative");
        }
        this.id = id;
        this.name = name;
        this.salary = salary;
    }

    void applyRaise(double percentage) {
        salary += salary * percentage / 100;
    }

    void printDetails() {
        System.out.printf("%d %s %.2f%n", id, name, salary);
    }
}`,
  },

  {
    id: 514,
    type: "content",
    chapter: "Chapter 5 · OOP Basics",
    title: "Chapter Summary",
    points: [
      "Classes define state and behaviour",
      "Objects are instances of classes",
      "Constructors initialise objects",
      "this refers to the current object",
      "Static members belong to the class",
      "Overloading uses different parameter lists",
      "Java passes every argument by value",
      "Composition models has-a relationships",
    ],
    practice: [
      "Create a Book class with title, author and price.",
      "Add overloaded constructors to the Book class.",
      "Create a BankAccount with deposit and withdraw methods.",
      "Model an Order that has a Customer and a list of items.",
    ],
  },

];