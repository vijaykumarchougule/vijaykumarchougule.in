import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import type {
  JavaBookContentBlock,
  JavaBookPageData,
  PaginatedJavaBookPage,
} from "../../types/javaBook";

interface BookPaginatorProps {
  pages: JavaBookPageData[];
  onPaginationComplete: (
    pages: PaginatedJavaBookPage[],
  ) => void;
}

const DESKTOP_CONTENT_HEIGHT = 458;
const MOBILE_CONTENT_HEIGHT = 310;

function convertPageToBlocks(
  page: JavaBookPageData,
): JavaBookContentBlock[] {
  const blocks: JavaBookContentBlock[] = [];

  page.paragraphs?.forEach((paragraph, index) => {
    blocks.push({
      id: `${page.id}-paragraph-${index}`,
      type: "paragraph",
      content: paragraph,
    });
  });

  page.points?.forEach((point, index) => {
    blocks.push({
      id: `${page.id}-point-${index}`,
      type: "point",
      content: point,
    });
  });

  if (page.code) {
    blocks.push({
      id: `${page.id}-code`,
      type: "code",
      content: page.code,
    });
  }

  if (page.output) {
    blocks.push({
      id: `${page.id}-output`,
      type: "output",
      content: page.output,
    });
  }

  if (page.note) {
    blocks.push({
      id: `${page.id}-note`,
      type: "note",
      content: page.note,
    });
  }

  if (page.tip) {
    blocks.push({
      id: `${page.id}-tip`,
      type: "tip",
      content: page.tip,
    });
  }

  if (page.warning) {
    blocks.push({
      id: `${page.id}-warning`,
      type: "warning",
      content: page.warning,
    });
  }

  page.interviewQuestions?.forEach(
    (interviewQuestion, index) => {
      blocks.push({
        id: `${page.id}-interview-${index}`,
        type: "interview",
        question: interviewQuestion.question,
        answer: interviewQuestion.answer,
      });
    },
  );

  page.practice?.forEach((practiceItem, index) => {
    blocks.push({
      id: `${page.id}-practice-${index}`,
      type: "practice",
      content: practiceItem,
    });
  });

  /*
   * Create one Table of Contents block per chapter.
   *
   * This is important because the paginator can now move
   * individual chapter rows onto the next physical page.
   */
  page.tocItems?.forEach((tocItem, index) => {
    blocks.push({
      id: `${page.id}-toc-${index}`,
      type: "toc",
      items: [tocItem],
    });
  });

  return blocks;
}

function createHeadingElement(
  page: JavaBookPageData,
  continuation: boolean,
): HTMLElement {
  const headingWrapper =
    document.createElement("div");

  headingWrapper.className =
    "java-book-measurement__heading";

  const title = document.createElement("h1");

  title.textContent = continuation
    ? `${page.title} — Continued`
    : page.title;

  headingWrapper.appendChild(title);

  if (page.subtitle && !continuation) {
    const subtitle = document.createElement("h2");

    subtitle.textContent = page.subtitle;

    headingWrapper.appendChild(subtitle);
  }

  return headingWrapper;
}

