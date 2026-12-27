/** Source-only native DOM selectors. No runtime exports or custom events. */
export interface ChapterSelectors {
  readonly "#name": HTMLInputElement;
  readonly "#count": HTMLInputElement;
  readonly "#record": HTMLButtonElement;
  readonly "#undo": HTMLButtonElement;
  readonly "#plots": HTMLDivElement;
  readonly "#total": HTMLParagraphElement;
  readonly "#status": HTMLParagraphElement;
}
