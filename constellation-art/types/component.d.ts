/** Source-only native DOM selectors. No runtime exports or custom events. */
export interface ChapterSelectors {
  readonly "#points": HTMLInputElement;
  readonly "#radius": HTMLInputElement;
  readonly "#art": SVGSVGElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
