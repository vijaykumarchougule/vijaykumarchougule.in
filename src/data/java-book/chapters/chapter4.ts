import type { JavaBookPageData } from "../../../types/javaBook";

export const chapter4: JavaBookPageData[] = [
  {
    id: 401,
    type: "chapter",
    chapter: "Chapter 4",
    title: "Operators and Control Flow",
    subtitle: "Calculate values, make decisions and repeat work",
    paragraphs: [
      "This chapter explains Java operators, conditional statements, switch expressions, loops and branch-control statements.",
    ],
  },

  {
    id: 402,
    type: "content",
    chapter: "Chapter 4 · Operators and Control Flow",
    title: "Arithmetic Operators",
    paragraphs: [
      "Arithmetic operators perform calculations. Integer division removes the fractional part.",
    ],
    code: `int first = 20;
int second = 6;

System.out.println(first + second);
System.out.println(first - second);
System.out.println(first * second);
System.out.println(first / second);
System.out.println(first % second);`,
    output: `26
14
120
3
2`,
    warning: "Division by zero with integer values throws ArithmeticException.",
  },

  {
    id: 403,
    type: "content",
    chapter: "Chapter 4 · Operators and Control Flow",
    title: "Assignment and Compound Assignment",
    paragraphs: [
      "The assignment operator stores a value. Compound operators combine an operation with assignment.",
    ],
    code: `int total = 100;

total += 50;
total -= 20;
total *= 2;
total /= 5;

System.out.println(total);`,
    output: "52",
    note: "Compound assignment includes an implicit cast, which can behave differently from writing the full expression.",
  },

  {
    id: 404,
    type: "content",
    chapter: "Chapter 4 · Operators and Control Flow",
    title: "Increment and Decrement",
    paragraphs: [
      "Prefix changes the value before it is used. Postfix uses the current value first and changes it afterward.",
    ],
    code: `int number = 5;

System.out.println(++number);
System.out.println(number++);
System.out.println(number);`,
    output: `6
6
7`,
    tip: "Avoid complicated expressions containing multiple increments. Separate the operations for readability.",
  },

  {
    id: 405,
    type: "content",
    chapter: "Chapter 4 · Operators and Control Flow",
    title: "Relational and Equality Operators",
    paragraphs: [
      "Relational operators compare numeric or ordered values. Equality operators test whether values are equal or different.",
    ],
    code: `int age = 25;

System.out.println(age >= 18);
System.out.println(age == 25);
System.out.println(age != 30);`,
    output: `true
true
true`,
    warning: "For objects such as String, == compares references. Use equals when logical content equality is required.",
  },

  {
    id: 406,
    type: "content",
    chapter: "Chapter 4 · Operators and Control Flow",
    title: "Logical Operators and Short-Circuiting",
    paragraphs: [
      "Logical operators combine boolean expressions. The && and || operators stop evaluating as soon as the final result is known.",
    ],
    code: `String name = null;

if (name != null && !name.isBlank()) {
    System.out.println(name);
} else {
    System.out.println("Name is missing");
}`,
    output: "Name is missing",
    interviewQuestions: [
      {
        question: "What is short-circuit evaluation?",
        answer: "With &&, Java skips the right side when the left side is false. With ||, it skips the right side when the left side is true.",
      },
    ],
  },

  {
    id: 407,
    type: "content",
    chapter: "Chapter 4 · Operators and Control Flow",
    title: "The Ternary Operator",
    paragraphs: [
      "The conditional operator chooses one of two expressions based on a boolean condition.",
    ],
    code: `int marks = 72;
String result = marks >= 40 ? "Pass" : "Fail";
System.out.println(result);`,
    output: "Pass",
    tip: "Use the ternary operator for simple value selection, not for deeply nested business logic.",
  },

  {
    id: 408,
    type: "content",
    chapter: "Chapter 4 · Operators and Control Flow",
    title: "if, else if and else",
    paragraphs: [
      "An if chain executes the first matching branch. Conditions should be ordered carefully.",
    ],
    code: `int marks = 78;

if (marks >= 90) {
    System.out.println("Excellent");
} else if (marks >= 60) {
    System.out.println("Passed");
} else {
    System.out.println("Needs improvement");
}`,
    output: "Passed",
  },

  {
    id: 409,
    type: "content",
    chapter: "Chapter 4 · Operators and Control Flow",
    title: "Nested Conditions and Guard Clauses",
    paragraphs: [
      "Guard clauses return early for invalid or exceptional situations and reduce unnecessary nesting.",
    ],
    code: `static void processOrder(int quantity) {
    if (quantity <= 0) {
        System.out.println("Invalid quantity");
        return;
    }

    System.out.println("Order accepted");
}`,
    tip: "Prefer clear guard clauses when they make the normal execution path easier to read.",
  },

  {
    id: 410,
    type: "content",
    chapter: "Chapter 4 · Operators and Control Flow",
    title: "Traditional switch Statement",
    paragraphs: [
      "A switch compares one selector value against multiple cases. break prevents execution from falling into the next case.",
    ],
    code: `int day = 2;

switch (day) {
    case 1:
        System.out.println("Monday");
        break;
    case 2:
        System.out.println("Tuesday");
        break;
    default:
        System.out.println("Invalid day");
}`,
    output: "Tuesday",
    warning: "Missing break can cause fall-through. Sometimes fall-through is intentional, but it should be obvious and documented.",
  },

  {
    id: 411,
    type: "content",
    chapter: "Chapter 4 · Operators and Control Flow",
    title: "Modern switch Expression",
    paragraphs: [
      "Modern switch syntax can directly produce a value and avoids accidental fall-through.",
    ],
    code: `int day = 6;

String type = switch (day) {
    case 1, 2, 3, 4, 5 -> "Weekday";
    case 6, 7 -> "Weekend";
    default -> "Invalid";
};

System.out.println(type);`,
    output: "Weekend",
    note: "Switch expressions became a standard Java feature after their preview period and are available in modern JDKs.",
  },

  {
    id: 412,
    type: "content",
    chapter: "Chapter 4 · Operators and Control Flow",
    title: "for Loop",
    paragraphs: [
      "A for loop is useful when initialisation, condition and update naturally belong together.",
    ],
    code: `int total = 0;

for (int number = 1; number <= 5; number++) {
    total += number;
}

System.out.println(total);`,
    output: "15",
  },

  {
    id: 413,
    type: "content",
    chapter: "Chapter 4 · Operators and Control Flow",
    title: "while and do-while Loops",
    paragraphs: [
      "A while loop checks its condition before every iteration. A do-while loop executes its body at least once.",
    ],
    code: `int count = 1;

while (count <= 3) {
    System.out.println(count);
    count++;
}

int option = 0;
do {
    option++;
} while (option < 1);`,
    output: `1
2
3`,
  },

  {
    id: 414,
    type: "content",
    chapter: "Chapter 4 · Operators and Control Flow",
    title: "Enhanced for Loop",
    paragraphs: [
      "The enhanced for loop reads each element from an array or Iterable without managing an index.",
    ],
    code: `String[] skills = {"Java", "Spring", "SQL"};

for (String skill : skills) {
    System.out.println(skill);
}`,
    output: `Java
Spring
SQL`,
    warning: "Use a traditional indexed loop when you need the position or need to replace array elements.",
  },

  {
    id: 415,
    type: "content",
    chapter: "Chapter 4 · Operators and Control Flow",
    title: "break, continue and Labels",
    paragraphs: [
      "break exits a loop. continue skips the remaining statements in the current iteration. A label can target an outer loop.",
    ],
    code: `outer:
for (int row = 1; row <= 3; row++) {
    for (int column = 1; column <= 3; column++) {
        if (row == 2 && column == 2) {
            break outer;
        }
        System.out.println(row + "," + column);
    }
}`,
    tip: "Labels are valid but uncommon. Prefer extracting logic into methods when control flow becomes difficult to follow.",
  },

  {
    id: 416,
    type: "content",
    chapter: "Chapter 4 · Operators and Control Flow",
    title: "Chapter Summary",
    points: [
      "Arithmetic operators calculate values",
      "Relational and logical operators build conditions",
      "Short-circuit operators can prevent unnecessary or unsafe evaluation",
      "if and switch select execution paths",
      "for, while and do-while repeat work",
      "break and continue alter loop execution",
    ],
    practice: [
      "Build a grade calculator using if-else.",
      "Print a multiplication table using a for loop.",
      "Use a switch expression to map month numbers to quarters.",
      "Find the first number divisible by both 3 and 5 in a range.",
    ],
  },

];