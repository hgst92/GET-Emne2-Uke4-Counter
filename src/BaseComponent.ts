// Felles foreldreklasse for Web Components
export abstract class BaseComponent extends HTMLElement {
  // Klargjør komponenten

  // Holder styr på om en rendering er planlagt
  private isRenderScheduled = false;

  // Kjargjør komponenten
  constructor() {
    super();
    // Oppretter komponentens eget Shadow DOM
    this.attachShadow({ mode: "open" });
  }

  // Planlegger rendering og unngår unødvendige oppdateringer
  protected scheduleRender(): void {
    // Avslutter hvis en rendering allerede er planlagt
    if (this.isRenderScheduled) return;

    this.isRenderScheduled = true;

    // Venter til nesten animasjonsramme
    requestAnimationFrame(() => {
      this.isRenderScheduled = false;

      // Oppdaterer visningen
      this.render();
    });
  }
  // Krever at barneklassen har sin egen render-metode
  protected abstract render(): void;
}
