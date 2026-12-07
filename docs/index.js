function configureDetailsAccordion() {
    const sections = document.querySelectorAll("main > details");

    sections.forEach(section => {
        section.addEventListener("toggle", () => {
            if (!section.open) {
                return;
            }

            sections.forEach(other => {
                if (other !== section && other.open) {
                    other.open = false;
                }
            });
        });
    });
}

// configureDetailsAccordion();

configureThemeButton();

showInfoPopup();

populateTables();

populateVocationalsTable();

configureResetButton();

calculateTotals();