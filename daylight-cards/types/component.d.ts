/** Source-only native DOM selectors. No runtime exports or custom events. */
export interface ChapterSelectors {
  readonly "#rise": HTMLInputElement;
  readonly "#set": HTMLInputElement;
  readonly "#duration": HTMLParagraphElement;
  readonly "#light": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
