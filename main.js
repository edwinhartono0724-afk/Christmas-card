function showGreetingCard() {
  const name = document.getElementById("nameInput").value;
  if (name.trim() === "") {
    alert("Please enter your name!");
    return;
  }

  document.getElementById("username").textContent = name;
  document.getElementById("input-container").style.display = "none";
  document.getElementById("card").style.display = "block";

  startAnimation();
}

function startAnimation() {
  const merry = document.getElementById("merry");
  const christmas = document.getElementById("christmas");
  const username = document.getElementById("username");

  const colorPattern = [
    ["Red", "White", "Green"],
    ["Green", "Red", "White"],
    ["White", "Green", "Red"],
  ];

  let index = 0;

  function changeColor() {
    merry.style.color = colorPattern[index][1];
    christmas.style.color = colorPattern[index][0];
    username.style.color = colorPattern[index][2];

    index = (index + 1) % colorPattern.length;
    setTimeout(changeColor, 1000);
  }
  changeColor();
}
