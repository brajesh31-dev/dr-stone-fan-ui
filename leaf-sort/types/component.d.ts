/** Source-only native DOM selectors. No runtime exports or custom events. */
export interface ChapterSelectors {
  readonly "#shape": HTMLSelectElement;
  readonly "#sort": HTMLSelectElement;
  readonly "#leaves": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
