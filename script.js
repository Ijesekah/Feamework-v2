function findLaptop() {
    constbedgetE1 = document.querySelector('input[name="budget"]:checked');
    const budget = budgetE1 ? budgetE1.value : "not-sure";
    const uses = [...document.querySelectorAll('input[name="use"]:checked')].map(e => e.value);

    if(uses.length === 0) {
        document.getElementById("result").innerHTML =<p style="color:red">Please pick at least one use first</p>
    }

}