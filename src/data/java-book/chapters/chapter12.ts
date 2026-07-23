import type { JavaBookPageData } from "../../../types/javaBook";

export const chapter12: JavaBookPageData[] = [
  {
    id: 1201,
    type: "chapter",
    chapter: "Chapter 12",
    title: "Java 8 Essentials",
    subtitle: "Write expressive code with lambdas, streams and modern APIs",
    paragraphs: [
      "This chapter covers functional interfaces, lambda expressions, method references, Stream operations, Optional, default methods and the Date-Time API introduced in Java 8.",
    ],
  },

  {
    id: 1202,
    type: "content",
    chapter: "Chapter 12 · Java 8 Essentials",
    title: "Functional Programming Ideas",
    paragraphs: [
      "Java 8 made it easier to pass behaviour as data. Lambdas work with functional interfaces and support declarative collection processing.",
    ],
    points: [
      "Functions can be passed to methods through functional interfaces",
      "Operations describe what result is needed",
      "Streams create processing pipelines",
      "Existing object-oriented code continues to work",
    ],
  },

  {
    id: 1203,
    type: "content",
    chapter: "Chapter 12 · Java 8 Essentials",
    title: "Lambda Expressions",
    paragraphs: [
      "A lambda is a compact implementation of a functional interface method.",
    ],
    code: `Runnable task = () -> System.out.println("Running");
task.run();

Comparator<String> byLength =
    (first, second) -> Integer.compare(first.length(), second.length());`,
    points: [
      "Parameters appear on the left of ->",
      "The body appears on the right",
      "Types can often be inferred",
      "A block body needs return when producing a value",
    ],
  },

  {
    id: 1204,
    type: "content",
    chapter: "Chapter 12 · Java 8 Essentials",
    title: "Functional Interfaces",
    paragraphs: [
      "A functional interface has exactly one abstract method. Object methods do not count toward that total.",
    ],
    code: `@FunctionalInterface
interface Calculator {
    int calculate(int first, int second);
}

Calculator addition = (first, second) -> first + second;
System.out.println(addition.calculate(10, 20));`,
    output: "30",
    interviewQuestions: [
      {
        question: "Can a functional interface have default and static methods?",
        answer: "Yes. It must have exactly one abstract method, but it can have any number of default and static methods.",
      },
    ],
  },

  {
    id: 1205,
    type: "content",
    chapter: "Chapter 12 · Java 8 Essentials",
    title: "Built-in Functional Interfaces",
    points: [
      "Predicate<T> accepts T and returns boolean",
      "Function<T,R> converts T to R",
      "Consumer<T> accepts T and returns nothing",
      "Supplier<T> supplies T",
      "UnaryOperator<T> accepts and returns the same type",
      "BinaryOperator<T> combines two same-type values",
    ],
    code: `Predicate<Integer> even = number -> number % 2 == 0;
Function<String, Integer> length = String::length;
Consumer<String> printer = System.out::println;
Supplier<LocalDate> today = LocalDate::now;`,
  },

  {
    id: 1206,
    type: "content",
    chapter: "Chapter 12 · Java 8 Essentials",
    title: "Method References",
    paragraphs: [
      "A method reference is concise when a lambda only calls an existing method.",
    ],
    code: `List<String> names = List.of("Vijay", "Priya", "Rahul");

names.forEach(System.out::println);

List<String> upper = names.stream()
    .map(String::toUpperCase)
    .toList();`,
    points: [
      "Static method: Type::staticMethod",
      "Bound instance method: object::instanceMethod",
      "Unbound instance method: Type::instanceMethod",
      "Constructor: Type::new",
    ],
  },

  {
    id: 1207,
    type: "content",
    chapter: "Chapter 12 · Java 8 Essentials",
    title: "Stream Pipeline",
    paragraphs: [
      "A stream pipeline has a source, zero or more intermediate operations and one terminal operation. Streams do not store data.",
    ],
    code: `List<Integer> numbers = List.of(1, 2, 3, 4, 5, 6);

List<Integer> squaresOfEvenNumbers = numbers.stream()
    .filter(number -> number % 2 == 0)
    .map(number -> number * number)
    .toList();

System.out.println(squaresOfEvenNumbers);`,
    output: "[4, 16, 36]",
    note: "toList returns an unmodifiable list in modern Java. Java 8 code commonly uses collect(Collectors.toList()).",
  },

  {
    id: 1208,
    type: "content",
    chapter: "Chapter 12 · Java 8 Essentials",
    title: "filter, map and flatMap",
    code: `record Department(String name, List<String> employees) {}

List<Department> departments = List.of(
    new Department("IT", List.of("Vijay", "Rahul")),
    new Department("HR", List.of("Priya"))
);

List<String> names = departments.stream()
    .flatMap(department -> department.employees().stream())
    .filter(name -> name.length() >= 5)
    .map(String::toUpperCase)
    .toList();`,
    points: [
      "filter keeps matching elements",
      "map transforms one element into one result",
      "flatMap transforms and flattens nested streams",
    ],
  },

  {
    id: 1209,
    type: "content",
    chapter: "Chapter 12 · Java 8 Essentials",
    title: "reduce",
    paragraphs: [
      "reduce combines stream elements into one result. Use a proper identity and associative accumulator for parallel safety.",
    ],
    code: `List<Integer> numbers = List.of(1, 2, 3, 4);

int total = numbers.stream()
    .reduce(0, Integer::sum);

int product = numbers.stream()
    .reduce(1, (first, second) -> first * second);

System.out.println(total);
System.out.println(product);`,
    output: `10
24`,
  },

  {
    id: 1210,
    type: "content",
    chapter: "Chapter 12 · Java 8 Essentials",
    title: "Collectors",
    paragraphs: [
      "Collectors accumulate stream elements into collections, groups, partitions and summary results.",
    ],
    code: `record Employee(String name, String department, double salary) {}

Map<String, List<Employee>> byDepartment = employees.stream()
    .collect(Collectors.groupingBy(Employee::department));

Map<Boolean, List<Employee>> salaryPartition = employees.stream()
    .collect(Collectors.partitioningBy(
        employee -> employee.salary() >= 100000
    ));

String names = employees.stream()
    .map(Employee::name)
    .collect(Collectors.joining(", "));`,
  },

  {
    id: 1211,
    type: "content",
    chapter: "Chapter 12 · Java 8 Essentials",
    title: "Sorting and Distinct Values",
    code: `List<String> skills = List.of(
    "Java", "SQL", "Java", "Spring"
);

List<String> result = skills.stream()
    .distinct()
    .sorted(Comparator.comparingInt(String::length)
        .thenComparing(Comparator.naturalOrder()))
    .toList();

System.out.println(result);`,
    output: "[SQL, Java, Spring]",
  },

  {
    id: 1212,
    type: "content",
    chapter: "Chapter 12 · Java 8 Essentials",
    title: "Optional",
    paragraphs: [
      "Optional represents a result that may be absent. It is most useful as a method return type.",
    ],
    code: `static Optional<String> findEmployeeName(int id) {
    return id == 101
        ? Optional.of("Vijay")
        : Optional.empty();
}

String name = findEmployeeName(101)
    .map(String::toUpperCase)
    .orElse("UNKNOWN");

System.out.println(name);`,
    output: "VIJAY",
    warning: "Do not call get without checking presence. Prefer orElse, orElseGet, orElseThrow, map and ifPresent.",
  },

  {
    id: 1213,
    type: "content",
    chapter: "Chapter 12 · Java 8 Essentials",
    title: "orElse vs orElseGet",
    paragraphs: [
      "orElse evaluates its fallback immediately. orElseGet invokes its supplier only when the Optional is empty.",
    ],
    code: `String value = optionalName.orElse(createDefaultName());

String lazyValue = optionalName.orElseGet(
    () -> createDefaultName()
);`,
    tip: "Use orElseGet when creating the fallback is expensive or has side effects.",
  },

  {
    id: 1214,
    type: "content",
    chapter: "Chapter 12 · Java 8 Essentials",
    title: "Default and Static Interface Methods",
    paragraphs: [
      "Default methods let interfaces add implemented behaviour without forcing every existing implementation to change.",
    ],
    code: `interface Auditable {
    default void audit(String action) {
        System.out.println("AUDIT: " + action);
    }

    static String version() {
        return "1.0";
    }
}

class OrderService implements Auditable {
    void createOrder() {
        audit("Order created");
    }
}`,
  },

  {
    id: 1215,
    type: "content",
    chapter: "Chapter 12 · Java 8 Essentials",
    title: "Date and Time API",
    paragraphs: [
      "java.time provides immutable, thread-safe date and time types.",
    ],
    code: `LocalDate today = LocalDate.now();
LocalDate joiningDate = LocalDate.of(2020, Month.JANUARY, 15);
Period service = Period.between(joiningDate, today);

LocalDateTime meeting = LocalDateTime.of(
    2026, 7, 23, 10, 30
);

DateTimeFormatter formatter =
    DateTimeFormatter.ofPattern("dd-MM-yyyy HH:mm");

System.out.println(meeting.format(formatter));`,
    output: "23-07-2026 10:30",
    points: [
      "LocalDate stores a date without time or zone",
      "LocalTime stores a time without date or zone",
      "LocalDateTime stores both without zone",
      "Instant represents a point on the UTC timeline",
      "ZonedDateTime includes a time zone",
    ],
  },

  {
    id: 1216,
    type: "content",
    chapter: "Chapter 12 · Java 8 Essentials",
    title: "Stream Best Practices",
    points: [
      "Keep lambdas small and side-effect free",
      "Do not reuse a stream after a terminal operation",
      "Use primitive streams for numeric workloads when useful",
      "Avoid parallelStream unless measurement proves a benefit",
      "Do not mutate the stream source during traversal",
      "Use collectors for accumulation instead of shared mutable state",
      "Prefer readable pipelines over clever one-liners",
    ],
  },

  {
    id: 1217,
    type: "content",
    chapter: "Chapter 12 · Java 8 Essentials",
    title: "Chapter Summary",
    points: [
      "Lambdas implement functional interfaces concisely",
      "Built-in functional interfaces cover common behaviour shapes",
      "Method references reuse existing methods",
      "Streams build lazy processing pipelines",
      "Collectors group and aggregate data",
      "Optional models possibly missing results",
      "java.time provides modern immutable date-time types",
    ],
    practice: [
      "Filter employees by salary and sort by name.",
      "Group orders by status using Collectors.groupingBy.",
      "Flatten a list of departments into employee names.",
      "Return Optional from a search method and handle absence safely.",
      "Calculate years of service using LocalDate and Period.",
    ],
  },

];