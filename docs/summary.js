function sumCompletedOsp(courses, fallbackToZero = false) {
    return courses.reduce((total, course) => {
        if (course.grade === "") {
            return total;
        }
        const osp = Number(course.osp);
        return total + (fallbackToZero ? osp || 0 : osp);
    }, 0);
}

function calculateTotals() {
    const completedMandatoryOsp = sumCompletedOsp(MANDATORY_COURSES);
    const completedElectiveOsp = sumCompletedOsp(ELECTIVE_COURSES);
    const selectedProgram = VOCATIONAL_PROGRAMS[localStorage.getItem(STORAGE_KEYS.vocationalProgram)];
    const completedVocationalOsp = selectedProgram
        ? sumCompletedOsp(selectedProgram.courses.concat(selectedProgram.electives), true)
        : 0;

    document.getElementById("vocationalSummary").textContent =
        `Ammatilliset opinnot: ${completedVocationalOsp} / 145 osp`;
    document.getElementById("mandatorySummary").textContent =
        `Pakolliset ytot: ${completedMandatoryOsp} / 26 osp`;
    document.getElementById("electiveSummary").textContent =
        `Valinnaiset ytot: ${completedElectiveOsp} / 9 osp`;
}
