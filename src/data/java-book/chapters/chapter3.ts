import type { JavaBookPageData } from "../../../types/javaBook";

export const chapter3: JavaBookPageData[] = [
  {
    id: 301,
    type: "chapter",
    chapter: "Chapter 3",
    title: "Variables and Data Types",
    subtitle: "Store, convert and manage values safely",
    paragraphs: [
      "This chapter explains variable declaration, primitive types, reference types, scope, constants, casting, wrapper classes and common numeric mistakes.",
    ],
  },

  {
    id: 302,
    type: "content",
    chapter: "Chapter 3 · Variables and Data Types",
    title: "Declaring and Initialising Variables",
    paragraphs: [
      "A variable has a data type, a name and a value. Declaration creates the variable; initialisation gives it its first value.",
    ],
    code: `int quantity;
quantity = 5;

int price = 100;
int total = quantity * price;

System.out.println(total);`,
    output: "500",
    tip: "Prefer meaningful names such as orderTotal instead of vague names such as x or data.",
  },

  {
    id: 303,
    type: "content",
    chapter: "Chapter 3 · Variables and Data Types",
    title: "Eight Primitive Types",
    paragraphs: [
      "Primitive types store simple values directly and are not objects.",
    ],
    points: [
      "byte: 8-bit signed integer",
      "short: 16-bit signed integer",
      "int: 32-bit signed integer",
      "long: 64-bit signed integer",
      "float: 32-bit floating-point value",
      "double: 64-bit floating-point value",
      "char: 16-bit Unicode code unit",
      "boolean: true or false",
    ],
    code: `byte level = 10;
short year = 2026;
int salary = 75000;
long population = 1_400_000_000L;
float rating = 4.5F;
double price = 999.99;
char grade = 'A';
boolean active = true;`,
  },

  {
    id: 304,
    type: "content",
    chapter: "Chapter 3 · Variables and Data Types",
    title: "Integer Literals and Readability",
    paragraphs: [
      "Integer literals are int by default unless they exceed the int range or use the L suffix. Underscores can improve readability.",
    ],
    code: `int oneLakh = 1_00_000;
long accountNumber = 9_876_543_210L;
int binary = 0b1010;
int octal = 012;
int hexadecimal = 0xFF;

System.out.println(binary);
System.out.println(hexadecimal);`,
    output: `10
255`,
    warning: "Use an uppercase L suffix for long values because lowercase l can look like the digit 1.",
  },

  {
    id: 305,
    type: "content",
    chapter: "Chapter 3 · Variables and Data Types",
    title: "Floating-Point Values",
    paragraphs: [
      "float and double represent approximate decimal values. double is the normal choice for general decimal calculations.",
    ],
    code: `double result = 0.1 + 0.2;
System.out.println(result);

float percentage = 87.5F;`,
    output: "0.30000000000000004",
    warning: "Do not use float or double for exact financial calculations. Use BigDecimal when decimal precision is required.",
  },

  {
    id: 306,
    type: "content",
    chapter: "Chapter 3 · Variables and Data Types",
    title: "char and Unicode",
    paragraphs: [
      "A char stores one UTF-16 code unit and uses single quotes. A String stores a sequence of characters and uses double quotes.",
    ],
    code: `char grade = 'A';
char rupee = '₹';
char newline = '\n';
String language = "Java";

System.out.println(grade);
System.out.println(rupee);`,
    interviewQuestions: [
      {
        question: "What is the difference between char and String?",
        answer: "char is a primitive that stores one UTF-16 code unit. String is an object representing a sequence of characters.",
      },
    ],
  },

  {
    id: 307,
    type: "content",
    chapter: "Chapter 3 · Variables and Data Types",
    title: "Reference Types and null",
    paragraphs: [
      "Reference variables point to objects or arrays. A reference can contain null, meaning it currently points to no object.",
    ],
    code: `String name = "Vijay";
int[] marks = {80, 90, 95};
Employee employee = new Employee();
String middleName = null;`,
    warning: "Calling a method through a null reference causes NullPointerException.",
  },

  {
    id: 308,
    type: "content",
    chapter: "Chapter 3 · Variables and Data Types",
    title: "Local, Instance and Static Variables",
    paragraphs: [
      "The location of a variable determines its lifetime and ownership.",
    ],
    code: `class Employee {

    static String company = "Practical Tech";
    String name;

    void printDetails() {
        int serviceYears = 5;
        System.out.println(name + " " + serviceYears);
    }
}`,
    points: [
      "Local variables belong to a method or block and must be initialised before use",
      "Instance variables belong to each object and receive default values",
      "Static variables belong to the class and are shared by all objects",
    ],
  },

  {
    id: 309,
    type: "content",
    chapter: "Chapter 3 · Variables and Data Types",
    title: "Variable Scope",
    paragraphs: [
      "Scope defines where a variable can be accessed. Inner blocks can access outer variables, but outer blocks cannot access variables declared only inside an inner block.",
    ],
    code: `int total = 100;

if (total > 0) {
    int discount = 10;
    System.out.println(total - discount);
}

// System.out.println(discount); // Does not compile`,
    output: "90",
  },

  {
    id: 310,
    type: "content",
    chapter: "Chapter 3 · Variables and Data Types",
    title: "Constants with final",
    paragraphs: [
      "A final variable can be assigned only once. Constants are commonly declared static final.",
    ],
    code: `class TaxRules {

    static final double GST_RATE = 0.18;
}

double tax = 1000 * TaxRules.GST_RATE;
System.out.println(tax);`,
    output: "180.0",
    note: "final prevents reassignment of a reference, but it does not automatically make the referenced object immutable.",
  },

  {
    id: 311,
    type: "content",
    chapter: "Chapter 3 · Variables and Data Types",
    title: "Widening and Narrowing Conversion",
    paragraphs: [
      "Widening moves a value to a type with a broader range and usually happens automatically. Narrowing requires an explicit cast and can lose data.",
    ],
    code: `int count = 100;
double widened = count;

double price = 499.99;
int narrowed = (int) price;

System.out.println(widened);
System.out.println(narrowed);`,
    output: `100.0
499`,
    interviewQuestions: [
      {
        question: "Why does narrowing require an explicit cast?",
        answer: "Because the target type may not represent the original value completely, so Java requires the developer to acknowledge possible data loss.",
      },
    ],
  },

  {
    id: 312,
    type: "content",
    chapter: "Chapter 3 · Variables and Data Types",
    title: "Numeric Promotion and Overflow",
    paragraphs: [
      "Java promotes smaller integer operands to int during arithmetic. Integer overflow wraps around instead of throwing an exception.",
    ],
    code: `byte first = 10;
byte second = 20;
int sum = first + second;

int maximum = Integer.MAX_VALUE;
System.out.println(maximum + 1);`,
    output: "-2147483648",
    warning: "Use Math.addExact, Math.multiplyExact or a larger type when overflow must be detected.",
  },

  {
    id: 313,
    type: "content",
    chapter: "Chapter 3 · Variables and Data Types",
    title: "Wrapper Classes and Autoboxing",
    paragraphs: [
      "Wrapper classes represent primitive values as objects. Autoboxing converts a primitive to a wrapper; unboxing converts a wrapper to a primitive.",
    ],
    code: `Integer boxed = 100;
int unboxed = boxed;

String value = "250";
int parsed = Integer.parseInt(value);

System.out.println(parsed + 50);`,
    output: "300",
    warning: "Unboxing a null wrapper reference causes NullPointerException.",
  },

  {
    id: 314,
    type: "content",
    chapter: "Chapter 3 · Variables and Data Types",
    title: "var for Local Type Inference",
    paragraphs: [
      "The var keyword lets the compiler infer the type of a local variable from its initializer. The variable remains statically typed.",
    ],
    code: `var name = "Vijay";
var experience = 10;
var skills = java.util.List.of("Java", "Spring");

// name = 100; // Does not compile`,
    points: [
      "var can be used only for local variables with an initializer",
      "var cannot be used for fields, method parameters or return types",
      "Choose var only when the inferred type remains clear",
    ],
  },

  {
    id: 315,
    type: "content",
    chapter: "Chapter 3 · Variables and Data Types",
    title: "Chapter Summary",
    points: [
      "Every variable has a compile-time type",
      "Java has eight primitive types",
      "Reference variables can contain null",
      "Scope controls variable visibility",
      "final prevents reassignment",
      "Narrowing conversion may lose data",
      "Wrapper classes provide object forms of primitives",
    ],
    practice: [
      "Declare one variable of each primitive type.",
      "Convert a double salary to int and observe the lost fraction.",
      "Use Integer.parseInt to convert command-line input.",
      "Demonstrate integer overflow and then prevent it with Math.addExact.",
    ],
  },

];