export type AdvisorDraft = { product: string; message: string };
export function initMarketAccessAdvisor(root: HTMLElement, onDraft?: (draft: AdvisorDraft) => void): (() => void) | void;
