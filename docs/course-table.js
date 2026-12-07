function createTextCell(className, text) {
    const cell = document.createElement("td");
    cell.classList.add(className);
    cell.textContent = text;
    return cell;
}

function createGradeSelect(course, storageKey, courses) {
    const select = document.createElement("select");
    select.addEventListener("change", () => {
        const previousGrade = course.grade;
        course.grade = select.value;
        saveCourses(storageKey, courses);
        calculateTotals();

        if (previousGrade === "" && select.value !== "") {
            launchFireworks(select);
        }
    });
    GRADES.forEach(grade => {
        const option = document.createElement("option");
        option.value = grade;
        option.textContent = grade;
        select.appendChild(option);
    });
    select.value = course.grade;
    return select;
}

function createGradeCell(course, storageKey, courses) {
    const cell = document.createElement("td");
    cell.classList.add("grade-column");
    cell.appendChild(createGradeSelect(course, storageKey, courses));
    return cell;
}

function createEditableNameCell(course, storageKey, courses) {
    const cell = document.createElement("td");
    cell.classList.add("name-column");

    const nameText = document.createElement("span");
    nameText.classList.add("name-text");

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.classList.add("edit-name-button");
    editButton.textContent = "✎";
    editButton.title = "Muokkaa nimeä";
    editButton.setAttribute("aria-label", "Muokkaa nimeä");

    const editForm = document.createElement("span");
    editForm.classList.add("name-edit");
    editForm.hidden = true;

    const input = document.createElement("input");
    input.type = "text";
    input.placeholder = "-";

    const confirmButton = document.createElement("button");
    confirmButton.type = "button";
    confirmButton.classList.add("confirm-name-button");
    confirmButton.textContent = "✓";
    confirmButton.title = "Tallenna nimi";
    confirmButton.setAttribute("aria-label", "Tallenna nimi");

    editForm.append(input, confirmButton);
    cell.append(nameText, editButton, editForm);

    function renderName() {
        nameText.textContent = course.name || "-";
    }

    function startEditing() {
        input.value = course.name;
        nameText.hidden = true;
        editButton.hidden = true;
        editForm.hidden = false;
        input.focus();
        input.select();
    }

    function finishEditing() {
        course.name = input.value;
        saveCourses(storageKey, courses);
        renderName();
        editForm.hidden = true;
        nameText.hidden = false;
        editButton.hidden = false;
        editButton.focus();
    }

    function cancelEditing() {
        editForm.hidden = true;
        nameText.hidden = false;
        editButton.hidden = false;
        editButton.focus();
    }

    editButton.addEventListener("click", startEditing);
    confirmButton.addEventListener("click", finishEditing);
    input.addEventListener("keydown", event => {
        if (event.key === "Enter") {
            event.preventDefault();
            finishEditing();
        } else if (event.key === "Escape") {
            event.preventDefault();
            cancelEditing();
        }
    });

    renderName();
    return cell;
}

function createStaticCourseRow(course, storageKey, courses) {
    const row = document.createElement("tr");
    row.append(
        createTextCell("name-column", course.name),
        createTextCell("osp-column", course.osp),
        createGradeCell(course, storageKey, courses)
    );
    return row;
}
