import {
  Bookmark,
  BookmarkCheck,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Moon,
  RotateCcw,
  Search,
  Sun,
  X,
} from "lucide-react";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import HTMLFlipBook from "react-pageflip";

import { javaBookPages } from "../../data/java-book/javaBookPages";

import type {
  JavaBookContentBlock,
  PaginatedJavaBookPage,
} from "../../types/javaBook";

import BookPage from "./BookPage";
import BookPaginator from "./BookPaginator";

const POSITION_STORAGE_KEY =
  "practical-java-current-source-page";

const BOOKMARK_STORAGE_KEY =
  "practical-java-bookmarks";

const THEME_STORAGE_KEY =
  "practical-java-theme";

interface PageFlipController {
  flipPrev: () => void;
  flipNext: () => void;
  turnToPage: (pageNumber: number) => void;
}

interface PageFlipBookHandle {
  pageFlip: () => PageFlipController;
}

interface SearchResult {
  sourcePageId: number;
  title: string;
  chapter?: string;
  preview: string;
}

function readStoredBookmarks(): number[] {
  try {
    const storedValue = localStorage.getItem(
      BOOKMARK_STORAGE_KEY,
    );

    if (!storedValue) {
      return [];
    }

    const parsedValue: unknown =
      JSON.parse(storedValue);

    if (!Array.isArray(parsedValue)) {
      return [];
    }

    return parsedValue.filter(
      (value): value is number =>
        typeof value === "number",
    );
  } catch {
    return [];
  }
}

function getBlockText(
  block: JavaBookContentBlock,
): string {
  if (block.type === "toc") {
    return block.items
      .map((item) => item.title)
      .join(" ");
  }

  if (block.type === "interview") {
    return `${block.question} ${block.answer}`;
  }

  return block.content;
}

