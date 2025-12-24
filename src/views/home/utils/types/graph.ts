export type Level = 0 | 1 | 2;

export interface GraphNode {
  id: string;
  label: string;
  domain: string;
  level: Level;
  x?: number;
  y?: number;
}

export interface GraphLink {
  source: string;
  target: string;
  type: "note" | "sequence";
}

export interface GraphData {
  nodes: GraphNode[];
  links: GraphLink[];
}

export interface Note {
  id: string;
  title: string;   // Domain
  content: string; // Markdown
}