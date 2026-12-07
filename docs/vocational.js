function addVocationalCourseToTable(course, storageKey, courses) {
    document.getElementById("vocationalsTable").appendChild(
        createStaticCourseRow(course, storageKey, courses)
    );
}

function createVocationalOspCell(course, storageKey, courses) {
    const cell = document.createElement("td");
    cell.classList.add("osp-column");

    const input = document.createElement("input");
    input.type = "number";
    input.min = "0";
    input.max = "99";
    input.step = "5";
    input.placeholder = "-";
    input.value = course.osp;
    input.addEventListener("input", () => {
        course.osp = Number(input.value);
        saveCourses(storageKey, courses);
        calculateTotals();
    });
    cell.appendChild(input);
    return cell;
}

function addVocationalElectiveToTable(course, storageKey, courses) {
    const row = document.createElement("tr");
    row.append(
        createEditableNameCell(course, storageKey, courses),
        createVocationalOspCell(course, storageKey, courses),
        createGradeCell(course, storageKey, courses)
    );
    document.getElementById("vocationalsTable").appendChild(row);
}

function populateVocationalsTable() {
    const noVocationInfoText = document.getElementById("noVocationSelected");
    const programSelect = document.getElementById("vocationalProgramSelect");
    const courseTable = document.getElementById("vocationalCourseTable");
    const savedProgram = localStorage.getItem(STORAGE_KEYS.vocationalProgram);
    const initialProgram = VOCATIONAL_PROGRAMS[savedProgram] ? savedProgram : "";

    if (!initialProgram) {
        localStorage.removeItem(STORAGE_KEYS.vocationalProgram);
    }
    programSelect.value = initialProgram;

    function renderCourses(programKey) {
        const vocationalTable = document.getElementById("vocationalsTable");
        vocationalTable.innerHTML = "";

        const program = VOCATIONAL_PROGRAMS[programKey];
        noVocationInfoText.hidden = Boolean(program);
        courseTable.hidden = !program;

        if (!program) {
            return;
        }

        program.courses.forEach(course => {
            addVocationalCourseToTable(course, program.storageKey, program.courses);
        });
        program.electives.forEach(course => {
            addVocationalElectiveToTable(course, program.electiveStorageKey, program.electives);
        });
    }

    programSelect.addEventListener("change", () => {
        if (programSelect.value) {
            localStorage.setItem(STORAGE_KEYS.vocationalProgram, programSelect.value);
        } else {
            localStorage.removeItem(STORAGE_KEYS.vocationalProgram);
        }
        renderCourses(programSelect.value);
        calculateTotals();
    });

    renderCourses(initialProgram);
}
