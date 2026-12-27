/** Source-only native DOM selectors. No runtime exports or custom events. */
export interface ChapterSelectors {
  readonly "#value": HTMLInputElement;
  readonly "#add": HTMLButtonElement;
  readonly "#undo": HTMLButtonElement;
  readonly "#numbers": HTMLDivElement;
  readonly "#total": HTMLParagraphElement;
  readonly "#status": HTMLParagraphElement;
}