function BookReader() {
  const readerRef = useRef<HTMLDivElement>(null);
  const bookRef =
    useRef<PageFlipBookHandle | null>(null);

  const [paginatedPages, setPaginatedPages] =
    useState<PaginatedJavaBookPage[]>([]);

  const [currentPage, setCurrentPage] =
    useState(0);

  const [isFullscreen, setIsFullscreen] =
    useState(false);

  const [searchQuery, setSearchQuery] =
    useState("");

  const [bookmarksOpen, setBookmarksOpen] =
    useState(false);

  const [bookmarks, setBookmarks] =
    useState<number[]>(readStoredBookmarks);

  const [darkMode, setDarkMode] = useState(
    () =>
      localStorage.getItem(THEME_STORAGE_KEY) ===
      "dark",
  );

  const sourcePageIndexes = useMemo(() => {
    const indexes = new Map<number, number>();

    paginatedPages.forEach((page, index) => {
      if (!indexes.has(page.sourcePageId)) {
        indexes.set(page.sourcePageId, index);
      }
    });

    return indexes;
  }, [paginatedPages]);

  const handlePaginationComplete = useCallback(
    (pages: PaginatedJavaBookPage[]) => {
      setPaginatedPages(pages);

      const storedSourcePageId = Number(
        localStorage.getItem(
          POSITION_STORAGE_KEY,
        ),
      );

      const savedIndex = pages.findIndex(
        (page) =>
          page.sourcePageId ===
          storedSourcePageId,
      );

      setCurrentPage(
        savedIndex >= 0 ? savedIndex : 0,
      );
    },
    [],
  );

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(
        document.fullscreenElement ===
          readerRef.current,
      );
    };

    document.addEventListener(
      "fullscreenchange",
      handleFullscreenChange,
    );

    return () => {
      document.removeEventListener(
        "fullscreenchange",
        handleFullscreenChange,
      );
    };
  }, []);

  const searchResults = useMemo<
    SearchResult[]
  >(() => {
    const cleanedQuery = searchQuery
      .trim()
      .toLowerCase();

    if (cleanedQuery.length < 2) {
      return [];
    }

    const uniqueResults =
      new Map<number, SearchResult>();

    paginatedPages.forEach((page) => {
      const blockText = page.blocks
        .map(getBlockText)
        .join(" ");

      const searchableText = [
        page.chapter,
        page.title,
        page.subtitle,
        blockText,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      if (!searchableText.includes(cleanedQuery)) {
        return;
      }

      if (!uniqueResults.has(page.sourcePageId)) {
        uniqueResults.set(page.sourcePageId, {
          sourcePageId: page.sourcePageId,
          title: page.title,
          chapter: page.chapter,
          preview:
            blockText.slice(0, 110) ||
            page.subtitle ||
            "Open this topic",
        });
      }
    });

    return Array.from(uniqueResults.values()).slice(
      0,
      8,
    );
  }, [paginatedPages, searchQuery]);

  const currentBookPage =
    paginatedPages[currentPage];

  const currentSourcePageId =
    currentBookPage?.sourcePageId;

  const isCurrentPageBookmarked =
    typeof currentSourcePageId === "number" &&
    bookmarks.includes(currentSourcePageId);

  const navigateToPhysicalPage = (
    pageIndex: number,
  ) => {
    if (
      pageIndex < 0 ||
      pageIndex >= paginatedPages.length
    ) {
      return;
    }

    bookRef.current
      ?.pageFlip()
      .turnToPage(pageIndex);

    setCurrentPage(pageIndex);
  };

  const navigateToSourcePage = (
    sourcePageId: number,
  ) => {
    const pageIndex =
      sourcePageIndexes.get(sourcePageId);

    if (pageIndex === undefined) {
      return;
    }

    navigateToPhysicalPage(pageIndex);

    setSearchQuery("");
    setBookmarksOpen(false);
  };

  const goToPreviousPage = () => {
    bookRef.current?.pageFlip().flipPrev();
  };

  const goToNextPage = () => {
    bookRef.current?.pageFlip().flipNext();
  };

  const restartBook = () => {
    navigateToPhysicalPage(0);

    localStorage.setItem(
      POSITION_STORAGE_KEY,
      String(javaBookPages[0]?.id ?? 1),
    );
  };

  const toggleBookmark = () => {
    if (currentSourcePageId === undefined) {
      return;
    }

    setBookmarks((currentBookmarks) => {
      const alreadyBookmarked =
        currentBookmarks.includes(
          currentSourcePageId,
        );

      const updatedBookmarks = alreadyBookmarked
        ? currentBookmarks.filter(
            (bookmark) =>
              bookmark !== currentSourcePageId,
          )
        : [
            ...currentBookmarks,
            currentSourcePageId,
          ];

      localStorage.setItem(
        BOOKMARK_STORAGE_KEY,
        JSON.stringify(updatedBookmarks),
      );

      return updatedBookmarks;
    });
  };

  const toggleDarkMode = () => {
    setDarkMode((currentValue) => {
      const updatedValue = !currentValue;

      localStorage.setItem(
        THEME_STORAGE_KEY,
        updatedValue ? "dark" : "light",
      );

      return updatedValue;
    });
  };

  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
        return;
      }

      await readerRef.current?.requestFullscreen();
    } catch (error) {
      console.error(
        "Unable to change fullscreen mode:",
        error,
      );
    }
  };

  const handleFlip = (event: { data: number }) => {
    const flippedPage =
      paginatedPages[event.data];

    setCurrentPage(event.data);

    if (flippedPage) {
      localStorage.setItem(
        POSITION_STORAGE_KEY,
        String(flippedPage.sourcePageId),
      );
    }
  };

  const progress =
    paginatedPages.length === 0
      ? 0
      : ((currentPage + 1) /
          paginatedPages.length) *
        100;

  const isFirstPage = currentPage === 0;

  const isLastPage =
    currentPage >= paginatedPages.length - 1;

  const bookmarkedPages = bookmarks
    .map((sourcePageId) =>
      paginatedPages.find(
        (page) =>
          page.sourcePageId === sourcePageId,
      ),
    )
    .filter(
      (
        page,
      ): page is PaginatedJavaBookPage =>
        Boolean(page),
    );

  return (
    <>
      <BookPaginator
        pages={javaBookPages}
        onPaginationComplete={
          handlePaginationComplete
        }
      />

      <section
        ref={readerRef}
        className={
          darkMode
            ? "java-book-reader java-book-reader--dark"
            : "java-book-reader"
        }
      >
        <div className="java-book-reader__toolbar">
          <div>
            <span className="java-book-reader__eyebrow">
              Online reader
            </span>

            <h1>Practical Java</h1>
          </div>

          <div className="java-book-reader__toolbar-actions">
            <button
              type="button"
              onClick={restartBook}
              disabled={paginatedPages.length === 0}
              title="Start from cover"
            >
              <RotateCcw size={18} />
              <span>Restart</span>
            </button>

            <button
              type="button"
              onClick={toggleBookmark}
              disabled={!currentBookPage}
              title="Bookmark current topic"
            >
              {isCurrentPageBookmarked ? (
                <BookmarkCheck size={18} />
              ) : (
                <Bookmark size={18} />
              )}

              <span>
                {isCurrentPageBookmarked
                  ? "Saved"
                  : "Bookmark"}
              </span>
            </button>

            <button
              type="button"
              onClick={() =>
                setBookmarksOpen(
                  (currentValue) =>
                    !currentValue,
                )
              }
              title="Open bookmarks"
            >
              <BookOpen size={18} />
              <span>Bookmarks</span>
            </button>

            <button
              type="button"
              onClick={toggleDarkMode}
              title="Change reading theme"
            >
              {darkMode ? (
                <Sun size={18} />
              ) : (
                <Moon size={18} />
              )}

              <span>
                {darkMode ? "Light" : "Dark"}
              </span>
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              title="Change fullscreen mode"
            >
              {isFullscreen ? (
                <Minimize2 size={18} />
              ) : (
                <Maximize2 size={18} />
              )}

              <span>
                {isFullscreen
                  ? "Exit"
                  : "Fullscreen"}
              </span>
            </button>
          </div>
        </div>

        <div className="java-book-search">
          <Search size={19} aria-hidden="true" />

          <input
            type="search"
            value={searchQuery}
            onChange={(event) =>
              setSearchQuery(event.target.value)
            }
            placeholder="Search Java topics..."
            aria-label="Search book"
          />

          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
            >
              <X size={18} />
            </button>
          )}

          {searchQuery.length >= 2 && (
            <div className="java-book-search__results">
              {searchResults.length === 0 ? (
                <p>No matching topic found.</p>
              ) : (
                searchResults.map((result) => (
                  <button
                    key={result.sourcePageId}
                    type="button"
                    onClick={() =>
                      navigateToSourcePage(
                        result.sourcePageId,
                      )
                    }
                  >
                    <span>
                      {result.chapter ??
                        "Practical Java"}
                    </span>

                    <strong>{result.title}</strong>

                    <small>{result.preview}</small>
                  </button>
                ))
              )}
            </div>
          )}
        </div>

        {bookmarksOpen && (
          <aside className="java-book-bookmarks">
            <div className="java-book-bookmarks__header">
              <h2>Saved topics</h2>

              <button
                type="button"
                onClick={() =>
                  setBookmarksOpen(false)
                }
                aria-label="Close bookmarks"
              >
                <X size={19} />
              </button>
            </div>

            {bookmarkedPages.length === 0 ? (
              <p>
                No bookmarks yet. Open a topic and
                select Bookmark.
              </p>
            ) : (
              bookmarkedPages.map((page) => (
                <button
                  key={page.sourcePageId}
                  type="button"
                  onClick={() =>
                    navigateToSourcePage(
                      page.sourcePageId,
                    )
                  }
                >
                  <span>
                    {page.chapter ??
                      "Practical Java"}
                  </span>

                  <strong>{page.title}</strong>
                </button>
              ))
            )}
          </aside>
        )}

        <div className="java-book-reader__stage">
          {paginatedPages.length === 0 ? (
            <div className="java-book-loading">
              Preparing book pages...
            </div>
          ) : (
            <HTMLFlipBook
              key={paginatedPages
                .map((page) => page.id)
                .join("-")}
              ref={bookRef}
              width={460}
              height={620}
              size="stretch"
              minWidth={280}
              maxWidth={460}
              minHeight={390}
              maxHeight={620}
              drawShadow={true}
              flippingTime={900}
              usePortrait={true}
              startZIndex={0}
              autoSize={true}
              maxShadowOpacity={0.45}
              showCover={true}
              mobileScrollSupport={true}
              clickEventForward={true}
              useMouseEvents={true}
              swipeDistance={30}
              showPageCorners={true}
              disableFlipByClick={false}
              startPage={currentPage}
              renderOnlyPageLengthChange={false}
              onFlip={handleFlip}
              className="java-flip-book"
              style={{}}
            >
              {paginatedPages.map(
                (page, index) => (
                  <BookPage
                    key={page.id}
                    page={page}
                    pageNumber={index + 1}
                    onNavigateToSourcePage={
                      navigateToSourcePage
                    }
                  />
                ),
              )}
            </HTMLFlipBook>
          )}
        </div>

        <div className="java-book-reader__controls">
          <button
            type="button"
            onClick={goToPreviousPage}
            disabled={
              isFirstPage ||
              paginatedPages.length === 0
            }
          >
            <ChevronLeft size={22} />
            Previous
          </button>

          <div className="java-book-reader__status">
            <span>
              Page{" "}
              {paginatedPages.length === 0
                ? 0
                : currentPage + 1}{" "}
              of {paginatedPages.length}
            </span>

            <div className="java-book-reader__progress">
              <div
                style={{
                  width: `${progress}%`,
                }}
              />
            </div>

            <small>
              Click, drag or swipe to turn the page
            </small>
          </div>

          <button
            type="button"
            onClick={goToNextPage}
            disabled={
              isLastPage ||
              paginatedPages.length === 0
            }
          >
            Next
            <ChevronRight size={22} />
          </button>
        </div>
      </section>
    </>
  );
}

export default BookReader;