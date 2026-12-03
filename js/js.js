
// Farve knapperne til at skifte uret //
  function skiftUr(billedsti, farve) {
    const ur = document.getElementById("ur");
    ur.src = billedsti;
    ur.alt = `Ur med ${farve} rem`;
  }





// Sprog menuen til at skifte sprog //
  function toggleSprog(event) {
    event.preventDefault();
    document.getElementById("sprogMenu").classList.toggle("vis");
  }


