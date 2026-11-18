export type BoardStatus =
  | { kind: "done"; when: string }
  | { kind: "progress" }
  | { kind: "next"; when: string };

export type BoardRow = { task: string; meta: string; status: BoardStatus };

export type Board = {
  practice: string;
  done: number;
  total: number;
  rows: BoardRow[];
};

export type QA = { q: string; a: string };

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  business: string;
};