function createMeasurementBlock(
  block: JavaBookContentBlock,
): HTMLElement {
  if (block.type === "paragraph") {
    const element = document.createElement("p");

    element.className =
      "java-book-measurement__paragraph";

    element.textContent = block.content;

    return element;
  }

  if (block.type === "point") {
    const list = document.createElement("ul");
    const item = document.createElement("li");

    list.className =
      "java-book-measurement__list";

    item.textContent = block.content;

    list.appendChild(item);

    return list;
  }

  if (block.type === "code") {
    const pre = document.createElement("pre");
    const code = document.createElement("code");

    pre.className = "java-book-code";
    code.textContent = block.content;

    pre.appendChild(code);

    return pre;
  }

  if (block.type === "output") {
    const wrapper = document.createElement("div");
    const label = document.createElement("strong");
    const pre = document.createElement("pre");

    wrapper.className = "java-book-output";
    label.textContent = "Output";
    pre.textContent = block.content;

    wrapper.appendChild(label);
    wrapper.appendChild(pre);

    return wrapper;
  }

  if (
    block.type === "note" ||
    block.type === "tip" ||
    block.type === "warning"
  ) {
    const element = document.createElement("aside");

    element.className =
      `java-book-message java-book-message--${block.type}`;

    element.textContent = block.content;

    return element;
  }

  if (block.type === "interview") {
    const wrapper = document.createElement("div");
    const question = document.createElement("strong");
    const answer = document.createElement("p");

    wrapper.className = "java-book-interview";

    question.textContent =
      `Interview question: ${block.question}`;

    answer.textContent = block.answer;

    wrapper.appendChild(question);
    wrapper.appendChild(answer);

    return wrapper;
  }

  if (block.type === "practice") {
    const wrapper = document.createElement("div");

    wrapper.className = "java-book-practice";
    wrapper.textContent = block.content;

    return wrapper;
  }

  const toc = document.createElement("div");

  toc.className = "java-book-toc";

  block.items.forEach((item) => {
    const row = document.createElement("div");

    row.className = "java-book-toc__item";

    const chapterNumber =
      document.createElement("span");

    chapterNumber.textContent =
      `Chapter ${item.chapterNumber}`;

    const chapterTitle =
      document.createElement("strong");

    chapterTitle.textContent = item.title;

    const arrow = document.createElement("span");

    arrow.textContent = "→";

    row.appendChild(chapterNumber);
    row.appendChild(chapterTitle);
    row.appendChild(arrow);

    toc.appendChild(row);
  });

  return toc;
}

function isMeasurementOverflowing(
  measurementElement: HTMLDivElement,
  maximumHeight: number,
): boolean {
  return (
    measurementElement.scrollHeight >
    maximumHeight
  );
}

function resetMeasurement(
  measurementElement: HTMLDivElement,
  page: JavaBookPageData,
  continuation: boolean,
): void {
  measurementElement.replaceChildren(
    createHeadingElement(page, continuation),
  );
}

function splitTextIntoChunks(
  text: string,
): string[] {
  const words = text
    .split(/\s+/)
    .filter(Boolean);

  const chunks: string[] = [];
  let currentChunk: string[] = [];

  words.forEach((word) => {
    currentChunk.push(word);

    if (currentChunk.length >= 25) {
      chunks.push(currentChunk.join(" "));
      currentChunk = [];
    }
  });

  if (currentChunk.length > 0) {
    chunks.push(currentChunk.join(" "));
  }

  return chunks;
}

function splitLinesIntoChunks(
  text: string,
): string[] {
  const lines = text.split("\n");
  const chunks: string[] = [];

  let currentChunk: string[] = [];

  lines.forEach((line) => {
    currentChunk.push(line);

    if (currentChunk.length >= 7) {
      chunks.push(currentChunk.join("\n"));
      currentChunk = [];
    }
  });

  if (currentChunk.length > 0) {
    chunks.push(currentChunk.join("\n"));
  }

  return chunks;
}

function splitLargeBlock(
  block: JavaBookContentBlock,
): JavaBookContentBlock[] {
  if (
    block.type === "paragraph" ||
    block.type === "point" ||
    block.type === "practice"
  ) {
    return splitTextIntoChunks(block.content).map(
      (content, index) => ({
        ...block,
        id: `${block.id}-part-${index}`,
        content,
      }),
    );
  }

  if (
    block.type === "code" ||
    block.type === "output"
  ) {
    return splitLinesIntoChunks(block.content).map(
      (content, index) => ({
        ...block,
        id: `${block.id}-part-${index}`,
        content,
      }),
    );
  }

  if (block.type === "interview") {
    const answerChunks =
      splitTextIntoChunks(block.answer);

    return answerChunks.map((answer, index) => ({
      ...block,
      id: `${block.id}-part-${index}`,
      question:
        index === 0
          ? block.question
          : `${block.question} — Continued`,
      answer,
    }));
  }

  if (block.type === "toc") {
    return block.items.map((item, index) => ({
      id: `${block.id}-part-${index}`,
      type: "toc",
      items: [item],
    }));
  }

  return [block];
}

