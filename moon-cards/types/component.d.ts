/** Source-only native DOM selectors. No runtime exports or custom events. */
export interface ChapterSelectors {
  readonly "#select": HTMLSelectElement;
  readonly "#prev": HTMLButtonElement;
  readonly "#next": HTMLButtonElement;
  readonly "#moon": HTMLDivElement;
  readonly "#phase": HTMLParagraphElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
