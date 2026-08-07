export type FranchiseSeason = {
  title: string;
  episodes: number;
  year: number;
  trailerId?: string | undefined;
  cover?: string | undefined;
};

export const FRANCHISE: Record<string, FranchiseSeason[]> = {};
