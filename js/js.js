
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

// Knapper til at skifte anmeldelser //

let aktivtReviewSaet = 0;

function skiftReview(retning) {
  const saet = document.querySelectorAll(".review-saet");

  saet[aktivtReviewSaet].classList.remove("aktivt");

  aktivtReviewSaet =
    (aktivtReviewSaet + retning + saet.length) % saet.length;

  saet[aktivtReviewSaet].classList.add("aktivt");
}