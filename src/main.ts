import { SimpleCounter } from "./SimpleCounter.ts";
import "./style.css";
import { setupCounter } from "./counter.ts";


// Viser de to tellerne på nettsiden
document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
    <button id="counter" type="button"></button>
    <simple-counter count="25"></simple-counter>
`;


setupCounter(document.querySelector<HTMLButtonElement>("#counter")!);

// Finner den nye Web Component-telleren
const teller = document.querySelector<SimpleCounter>("simple-counter")!;

// Bruker getter til å hente verdien
console.log(teller.count);

// Endrer HTML-attributtet fra Typescript
teller.setAttribute("count", "50");

// Lytter etter hendelser fra Web component-telleren
teller.addEventListener("count-changed", (event) => {
  //Gjør hendelsen tilgjengelig som en CustomEvent
  const customEvent = event as CustomEvent<number>;

  // Skriver ut verdien som komponenten sender
  console.log(customEvent.detail);
});
