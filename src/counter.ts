// Lager en funksjon som setter opp telleren.
export function setupCounter(element: HTMLButtonElement) {
  // Lokal state: telleren starter på 0.
  let counter = 0
  
  // Visning: Denne funksjonen viser verdien på knappen.
  function render() {
    element.textContent = `Antall klikk: ${counter}`
  }

  //Oppdatering: Denne funksjonen endrer bare state.
  function setCounter(count: number) {
    counter = count
  }

  // Når brukeren klikker, øker verdien med 1.
  element.addEventListener('click', () => {
    setCounter(counter + 1)

    // Etter at state er endret, oppdaterer vi visningen.
    render()
  })

  // Viser startverdien når telleren opprettes.
  render()
}
