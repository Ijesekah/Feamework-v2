function findLaptop() {
    const budgetEl = document.querySelector('input[name="budget"]:checked');
    const budget = budgetEl ? budgetEl.value : "not-sure";
    const uses = [...document.querySelectorAll('input[name="use"]:checked')].map(e => e.value);

    if(uses.length === 0) {
        document.getElementById("results").innerHTML = "<p style=\"color:red\">Please pick at least one use first.</p>";
        return;
    }

    const hasGaming = uses.includes("gaming");
    const hasCoding = uses.includes("coding");
    const hasVideo = uses.includes("video");
    const hasSchool = uses.includes("school");

    let finalModel = "Framework Laptop 12";
    let reason = "";

    if(hasGaming && hasSchool) {
        finalModel = "Framework Laptop 13";
        reason = "For gaming and school the Framework Laptop 13 is portable for school but still powerful enough for light gaming.";
    } else if(hasGaming && hasVideo) {
        finalModel = "Framework Laptop 16";
        reason = "Best for gaming and video editing because it has a dedicated GPU, extra cooling and a large screen.";
    } else if(hasSchool && hasCoding) {
        finalModel = "Framework Laptop 13";
        reason = "The 13 model is the best because it is portable, powerful and has a good battery life.";
    } else if (hasCoding) {
        finalModel ="Framework Laptop 13";
        reason = "For coding only, the 13 is the best because of its great keyboard for long sessions and up to 64GB of RAM.";
    } else if (hasSchool) {
            finalModel="Framework Laptop 12";
            reason = "For school only, the 12 is the best because it is lightweight, cheapest to repair and has the longest battery life.";
    } else if (hasVideo) {
        finalModel = "Framework Laptop 16";
        reason = "For video editing, the 16 is best because of its screen and powerful CPU rendering.";
    }

    if (budget === "low") {
        if (finalModel === "Framework Laptop 16") {
            finalModel = "Framework Laptop 13";
            reason = "For strong performance and a lower budget, the 13-inch model is the smarter choice. You can upgrade the RAM and storage later.";
        } else if (finalModel === "Framework Laptop 13") {
            finalModel = "Framework Laptop 12";
            reason = "A low budget makes the 12-inch model the most affordable option with enough capability for your needs.";
        } else {
            reason = "Low budget means the entry level model gives the best value.";
        } 
    } else if (budget === "medium") {
        reason += "Medium budget gives you a balanced choice for performance and value.";

        if (finalModel === "Framework Laptop 16") {
            finalModel= "Framework Laptop 13";
            reason += " The 16-inch model is over budget, so the 13 is the best alternative.";
        }
    } else if(budget === "high") {
        if (hasGaming || hasVideo) {
            finalModel = "Framework Laptop 16";
            reason = "Great for gaming and editing, and high budget lets you choose the top-performance option.";
        } else {
            finalModel = "Framework Laptop 13";
            reason = "A high budget lets you choose a more powerful model with extra headroom.";
        } 
    } else if (budget === "not-sure") {
        reason += "Budget not selected, so your recommendation is based mainly on use.";
    }
    document.getElementById("results").innerHTML =
        "<h3>Recommended: " + finalModel + "</h3>" +
        "<p><b>Why:</b> " + reason + "</p>";
}

document.getElementById("button").addEventListener("click", findLaptop);
document.getElementById("buy-button").addEventListener("click", function() {
    window.location.href = "https://frame.work/";
});