export type JavaBookPageType =
  | "cover"
  | "toc"
  | "chapter"
  | "content"
  | "end";

export interface JavaBookTocItem {
  chapterNumber: number;
  title: string;
  targetSourcePageId: number;
}

export interface JavaBookInterviewQuestion {
  question: string;
  answer: string;
}

export interface JavaBookPageData {
  id: number;
  type: JavaBookPageType;
  chapter?: string;
  title: string;
  subtitle?: string;

  paragraphs?: string[];
  points?: string[];
  code?: string;
  output?: string;
  note?: string;
  tip?: string;
  warning?: string;

  interviewQuestions?: JavaBookInterviewQuestion[];
  practice?: string[];

  tocItems?: JavaBookTocItem[];
}

export type JavaBookContentBlock =
  | {
      id: string;
      type: "paragraph";
      content: string;
    }
  | {
      id: string;
      type: "point";
      content: string;
    }
  | {
      id: string;
      type: "code";
      content: string;
    }
  | {
      id: string;
      type: "output";
      content: string;
    }
  | {
      id: string;
      type: "note";
      content: string;
    }
  | {
      id: string;
      type: "tip";
      content: string;
    }
  | {
      id: string;
      type: "warning";
      content: string;
    }
  | {
      id: string;
      type: "interview";
      question: string;
      answer: string;
    }
  | {
      id: string;
      type: "practice";
      content: string;
    }
  | {
      id: string;
      type: "toc";
      items: JavaBookTocItem[];
    };

export interface PaginatedJavaBookPage {
  id: string;
  sourcePageId: number;
  type: JavaBookPageType;
  chapter?: string;
  title: string;
  subtitle?: string;
  blocks: JavaBookContentBlock[];
  continuation: boolean;
}