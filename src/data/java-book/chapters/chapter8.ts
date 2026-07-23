import type { JavaBookPageData } from "../../../types/javaBook";

export const chapter8: JavaBookPageData[] = [
  {
    id: 801,
    type: "chapter",
    chapter: "Chapter 8",
    title: "Collections Framework",
    subtitle: "Store and process groups of objects",
    paragraphs: [
      "This chapter introduces List, Set, Queue, Map, iteration, sorting and the criteria for choosing a collection.",
    ],
  },

  {
    id: 802,
    type: "content",
    chapter: "Chapter 8 · Collections Framework",
    title: "Collections Overview",
    paragraphs: [
      "The Collections Framework provides interfaces, implementations and algorithms for groups of objects.",
    ],
    points: [
      "List preserves position and allows duplicates",
      "Set prevents duplicate elements",
      "Queue supports ordered processing",
      "Map stores key-value pairs",
      "Collection is the root interface for List, Set and Queue, but not Map",
    ],
    code: `Collection<String> skills = new ArrayList<>();
skills.add("Java");
skills.add("Spring");`,
  },

  {
    id: 803,
    type: "content",
    chapter: "Chapter 8 · Collections Framework",
    title: "ArrayList",
    paragraphs: [
      "ArrayList uses a resizable array. It provides fast indexed access and efficient appends in common cases.",
    ],
    code: `List<String> names = new ArrayList<>();
names.add("Vijay");
names.add("Priya");
names.add(1, "Rahul");

System.out.println(names.get(0));
System.out.println(names);`,
    output: `Vijay
[Vijay, Rahul, Priya]`,
    warning: "Inserting or removing near the beginning can shift many elements.",
  },

  {
    id: 804,
    type: "content",
    chapter: "Chapter 8 · Collections Framework",
    title: "LinkedList",
    paragraphs: [
      "LinkedList is a doubly linked list implementing both List and Deque. It does not provide efficient random indexed access.",
    ],
    code: `Deque<String> tasks = new LinkedList<>();
tasks.addLast("Develop");
tasks.addLast("Test");
tasks.addFirst("Analyse");

System.out.println(tasks.removeFirst());`,
    output: "Analyse",
    tip: "Choose LinkedList for deque operations only when its characteristics suit the workload. ArrayList is usually the default List.",
  },

  {
    id: 805,
    type: "content",
    chapter: "Chapter 8 · Collections Framework",
    title: "HashSet and LinkedHashSet",
    paragraphs: [
      "HashSet stores unique elements without guaranteeing iteration order. LinkedHashSet preserves insertion order.",
    ],
    code: `Set<String> skills = new HashSet<>();
skills.add("Java");
skills.add("Spring");
skills.add("Java");

System.out.println(skills.size());

Set<String> ordered = new LinkedHashSet<>();
ordered.add("B");
ordered.add("A");
System.out.println(ordered);`,
    output: `2
[B, A]`,
    note: "Correct equals and hashCode implementations are essential for custom objects in hash-based collections.",
  },

  {
    id: 806,
    type: "content",
    chapter: "Chapter 8 · Collections Framework",
    title: "TreeSet",
    paragraphs: [
      "TreeSet stores unique elements in sorted order using natural ordering or a Comparator.",
    ],
    code: `Set<Integer> numbers = new TreeSet<>();
numbers.add(50);
numbers.add(10);
numbers.add(30);

System.out.println(numbers);`,
    output: "[10, 30, 50]",
    warning: "Elements must be mutually comparable under the selected ordering.",
  },

  {
    id: 807,
    type: "content",
    chapter: "Chapter 8 · Collections Framework",
    title: "Queue and Deque",
    paragraphs: [
      "Queue supports processing in an order. Deque supports insertion and removal at both ends.",
    ],
    code: `Queue<String> queue = new ArrayDeque<>();
queue.offer("Order-1");
queue.offer("Order-2");

System.out.println(queue.poll());
System.out.println(queue.peek());`,
    output: `Order-1
Order-2`,
    points: [
      "offer adds without throwing for capacity failure",
      "poll removes or returns null when empty",
      "peek reads or returns null when empty",
    ],
  },

  {
    id: 808,
    type: "content",
    chapter: "Chapter 8 · Collections Framework",
    title: "PriorityQueue",
    paragraphs: [
      "PriorityQueue removes elements according to priority rather than insertion order. By default, the smallest element has highest priority.",
    ],
    code: `Queue<Integer> priority = new PriorityQueue<>();
priority.offer(30);
priority.offer(10);
priority.offer(20);

while (!priority.isEmpty()) {
    System.out.println(priority.poll());
}`,
    output: `10
20
30`,
    warning: "Iteration order of PriorityQueue is not guaranteed to be sorted.",
  },

  {
    id: 809,
    type: "content",
    chapter: "Chapter 8 · Collections Framework",
    title: "HashMap",
    paragraphs: [
      "HashMap stores key-value pairs and provides fast average lookup by key. Keys are unique.",
    ],
    code: `Map<Integer, String> employees = new HashMap<>();
employees.put(101, "Vijay");
employees.put(102, "Priya");
employees.put(101, "Vijaykumar");

System.out.println(employees.get(101));
System.out.println(employees.getOrDefault(999, "Unknown"));`,
    output: `Vijaykumar
Unknown`,
  },

  {
    id: 810,
    type: "content",
    chapter: "Chapter 8 · Collections Framework",
    title: "LinkedHashMap and TreeMap",
    paragraphs: [
      "LinkedHashMap preserves insertion or access order. TreeMap sorts entries by key.",
    ],
    code: `Map<String, Integer> ordered = new LinkedHashMap<>();
ordered.put("Java", 10);
ordered.put("SQL", 8);

Map<String, Integer> sorted = new TreeMap<>();
sorted.putAll(ordered);

System.out.println(ordered);
System.out.println(sorted);`,
    output: `{Java=10, SQL=8}
{Java=10, SQL=8}`,
  },

  {
    id: 811,
    type: "content",
    chapter: "Chapter 8 · Collections Framework",
    title: "Iterating Collections",
    code: `List<String> names = List.of("Vijay", "Priya", "Rahul");

for (String name : names) {
    System.out.println(name);
}

names.forEach(System.out::println);

Iterator<String> iterator = names.iterator();
while (iterator.hasNext()) {
    System.out.println(iterator.next());
}`,
    tip: "Use Iterator.remove when removing through an iterator from a mutable collection.",
  },

  {
    id: 812,
    type: "content",
    chapter: "Chapter 8 · Collections Framework",
    title: "Comparable and Comparator",
    paragraphs: [
      "Comparable defines a natural order inside a class. Comparator defines an external or alternative order.",
    ],
    code: `record Employee(int id, String name, double salary) {}

List<Employee> employees = new ArrayList<>();
employees.add(new Employee(1, "Vijay", 90000));
employees.add(new Employee(2, "Priya", 80000));

employees.sort(
    Comparator.comparingDouble(Employee::salary)
        .reversed()
        .thenComparing(Employee::name)
);`,
    interviewQuestions: [
      {
        question: "What is the difference between Comparable and Comparator?",
        answer: "Comparable defines one natural ordering in the class. Comparator defines separate ordering strategies outside the class.",
      },
    ],
  },

  {
    id: 813,
    type: "content",
    chapter: "Chapter 8 · Collections Framework",
    title: "Immutable and Unmodifiable Collections",
    paragraphs: [
      "Factory methods such as List.of create unmodifiable collections. Attempts to add or remove elements fail.",
    ],
    code: `List<String> skills = List.of("Java", "Spring", "SQL");

// skills.add("React"); // UnsupportedOperationException

List<String> copy = List.copyOf(skills);`,
    warning: "Unmodifiable does not always mean deeply immutable. Mutable elements inside the collection can still change.",
  },

  {
    id: 814,
    type: "content",
    chapter: "Chapter 8 · Collections Framework",
    title: "Choosing a Collection",
    points: [
      "Use ArrayList as the normal List choice",
      "Use HashSet for fast uniqueness checks",
      "Use LinkedHashSet when uniqueness and insertion order matter",
      "Use TreeSet for sorted unique values",
      "Use ArrayDeque for stack and queue operations",
      "Use HashMap for normal key-value lookup",
      "Use LinkedHashMap when predictable order matters",
      "Use TreeMap for sorted keys",
    ],
    practice: [
      "Remove duplicate names while preserving insertion order.",
      "Count word frequency using HashMap.",
      "Sort employees by salary descending and name ascending.",
      "Build a task queue using ArrayDeque.",
    ],
  },

  {
    id: 815,
    type: "content",
    chapter: "Chapter 8 · Collections Framework",
    title: "Chapter Summary",
    points: [
      "Collections provide reusable data structures",
      "List, Set and Queue extend Collection",
      "Map stores key-value associations",
      "Hash-based collections depend on equals and hashCode",
      "Comparators provide flexible sorting",
      "Choose a collection according to ordering, uniqueness and access needs",
    ],
  },

];