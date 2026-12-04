function configureResetButton() {
    const resetProgressButton = document.getElementById("resetProgressBtn");
    resetProgressButton.addEventListener("click", () => {
        if (confirm("Nollataanko kaikki tiedot?")) {
            localStorage.clear();
            calculateTotals();
            location.reload();
        }
    });
}
