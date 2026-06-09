const boxes = document.querySelectorAll(".img-box");

// Assign different directions
boxes.forEach((box, i) => {
  const directions = ["left", "up", "right"];
  box.classList.add(directions[i % 3]);

  // optional stagger
  box.style.transitionDelay = i * 0.2 + "s";
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      observer.unobserve(entry.target);
    }
  });
});-

boxes.forEach((box) => {
  observer.observe(box);
});

function validateEmail() {
    var addressIsLegal = true;
    var eEntered = document.getElementById("address").value;
    if (eEntered.indexOf(" ") !== -1) {
        addressIsLegal = false;
    }
    if (eEntered.indexOf("@") < 1 || eEntered.indexOf("@") > eEntered.length - 5) {
        addressIsLegal = false;
    }
    if (eEntered.indexOf(".") - eEntered.indexOf("@") < 2 || eEntered.indexOf(".") > eEntered.length - 3) {
        addressIsLegal = false;
    }
    if (addressIsLegal === false) {
        alert("Please correct email address");
        return false;
    }
    } 