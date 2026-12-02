console.log("This is my website please give me class credit")

console.log(document);

console.log(console);

const mainTitle = document.getElementById("main-title");

console.log(mainTitle);

const normalText = document.querySelector(".normal-text");

console.log(normalText);

normalText.textContext ="Replaced with Javascript"

const mainCta = document.getElementById("main-cta");

console.log(mainCta);

mainCta.addEventListener("click", greetMessage);

function greetMessage() {
    alert("Hello from the click of the CTA");
}

const detailsButton = document.querySelector("#details-button");
const activityMessage = document.querySelector("#activity-message");

let showDetails = false;

function getHubMessage(isDetailed) {
  
  if (isDetailed) {
    return "Reading circle meets in the fiction room. Bring a notebook.";
  } else {
    return "Reading circle: a beginner-friendly activity.";
  }
}

function handleDetailsClick() {
    
  showDetails = !showDetails; 
  activityMessage.textContent = getHubMessage(showDetails);
  

  if (showDetails) {
    detailsButton.textContent = "Show summary";
  } else {
    detailsButton.textContent = "Show details";
  }
}

detailsButton.addEventListener("click", handleDetailsClick);

if (0) {
  console.log("Testing tru or false values");
}