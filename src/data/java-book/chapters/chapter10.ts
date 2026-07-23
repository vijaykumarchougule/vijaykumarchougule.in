import type { JavaBookPageData } from "../../../types/javaBook";

export const chapter10: JavaBookPageData[] = [
  {
    id: 1001,
    type: "chapter",
    chapter: "Chapter 10",
    title: "File Handling",
    subtitle: "Read, write and manage files with modern Java APIs",
    paragraphs: [
      "This chapter explains Path, Files, buffered I/O, directory operations, CSV-style processing and object serialisation basics.",
    ],
  },

  {
    id: 1002,
    type: "content",
    chapter: "Chapter 10 · File Handling",
    title: "Path and Files",
    paragraphs: [
      "Path represents a filesystem location. Files provides static operations for files and directories.",
    ],
    code: `Path relative = Path.of("data", "employees.txt");
Path absolute = relative.toAbsolutePath();

System.out.println(relative);
System.out.println(absolute);`,
    points: [
      "Path.of builds paths without manually joining separators",
      "resolve combines paths",
      "normalize removes redundant path elements",
      "toAbsolutePath creates an absolute representation",
    ],
  },

  {
    id: 1003,
    type: "content",
    chapter: "Chapter 10 · File Handling",
    title: "Checking and Creating Files",
    code: `Path directory = Path.of("data");
Path file = directory.resolve("message.txt");

Files.createDirectories(directory);

if (Files.notExists(file)) {
    Files.createFile(file);
}

System.out.println(Files.exists(file));`,
    output: "true",
    warning: "A separate exists check can race with another process. Handle the exception from the actual operation when atomic behaviour matters.",
  },

  {
    id: 1004,
    type: "content",
    chapter: "Chapter 10 · File Handling",
    title: "Writing Text",
    paragraphs: [
      "Files.writeString is convenient for small text content. StandardOpenOption controls append, truncate and creation behaviour.",
    ],
    code: `Path file = Path.of("message.txt");

Files.writeString(
    file,
    "Welcome to Practical Java" + System.lineSeparator(),
    StandardOpenOption.CREATE,
    StandardOpenOption.TRUNCATE_EXISTING
);

Files.writeString(
    file,
    "Second line" + System.lineSeparator(),
    StandardOpenOption.APPEND
);`,
  },

  {
    id: 1005,
    type: "content",
    chapter: "Chapter 10 · File Handling",
    title: "Reading Text",
    paragraphs: [
      "Files.readString reads a complete file into memory and is suitable for reasonably small text files.",
    ],
    code: `Path file = Path.of("message.txt");
String content = Files.readString(file);
System.out.println(content);`,
    warning: "Do not load very large files fully into memory. Stream or buffer them line by line.",
  },

  {
    id: 1006,
    type: "content",
    chapter: "Chapter 10 · File Handling",
    title: "Buffered Reading",
    code: `Path file = Path.of("employees.txt");

try (BufferedReader reader = Files.newBufferedReader(file)) {
    String line;
    while ((line = reader.readLine()) != null) {
        System.out.println(line);
    }
}`,
    tip: "Try-with-resources closes the reader automatically.",
  },

  {
    id: 1007,
    type: "content",
    chapter: "Chapter 10 · File Handling",
    title: "Buffered Writing",
    code: `Path file = Path.of("employees.txt");

try (BufferedWriter writer = Files.newBufferedWriter(file)) {
    writer.write("101,Vijay,Java");
    writer.newLine();
    writer.write("102,Priya,Pharmacy");
    writer.newLine();
}`,
  },

  {
    id: 1008,
    type: "content",
    chapter: "Chapter 10 · File Handling",
    title: "Streaming Lines",
    paragraphs: [
      "Files.lines returns a lazily populated stream that must be closed.",
    ],
    code: `Path file = Path.of("employees.txt");

try (Stream<String> lines = Files.lines(file)) {
    long javaCount = lines
        .filter(line -> line.contains("Java"))
        .count();

    System.out.println(javaCount);
}`,
    output: "1",
  },

  {
    id: 1009,
    type: "content",
    chapter: "Chapter 10 · File Handling",
    title: "Copy, Move and Delete",
    code: `Path source = Path.of("message.txt");
Path backup = Path.of("backup", "message.txt");
Files.createDirectories(backup.getParent());

Files.copy(
    source, backup,
    StandardCopyOption.REPLACE_EXISTING
);

Path moved = Path.of("archive", "message.txt");
Files.createDirectories(moved.getParent());
Files.move(
    backup, moved,
    StandardCopyOption.REPLACE_EXISTING
);

Files.deleteIfExists(moved);`,
  },

  {
    id: 1010,
    type: "content",
    chapter: "Chapter 10 · File Handling",
    title: "Listing a Directory",
    code: `Path directory = Path.of("data");

try (Stream<Path> paths = Files.list(directory)) {
    paths
        .filter(Files::isRegularFile)
        .forEach(System.out::println);
}`,
    note: "Files.walk recursively traverses a directory tree and also returns a stream that must be closed.",
  },

  {
    id: 1011,
    type: "content",
    chapter: "Chapter 10 · File Handling",
    title: "Processing Simple CSV Data",
    paragraphs: [
      "For controlled simple data, split can be enough. Real CSV supports quoting and escaped delimiters, so production systems should use a CSV library.",
    ],
    code: `record Employee(int id, String name, String skill) {}

static Employee parseEmployee(String line) {
    String[] values = line.split(",", -1);
    if (values.length != 3) {
        throw new IllegalArgumentException("Invalid employee row: " + line);
    }

    return new Employee(
        Integer.parseInt(values[0].trim()),
        values[1].trim(),
        values[2].trim()
    );
}`,
  },

  {
    id: 1012,
    type: "content",
    chapter: "Chapter 10 · File Handling",
    title: "Binary Files",
    paragraphs: [
      "InputStream and OutputStream work with raw bytes and are appropriate for images, archives and other binary content.",
    ],
    code: `Path source = Path.of("photo.jpg");
Path target = Path.of("photo-copy.jpg");

try (InputStream input = Files.newInputStream(source);
     OutputStream output = Files.newOutputStream(target)) {
    input.transferTo(output);
}`,
  },

  {
    id: 1013,
    type: "content",
    chapter: "Chapter 10 · File Handling",
    title: "Object Serialisation Basics",
    paragraphs: [
      "Java object serialisation converts an object graph into bytes. It has compatibility and security concerns and is often avoided for long-term external data formats.",
    ],
    code: `record Employee(int id, String name) implements Serializable {}

Path file = Path.of("employee.bin");
Employee employee = new Employee(101, "Vijay");

try (ObjectOutputStream output = new ObjectOutputStream(
        Files.newOutputStream(file))) {
    output.writeObject(employee);
}

try (ObjectInputStream input = new ObjectInputStream(
        Files.newInputStream(file))) {
    Employee loaded = (Employee) input.readObject();
    System.out.println(loaded);
}`,
    warning: "Never deserialize untrusted data with native Java serialisation.",
  },

  {
    id: 1014,
    type: "content",
    chapter: "Chapter 10 · File Handling",
    title: "File Handling Best Practices",
    points: [
      "Use Path and Files for modern filesystem work",
      "Use UTF-8 explicitly when interoperability matters",
      "Use try-with-resources for streams and readers",
      "Process large files incrementally",
      "Validate filenames and resolved paths",
      "Avoid exposing sensitive filesystem details",
      "Handle partial writes and atomic replacement where required",
      "Use specialised libraries for real CSV, JSON and archive formats",
    ],
  },

  {
    id: 1015,
    type: "content",
    chapter: "Chapter 10 · File Handling",
    title: "Chapter Summary",
    points: [
      "Path models filesystem locations",
      "Files performs common operations",
      "Buffered I/O processes text efficiently",
      "Streams support lazy line processing",
      "Copy, move and delete operations require error handling",
      "Binary I/O works with bytes",
      "Native serialisation should be used cautiously",
    ],
    practice: [
      "Write application logs to a text file.",
      "Read employees line by line and count records.",
      "Copy all .txt files from one directory to another.",
      "Parse a simple CSV file and report invalid rows.",
    ],
  },

];