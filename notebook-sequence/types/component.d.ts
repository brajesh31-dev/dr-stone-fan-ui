/** Source-only native DOM selectors. No runtime exports or custom events. */
export interface ChapterSelectors {
  readonly "#sequence": HTMLDivElement;
  readonly "#check": HTMLButtonElement;
  readonly "#reset": HTMLButtonElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
