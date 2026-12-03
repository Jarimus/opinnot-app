function calculateTotals() {
    var completedMandatoryOsp = 0
    var completedElectiveOsp = 0
    MANDATORY_COURSES.forEach(course => {
        var completed = course.grade !== "" ? Number(course.osp) : 0;
        completedMandatoryOsp += completed;
    });

    ELECTIVE_COURSES.forEach(course => {
        var completed = course.grade !== "" ? Number(course.osp) : 0;
        completedElectiveOsp += completed;
    })

    var completedVocationalOsp = 0;
    const selectedProgram = VOCATIONAL_PROGRAMS[localStorage.getItem(VOCATIONAL_PROGRAM_KEY)];

    if (selectedProgram) {
        selectedProgram.courses.concat(selectedProgram.electives).forEach(course => {
            if (course.grade !== "") {
                completedVocationalOsp += Number(course.osp) || 0;
            }
        });
    }

    vocationalSummary = document.getElementById("vocationalSummary");
    vocationalSummary.textContent = `Ammatillisia opintoja suoritettu: ${completedVocationalOsp} / 145 osp`;

    mandatorySummary = document.getElementById("mandatorySummary");
    mandatorySummary.textContent = `Pakollisia ytoja suoritettu: ${completedMandatoryOsp} / 26 osp`;

    electiveSummary = document.getElementById("electiveSummary");
    electiveSummary.textContent = `Valinnaisia ytoja suoritettu: ${completedElectiveOsp} / 9 osp`;
}