/** Source-only native DOM selectors. No runtime exports or custom events. */
export interface ChapterSelectors {
  readonly "#category": HTMLSelectElement;
  readonly "#add": HTMLButtonElement;
  readonly "#undo": HTMLButtonElement;
  readonly "#clouds": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
