import type { JavaBookPageData } from "../../types/javaBook";

import { chapter1 } from "./chapters/chapter1";
import { chapter2 } from "./chapters/chapter2";
import { chapter3 } from "./chapters/chapter3";
import { chapter4 } from "./chapters/chapter4";
import { chapter5 } from "./chapters/chapter5";
import { chapter6 } from "./chapters/chapter6";
import { chapter7 } from "./chapters/chapter7";
import { chapter8 } from "./chapters/chapter8";
import { chapter9 } from "./chapters/chapter9";
import { chapter10 } from "./chapters/chapter10";
import { chapter11 } from "./chapters/chapter11";
import { chapter12 } from "./chapters/chapter12";

const coverPages: JavaBookPageData[] = [
  {
    id: 1,
    type: "cover",
    title: "Practical Java",
    subtitle:
      "Simple and Practical Guide for Real-World Java",
    paragraphs: [
      "Vijaykumar Chougule",
      "Senior Software Engineer, India",
    ],
  },
];

const tableOfContentsPages: JavaBookPageData[] = [
  {
    id: 2,
    type: "toc",
    chapter: "Contents",
    title: "Table of Contents",
    subtitle:
      "Select a chapter to start reading",
    tocItems: [
      {
        chapterNumber: 1,
        title: "How Java Works",
        targetSourcePageId: 101,
      },
      {
        chapterNumber: 2,
        title: "Java Program Basics",
        targetSourcePageId: 201,
      },
      {
        chapterNumber: 3,
        title: "Variables and Data Types",
        targetSourcePageId: 301,
      },
      {
        chapterNumber: 4,
        title: "Operators and Control Flow",
        targetSourcePageId: 401,
      },
      {
        chapterNumber: 5,
        title: "Object-Oriented Programming Basics",
        targetSourcePageId: 501,
      },
      {
        chapterNumber: 6,
        title: "Four Pillars of OOP",
        targetSourcePageId: 601,
      },
      {
        chapterNumber: 7,
        title: "Strings",
        targetSourcePageId: 701,
      },
      {
        chapterNumber: 8,
        title: "Collections Framework",
        targetSourcePageId: 801,
      },
      {
        chapterNumber: 9,
        title: "Exception Handling",
        targetSourcePageId: 901,
      },
      {
        chapterNumber: 10,
        title: "File Handling",
        targetSourcePageId: 1001,
      },
      {
        chapterNumber: 11,
        title: "Multithreading Basics",
        targetSourcePageId: 1101,
      },
      {
        chapterNumber: 12,
        title: "Java 8 Essentials",
        targetSourcePageId: 1201,
      },
    ],
  },
];

const endingPages: JavaBookPageData[] = [
  {
    id: 9999,
    type: "end",
    title: "Keep Learning",
    subtitle:
      "Thank you for reading Practical Java",
    paragraphs: [
      "Continue practising every concept with small programs and real-world examples.",
      "Consistent practice is the best way to become confident in Java.",
    ],
  },
];

export const javaBookPages: JavaBookPageData[] = [
  ...coverPages,
  ...tableOfContentsPages,

  ...chapter1,
  ...chapter2,
  ...chapter3,
  ...chapter4,
  ...chapter5,
  ...chapter6,
  ...chapter7,
  ...chapter8,
  ...chapter9,
  ...chapter10,
  ...chapter11,
  ...chapter12,

  ...endingPages,
];