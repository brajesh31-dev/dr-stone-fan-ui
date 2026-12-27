/** Source-only native DOM selectors. No runtime exports or custom events. */
export interface ChapterSelectors {
  readonly "#specimens": HTMLDivElement;
  readonly "#plot": HTMLSelectElement;
  readonly "#count": HTMLInputElement;
  readonly "#record": HTMLButtonElement;
  readonly "#undo": HTMLButtonElement;
  readonly "#filter": HTMLSelectElement;
  readonly "#entries": HTMLDivElement;
  readonly "#chart": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
