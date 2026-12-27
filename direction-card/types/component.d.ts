/** Source-only native DOM selectors. No runtime exports or custom events. */
export interface ChapterSelectors {
  readonly "#angle": HTMLInputElement;
  readonly "#record": HTMLButtonElement;
  readonly "#compass": SVGSVGElement;
  readonly "#direction": HTMLParagraphElement;
  readonly "#log": HTMLDivElement;
  readonly "#status": HTMLParagraphElement;
}
