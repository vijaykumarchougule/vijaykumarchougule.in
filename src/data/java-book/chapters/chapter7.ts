import type { JavaBookPageData } from "../../../types/javaBook";

export const chapter7: JavaBookPageData[] = [
  {
    id: 701,
    type: "chapter",
    chapter: "Chapter 7",
    title: "Strings",
    subtitle: "Create, compare and process text correctly",
    paragraphs: [
      "This chapter explains String immutability, the string pool, equality, common methods, builders, formatting and text-processing practices.",
    ],
  },

  {
    id: 702,
    type: "content",
    chapter: "Chapter 7 · Strings",
    title: "Creating Strings",
    paragraphs: [
      "A String represents an immutable sequence of characters. String literals are the most common way to create them.",
    ],
    code: `String first = "Java";
String second = new String("Java");

System.out.println(first);
System.out.println(second);`,
    note: "Prefer literals unless a new distinct String object is specifically required.",
  },

  {
    id: 703,
    type: "content",
    chapter: "Chapter 7 · Strings",
    title: "String Immutability",
    paragraphs: [
      "After a String object is created, its content cannot change. Operations return new String objects.",
    ],
    code: `String language = "Java";
language.concat(" 17");
System.out.println(language);

language = language.concat(" 17");
System.out.println(language);`,
    output: `Java
Java 17`,
    interviewQuestions: [
      {
        question: "Why is String immutable?",
        answer: "Immutability supports safe sharing, string pooling, stable hash codes, security and thread-safe use of String values.",
      },
    ],
  },

  {
    id: 704,
    type: "content",
    chapter: "Chapter 7 · Strings",
    title: "String Pool",
    paragraphs: [
      "The JVM keeps string literals in a shared pool so identical literals can reuse one object.",
    ],
    code: `String first = "Java";
String second = "Java";
String third = new String("Java");

System.out.println(first == second);
System.out.println(first == third);`,
    output: `true
false`,
    warning: "Do not rely on reference equality for String content.",
  },

  {
    id: 705,
    type: "content",
    chapter: "Chapter 7 · Strings",
    title: "equals and ==",
    paragraphs: [
      "== checks whether two references point to the same object. equals checks String content.",
    ],
    code: `String expected = "SUCCESS";
String actual = new String("SUCCESS");

System.out.println(expected == actual);
System.out.println(expected.equals(actual));
System.out.println(expected.equalsIgnoreCase("success"));`,
    output: `false
true
true`,
    tip: "Call a known non-null constant first, such as \"SUCCESS\".equals(status), to avoid NullPointerException.",
  },

  {
    id: 706,
    type: "content",
    chapter: "Chapter 7 · Strings",
    title: "Common String Methods",
    code: `String value = "  Practical Java  ";

System.out.println(value.length());
System.out.println(value.trim());
System.out.println(value.toUpperCase());
System.out.println(value.contains("Java"));
System.out.println(value.startsWith("  Practical"));
System.out.println(value.substring(2, 11));`,
    points: [
      "length returns the number of UTF-16 code units",
      "isEmpty checks length zero",
      "isBlank checks empty or whitespace-only text",
      "strip handles Unicode whitespace better than trim",
      "substring extracts part of a String",
    ],
  },

  {
    id: 707,
    type: "content",
    chapter: "Chapter 7 · Strings",
    title: "Searching and Replacing",
    code: `String message = "Java is simple. Java is powerful.";

System.out.println(message.indexOf("Java"));
System.out.println(message.lastIndexOf("Java"));
System.out.println(message.replace("Java", "Modern Java"));`,
    output: `0
16
Modern Java is simple. Modern Java is powerful.`,
  },

  {
    id: 708,
    type: "content",
    chapter: "Chapter 7 · Strings",
    title: "Splitting and Joining",
    paragraphs: [
      "split uses a regular expression. String.join combines values using a delimiter.",
    ],
    code: `String csv = "Java,Spring,SQL";
String[] skills = csv.split(",");

for (String skill : skills) {
    System.out.println(skill);
}

String joined = String.join(" | ", skills);
System.out.println(joined);`,
    warning: "Special regex characters must be escaped when used with split.",
  },

  {
    id: 709,
    type: "content",
    chapter: "Chapter 7 · Strings",
    title: "StringBuilder",
    paragraphs: [
      "StringBuilder stores mutable character data and is efficient for repeated changes in one thread.",
    ],
    code: `StringBuilder builder = new StringBuilder();

builder.append("Order");
builder.append("-");
builder.append(101);

System.out.println(builder);
builder.reverse();
System.out.println(builder);`,
    output: `Order-101
101-redrO`,
    tip: "Use StringBuilder inside loops instead of repeatedly concatenating growing strings.",
  },

  {
    id: 710,
    type: "content",
    chapter: "Chapter 7 · Strings",
    title: "StringBuffer vs StringBuilder",
    paragraphs: [
      "Both are mutable. StringBuffer synchronises its methods; StringBuilder does not.",
    ],
    points: [
      "StringBuilder is normally faster for single-threaded local work",
      "StringBuffer provides method-level synchronisation",
      "Neither should replace proper concurrency design for complex shared state",
    ],
    interviewQuestions: [
      {
        question: "When should StringBuffer be used?",
        answer: "Only when the same mutable character buffer truly needs its synchronised operations across threads. StringBuilder is preferred for ordinary local construction.",
      },
    ],
  },

  {
    id: 711,
    type: "content",
    chapter: "Chapter 7 · Strings",
    title: "Formatting Text",
    code: `String name = "Vijay";
int experience = 10;
double salary = 125000.5;

String result = String.format(
    "%s has %d years experience and salary %.2f",
    name, experience, salary
);

System.out.println(result);`,
    output: "Vijay has 10 years experience and salary 125000.50",
  },

  {
    id: 712,
    type: "content",
    chapter: "Chapter 7 · Strings",
    title: "Text Blocks",
    paragraphs: [
      "Text blocks make multi-line strings easier to read in modern Java.",
    ],
    code: `String json = """
    {
      "name": "Vijay",
      "skill": "Java"
    }
    """;

System.out.println(json);`,
    note: "The closing delimiter position affects incidental indentation removal.",
  },

  {
    id: 713,
    type: "content",
    chapter: "Chapter 7 · Strings",
    title: "Regular Expression Basics",
    paragraphs: [
      "Regular expressions describe text patterns. String.matches checks whether the entire String matches.",
    ],
    code: `String employeeId = "EMP-1024";
boolean valid = employeeId.matches("EMP-\\d{4}");
System.out.println(valid);`,
    output: "true",
    warning: "Java string literals require backslashes to be escaped, so regex \\d is written as \"\\\\d\".",
  },

  {
    id: 714,
    type: "content",
    chapter: "Chapter 7 · Strings",
    title: "Useful String Programs",
    code: `static boolean isPalindrome(String value) {
    String cleaned = value
        .replaceAll("[^A-Za-z0-9]", "")
        .toLowerCase();

    return cleaned.contentEquals(
        new StringBuilder(cleaned).reverse()
    );
}

System.out.println(isPalindrome("Madam"));`,
    output: "true",
    practice: [
      "Count vowels in a String.",
      "Find the first non-repeated character.",
      "Reverse each word without changing word order.",
      "Check whether two strings are anagrams.",
    ],
  },

  {
    id: 715,
    type: "content",
    chapter: "Chapter 7 · Strings",
    title: "Chapter Summary",
    points: [
      "String objects are immutable",
      "Literals can be shared through the string pool",
      "Use equals for content comparison",
      "StringBuilder is efficient for repeated mutation",
      "split uses regular expressions",
      "Text blocks improve multi-line literal readability",
      "Formatting methods make output clearer",
    ],
  },

];