function paginateSinglePage(
  page: JavaBookPageData,
  measurementElement: HTMLDivElement,
  maximumHeight: number,
): PaginatedJavaBookPage[] {
  const originalBlocks =
    convertPageToBlocks(page);

  /*
   * Only these special pages remain fixed.
   *
   * TOC is intentionally not included because it must
   * be allowed to continue onto additional pages.
   */
  if (
    page.type === "cover" ||
    page.type === "chapter" ||
    page.type === "end"
  ) {
    return [
      {
        id: `${page.id}-page-1`,
        sourcePageId: page.id,
        type: page.type,
        chapter: page.chapter,
        title: page.title,
        subtitle: page.subtitle,
        blocks: originalBlocks,
        continuation: false,
      },
    ];
  }

  const generatedPages:
    PaginatedJavaBookPage[] = [];

  let currentBlocks:
    JavaBookContentBlock[] = [];

  let pageIndex = 0;
  let continuation = false;

  resetMeasurement(
    measurementElement,
    page,
    continuation,
  );

  const addCurrentPage = () => {
    if (currentBlocks.length === 0) {
      return;
    }

    generatedPages.push({
      id: `${page.id}-page-${pageIndex + 1}`,
      sourcePageId: page.id,
      type: page.type,
      chapter: page.chapter,
      title: page.title,
      subtitle: page.subtitle,
      blocks: currentBlocks,
      continuation,
    });

    pageIndex += 1;
    continuation = true;
    currentBlocks = [];

    resetMeasurement(
      measurementElement,
      page,
      continuation,
    );
  };

  const processBlock = (
    block: JavaBookContentBlock,
    allowSplitting: boolean,
  ) => {
    const measurementBlock =
      createMeasurementBlock(block);

    measurementElement.appendChild(
      measurementBlock,
    );

    const overflowing =
      isMeasurementOverflowing(
        measurementElement,
        maximumHeight,
      );

    if (!overflowing) {
      currentBlocks.push(block);
      return;
    }

    measurementElement.removeChild(
      measurementBlock,
    );

    /*
     * Save existing content on the current page, then
     * retry this block on a fresh continuation page.
     */
    if (currentBlocks.length > 0) {
      addCurrentPage();
      processBlock(block, allowSplitting);
      return;
    }

    /*
     * A block itself is too large. Attempt to divide it
     * into smaller blocks before placing it.
     */
    if (allowSplitting) {
      const smallerBlocks =
        splitLargeBlock(block);

      if (smallerBlocks.length > 1) {
        smallerBlocks.forEach(
          (smallerBlock) => {
            processBlock(
              smallerBlock,
              false,
            );
          },
        );

        return;
      }
    }

    /*
     * Final fallback: keep the block by itself.
     */
    currentBlocks.push(block);
    addCurrentPage();
  };

  originalBlocks.forEach((block) => {
    processBlock(block, true);
  });

  addCurrentPage();

  if (generatedPages.length === 0) {
    generatedPages.push({
      id: `${page.id}-page-1`,
      sourcePageId: page.id,
      type: page.type,
      chapter: page.chapter,
      title: page.title,
      subtitle: page.subtitle,
      blocks: [],
      continuation: false,
    });
  }

  return generatedPages;
}

function BookPaginator({
  pages,
  onPaginationComplete,
}: BookPaginatorProps) {
  const measurementRef =
    useRef<HTMLDivElement>(null);

  const [windowWidth, setWindowWidth] =
    useState(window.innerWidth);

  useEffect(() => {
    let resizeTimer:
      number | undefined;

    const handleResize = () => {
      window.clearTimeout(resizeTimer);

      resizeTimer = window.setTimeout(() => {
        setWindowWidth(window.innerWidth);
      }, 200);
    };

    window.addEventListener(
      "resize",
      handleResize,
    );

    return () => {
      window.clearTimeout(resizeTimer);

      window.removeEventListener(
        "resize",
        handleResize,
      );
    };
  }, []);

  useLayoutEffect(() => {
    const measurementElement =
      measurementRef.current;

    if (!measurementElement) {
      return;
    }

    const maximumHeight =
      windowWidth <= 620
        ? MOBILE_CONTENT_HEIGHT
        : DESKTOP_CONTENT_HEIGHT;

    const paginatedPages =
      pages.flatMap((page) =>
        paginateSinglePage(
          page,
          measurementElement,
          maximumHeight,
        ),
      );

    onPaginationComplete(paginatedPages);
  }, [
    pages,
    windowWidth,
    onPaginationComplete,
  ]);

  return (
    <div
      ref={measurementRef}
      className="java-book-measurement"
      aria-hidden="true"
    />
  );
}

export default BookPaginator;