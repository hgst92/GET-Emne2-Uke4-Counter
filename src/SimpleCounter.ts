import { BaseComponent } from "./BaseComponent.ts";
export class SimpleCounter extends BaseComponent {
  //Lokal state
  private counter = 0;

  //Bestemmer hvilke HTML-attributter vi følger med på
  static observedAttributes = ["count"];

  //Henter og returnerer tellerens nåværende verdi
  get count(): number {
    return this.counter;
  }

  //Endrer tellerens verdi og oppdaterer visningen
  set count(value: number) {
    this.counter = value;
    this.scheduleRender();
  }

  //Kjøres når komponenten kobles til nettsiden
  connectedCallback(): void {
    this.counter = Number(this.getAttribute("count") ?? 0);
    this.scheduleRender();
  }

  //Kjøres når et obervert attributt endres
  attributeChangedCallback(): void {
    this.counter = Number(this.getAttribute("count") ?? 0);
    this.scheduleRender();
  }

  //Oppdaterer visningen
  protected render(): void {
    this.shadowRoot!.innerHTML = `
    <button>Antall klikk: ${this.counter}</button>
    `;
    this.shadowRoot!.querySelector("button")!.addEventListener("click", () => {
      this.counter++;
      this.scheduleRender();
      // Sender en egen hendelse med tellerens verdi
      this.dispatchEvent(
        new CustomEvent("count-changed", {
          detail: this.counter,
          bubbles: true,
          composed: true,
        }),
      );
    });
  }
}
customElements.define("simple-counter", SimpleCounter);
