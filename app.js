function showGuide(place) {
  const guides = {
    hospital: "Hospital guide\n\nStep 1: Find the Registration or Check-in desk.\nStep 2: Ask how to register.\nStep 3: Keep your documents ready.\n\nProcedures may vary by location.",
    airport: "Airport guide\n\nStep 1: Find the Check-in sign.\nStep 2: Check your airline and flight number.\nStep 3: Follow airport signs to your next step.",
    transport: "Public transportation guide\n\nStep 1: Find your destination.\nStep 2: Check the route and ticket information.\nStep 3: Confirm your stop before boarding.",
    government: "Government office guide\n\nStep 1: Find the correct service counter.\nStep 2: Ask which documents are required.\nStep 3: Follow the staff instructions."
  };
  const message = document.getElementById("message");
  message.textContent = guides[place] || "Please choose a place.";
}
