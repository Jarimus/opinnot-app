const YTO_TABLES = {
    [CATEGORY_SCIENCES]: "sciencesTable",
    [CATEGORY_COMMUNICATIONS]: "communicationsTable",
    [CATEGORY_SOCIAL_STUDIES]: "socialStudiesTable"
};

const ELECTIVE_OSP_OPTIONS = [1, 1.5, 3];

function createElectiveOspCell(course) {
    const cell = document.createElement("td");
    cell.classList.add("osp-column");

    const select = document.createElement("select");
    select.classList.add("ospSelect");
    ELECTIVE_OSP_OPTIONS.forEach(osp => {
        const option = document.createElement("option");
        option.value = osp;
        option.textContent = osp;
        if (osp === 1.5) {
            option.selected = "selected";
        }
        select.appendChild(option);
    });

    cell.addEventListener("change", () => {
        course.osp = select.value;
        saveCourses(STORAGE_KEYS.elective, ELECTIVE_COURSES);
        calculateTotals();
    });
    cell.appendChild(select);
    return cell;
}

function createElectiveCourseRow(course) {
    const row = document.createElement("tr");
    row.append(
        createEditableNameCell(course, STORAGE_KEYS.elective, ELECTIVE_COURSES),
        createElectiveOspCell(course),
        createGradeCell(course, STORAGE_KEYS.elective, ELECTIVE_COURSES)
    );
    return row;
}

function populateTables() {
    MANDATORY_COURSES.forEach(course => {
        const tableID = YTO_TABLES[course.category];
        if (tableID) {
            document.getElementById(tableID).appendChild(
                createStaticCourseRow(course, STORAGE_KEYS.mandatory, MANDATORY_COURSES)
            );
        }
    });

    const electiveTable = document.getElementById("electiveCourseTableBody");
    ELECTIVE_COURSES.forEach(course => {
        electiveTable.appendChild(createElectiveCourseRow(course));
    });
}
