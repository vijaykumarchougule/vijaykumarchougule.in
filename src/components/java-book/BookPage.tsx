import {
  forwardRef,
  type ReactNode,
} from "react";

import type {
  JavaBookContentBlock,
  PaginatedJavaBookPage,
} from "../../types/javaBook";

interface BookPageProps {
  page: PaginatedJavaBookPage;
  pageNumber: number;
  onNavigateToSourcePage: (
    sourcePageId: number,
  ) => void;
}

function renderBlocks(
  blocks: JavaBookContentBlock[],
  onNavigateToSourcePage: (
    sourcePageId: number,
  ) => void,
): ReactNode[] {
  const renderedBlocks: ReactNode[] = [];
  let pendingPoints: JavaBookContentBlock[] = [];

  const flushPoints = () => {
    if (pendingPoints.length === 0) {
      return;
    }

    renderedBlocks.push(
      <ul
        key={`list-${pendingPoints[0].id}`}
        className="java-book-page__list"
      >
        {pendingPoints.map((point) => {
          if (point.type !== "point") {
            return null;
          }

          return (
            <li key={point.id}>
              {point.content}
            </li>
          );
        })}
      </ul>,
    );

    pendingPoints = [];
  };

  blocks.forEach((block) => {
    if (block.type === "point") {
      pendingPoints.push(block);
      return;
    }

    flushPoints();

    if (block.type === "paragraph") {
      renderedBlocks.push(
        <p key={block.id}>{block.content}</p>,
      );

      return;
    }

    if (block.type === "code") {
      renderedBlocks.push(
        <div
          key={block.id}
          className="java-book-code-wrapper"
        >
          <span className="java-book-block-label">
            Java
          </span>

          <pre className="java-book-code">
            <code>{block.content}</code>
          </pre>
        </div>,
      );

      return;
    }

    if (block.type === "output") {
      renderedBlocks.push(
        <div
          key={block.id}
          className="java-book-output"
        >
          <strong>Output</strong>

          <pre>{block.content}</pre>
        </div>,
      );

      return;
    }

    if (
      block.type === "note" ||
      block.type === "tip" ||
      block.type === "warning"
    ) {
      const labels = {
        note: "Note",
        tip: "Practical tip",
        warning: "Important",
      };

      renderedBlocks.push(
        <aside
          key={block.id}
          className={
            `java-book-message ` +
            `java-book-message--${block.type}`
          }
        >
          <strong>{labels[block.type]}</strong>
          <p>{block.content}</p>
        </aside>,
      );

      return;
    }

    if (block.type === "interview") {
      renderedBlocks.push(
        <section
          key={block.id}
          className="java-book-interview"
        >
          <span>Interview question</span>

          <h3>{block.question}</h3>

          <p>{block.answer}</p>
        </section>,
      );

      return;
    }

    if (block.type === "practice") {
      renderedBlocks.push(
        <section
          key={block.id}
          className="java-book-practice"
        >
          <strong>Practice</strong>
          <p>{block.content}</p>
        </section>,
      );

      return;
    }

    renderedBlocks.push(
      <nav
        key={block.id}
        className="java-book-toc"
        aria-label="Book chapters"
      >
        {block.items.map((item) => (
          <button
            key={item.chapterNumber}
            type="button"
            className="java-book-toc__item"
            onClick={() =>
              onNavigateToSourcePage(
                item.targetSourcePageId,
              )
            }
          >
            <span>
              Chapter {item.chapterNumber}
            </span>

            <strong>{item.title}</strong>

            <span aria-hidden="true">→</span>
          </button>
        ))}
      </nav>,
    );
  });

  flushPoints();

  return renderedBlocks;
}

const BookPage = forwardRef<
  HTMLDivElement,
  BookPageProps
>(
  (
    {
      page,
      pageNumber,
      onNavigateToSourcePage,
    },
    ref,
  ) => {
    const pageClassName =
      `java-book-page java-book-page--${page.type}`;

    if (page.type === "cover") {
      return (
        <div
          ref={ref}
          className={pageClassName}
          data-density="hard"
        >
          <div className="java-book-page__inner">
            <div className="java-book-cover">
              <div className="java-book-cover__badge">
                First Edition
              </div>

              <div className="java-book-cover__icon">
                &lt;/&gt;
              </div>

              <h1>{page.title}</h1>

              {page.subtitle && (
                <h2>{page.subtitle}</h2>
              )}

              <div className="java-book-cover__line" />

              {renderBlocks(
                page.blocks,
                onNavigateToSourcePage,
              )}
            </div>
          </div>
        </div>
      );
    }

    const displayedTitle = page.continuation
      ? `${page.title} — Continued`
      : page.title;

    return (
      <div
        ref={ref}
        className={pageClassName}
        data-density={
          page.type === "toc" ? "hard" : "soft"
        }
      >
        <div className="java-book-page__inner">
          <header className="java-book-page__header">
            <span>
              {page.chapter ?? "Practical Java"}
            </span>

            <span>Practical Java</span>
          </header>

          <main className="java-book-page__content">
            <h1>{displayedTitle}</h1>

            {page.subtitle &&
              !page.continuation && (
                <h2>{page.subtitle}</h2>
              )}

            {renderBlocks(
              page.blocks,
              onNavigateToSourcePage,
            )}
          </main>

          <footer className="java-book-page__footer">
            <span>Vijaykumar Chougule</span>
            <span>{pageNumber}</span>
          </footer>
        </div>
      </div>
    );
  },
);

BookPage.displayName = "BookPage";

export default BookPage;