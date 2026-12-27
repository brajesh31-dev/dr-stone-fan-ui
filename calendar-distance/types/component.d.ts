/** Source-only native DOM selectors. No runtime exports or custom events. */
export interface ChapterSelectors {
  readonly "#start": HTMLInputElement;
  readonly "#end": HTMLInputElement;
  readonly "#days": HTMLParagraphElement;
  readonly "#weeks": HTMLParagraphElement;
  readonly "#status": HTMLParagraphElement;
}
