export type WorryEntry = {
  id: string;
  text: string;
  createdAt: number;
  tags?: string[];
  status?: "open" | "resolved" | "kept";
};
