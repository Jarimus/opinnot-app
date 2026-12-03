const CATEGORY_COMMUNICATIONS = "communications";
const CATEGORY_SCIENCES = "sciences";
const CATEGORY_SOCIAL_STUDIES = "social_studies";
const MANDATORY_COURSES_KEY = "mandatory";
const ELECTIVE_COURSES_KEY = "elective"
const VOCATIONAL_PROGRAM_KEY = "vocationalProgram";
const NYO_MANDATORY_KEY = "nyoMandatory";
const LAO_MANDATORY_KEY = "laoMandatory";
const NYO_ELECTIVE_KEY = "nyoElective";
const LAO_ELECTIVE_KEY = "laoElective";
const SOTE_MANDATORY_KEY = "soteMandatory";
const SOTE_ELECTIVE_KEY = "soteElective";
const HIKA_MANDATORY_KEY = "hikaMandatory";
const HIKA_ELECTIVE_KEY = "hikaElective";
const GRADES = ["", "Palautettu", "Valmis", "T1", "T2", "H3", "H4", "K5"];

const HIKA_MANDATORY = JSON.parse(localStorage.getItem(NYO_MANDATORY_KEY)) ?? [
    {
        "name": "Hius- ja kauneudenhoitoalan asiakaspalvelu ja myyntityö",
        "id": "hika1",
        "grade": "",
        "osp": 10
    },
    {
        "name": "Hyvinvoinnin ja toimintakyvyn edistäminen",
        "id": "hika2",
        "grade": "",
        "osp": 10
    },
]

const SOTE_MANDATORY = JSON.parse(localStorage.getItem(NYO_MANDATORY_KEY)) ?? [
    {
        "name": "Asiakkaan kohtaaminen ja ohjaaminen",
        "id": "sote1",
        "grade": "",
        "osp": 20
    },
    {
        "name": "Hyvinvoinnin ja toimintakyvyn edistäminen",
        "id": "sote2",
        "grade": "",
        "osp": 25
    },
    {
        "name": "Lääkehoito lähihoitajan vastuualueella",
        "id": "sote3",
        "grade": "",
        "osp": 10
    },
    {
        "name": "Osaamisalan pakolliset tutkinnon osat",
        "id": "sote4",
        "grade": "",
        "osp": 60
    }
]

const NYO_MANDATORY = JSON.parse(localStorage.getItem(NYO_MANDATORY_KEY)) ?? [
    {
        "name": "Ammatillinen kohtaaminen kasvatus- ja ohjausalalla",
        "id": "nyo1",
        "grade": "",
        "osp": 20
    },
    {
        "name": "Yksilön, ryhmän ja yhteisön ohjaaminen",
        "id": "nyo2",
        "grade": "",
        "osp": 35
    },
    {
        "name": "Nuoren kasvun ja hyvinvoinnin edistäminen",
        "id": "nyo3",
        "grade": "",
        "osp": 30
    },
    {
        "name": "Osallisuuden tukeminen ja sosiaalinen vahvistaminen",
        "id": "nyo4",
        "grade": "",
        "osp": 30
    }
]

const LAO_MANDATORY = JSON.parse(localStorage.getItem(LAO_MANDATORY_KEY)) ?? [
    {
        "name": "Ammatillinen kohtaaminen kasvatus- ja ohjausalalla",
        "id": "lao1",
        "grade": "",
        "osp": 20
    },
    {
        "name": "Lapsen kasvun, hyvinvoinnin ja oppimisen edistäminen",
        "id": "lao2",
        "grade": "",
        "osp": 40
    },
    {
        "name": "Varhaiskasvatuksen pedagogisen toiminnan toteuttaminen",
        "id": "lao3",
        "grade": "",
        "osp": 35
    },
    {
        "name": "Perheiden kanssa toimiminen ja monialainen yhteistyö",
        "id": "lao4",
        "grade": "",
        "osp": 20
    }
]

const NYO_ELECTIVES = JSON.parse(localStorage.getItem(NYO_ELECTIVE_KEY)) ?? [
    {
        "name": "",
        "id": "nyoElective1",
        "grade": "",
        "osp": ""
    },
    {
        "name": "",
        "id": "nyoElective2",
        "grade": "",
        "osp": ""
    }
]

const LAO_ELECTIVES = JSON.parse(localStorage.getItem(LAO_ELECTIVE_KEY)) ?? [
    {
        "name": "",
        "id": "laoElective1",
        "grade": "",
        "osp": ""
    },
    {
        "name": "",
        "id": "laoElective2",
        "grade": "",
        "osp": ""
    }
]

const SOTE_ELECTIVES = JSON.parse(localStorage.getItem(LAO_ELECTIVE_KEY)) ?? [
    {
        "name": "",
        "id": "soteElective1",
        "grade": "",
        "osp": ""
    },
    {
        "name": "",
        "id": "soteElective2",
        "grade": "",
        "osp": ""
    },
    {
        "name": "",
        "id": "soteElective3",
        "grade": "",
        "osp": ""
    }
]

const HIKA_ELECTIVES = JSON.parse(localStorage.getItem(LAO_ELECTIVE_KEY)) ?? [
    {
        "name": "",
        "id": "hikaElective1",
        "grade": "",
        "osp": ""
    },
    {
        "name": "",
        "id": "hikaElective2",
        "grade": "",
        "osp": ""
    },
    {
        "name": "",
        "id": "hikaElective3",
        "grade": "",
        "osp": ""
    },
    {
        "name": "",
        "id": "hikaElective4",
        "grade": "",
        "osp": ""
    }
]

const VOCATIONAL_PROGRAMS = {
    nyo: {
        label: "Nuoriso- ja yhteisöohjaaja",
        courses: NYO_MANDATORY,
        storageKey: NYO_MANDATORY_KEY,
        electives: NYO_ELECTIVES,
        electiveStorageKey: NYO_ELECTIVE_KEY
    },
    lao: {
        label: "Lastenohjaaja",
        courses: LAO_MANDATORY,
        storageKey: LAO_MANDATORY_KEY,
        electives: LAO_ELECTIVES,
        electiveStorageKey: LAO_ELECTIVE_KEY
    },
    sote: {
        label: "Lähihoitaja",
        courses: SOTE_MANDATORY,
        storageKey: SOTE_MANDATORY_KEY,
        electives: SOTE_ELECTIVES,
        electiveStorageKey: SOTE_ELECTIVE_KEY
    },
    hika: {
        label: "Hius- ja kauneusala",
        courses: HIKA_MANDATORY,
        storageKey: HIKA_MANDATORY_KEY,
        electives: HIKA_ELECTIVES,
        electiveStorageKey: HIKA_ELECTIVE_KEY

    }
};

const MANDATORY_COURSES = JSON.parse(localStorage.getItem(MANDATORY_COURSES_KEY)) ?? [
    {
        "name": "Fysiikka",
        "id": "fy",
        "grade": "",
        "category": CATEGORY_SCIENCES,
        "osp": 1
    },
    {
        "name": "Kemia",
        "id": "ke",
        "grade": "",
        "category": CATEGORY_SCIENCES,
        "osp": 1
    },
    {
        "name": "MA1: Peruslaskutoimitukset",
        "id": "ma1",
        "grade": "",
        "category": CATEGORY_SCIENCES,
        "osp": 1
    },
    {
        "name": "MA2: Geometria",
        "id": "ma2",
        "grade": "",
        "category": CATEGORY_SCIENCES,
        "osp": 1
    },
    {
        "name": "MA3: Yhtälöt ja prosenttilaskenta",
        "id": "ma3",
        "grade": "",
        "category": CATEGORY_SCIENCES,
        "osp": 1
    },
    {
        "name": "MA4: Talous ja tilastot",
        "id": "ma4",
        "grade": "",
        "category": CATEGORY_SCIENCES,
        "osp": 1
    },
    {
        "name": "Digi 1",
        "id": "digi1",
        "grade": "",
        "category": CATEGORY_COMMUNICATIONS,
        "osp": 1
    },
    {
        "name": "Digi 2",
        "id": "digi2",
        "grade": "",
        "category": CATEGORY_COMMUNICATIONS,
        "osp": 1
    },
    {
        "name": "Englanti 1",
        "id": "en1",
        "grade": "",
        "category": CATEGORY_COMMUNICATIONS,
        "osp": 1.5
    },
    {
        "name": "Englanti 2",
        "id": "en2",
        "grade": "",
        "category": CATEGORY_COMMUNICATIONS,
        "osp": 1.5
    },
    {
        "name": "Ruotsi",
        "id": "ru",
        "grade": "",
        "category": CATEGORY_COMMUNICATIONS,
        "osp": 1
    },
    {
        "name": "Taide ja luova ilmaisu",
        "id": "tli",
        "grade": "",
        "category": CATEGORY_COMMUNICATIONS,
        "osp": 1
    },
    {
        "name": "Äidinkieli 1 / S2 1",
        "id": "ai1",
        "grade": "",
        "category": CATEGORY_COMMUNICATIONS,
        "osp": 2
    },
    {
        "name": "Äidinkieli 2 / S2 2",
        "id": "ai2",
        "grade": "",
        "category": CATEGORY_COMMUNICATIONS,
        "osp": 2
    },
    {
        "name": "Yhteiskunnassa ja kansalaisena toimiminen",
        "id": "yht1",
        "grade": "",
        "category": CATEGORY_SOCIAL_STUDIES,
        "osp": 2
    },
    {
        "name": "Työelämässä toimiminen",
        "id": "yht2",
        "grade": "",
        "category": CATEGORY_SOCIAL_STUDIES,
        "osp": 2
    },
    {
        "name": "Opiskelu- ja urasuunnitteluvalmiudet",
        "id": "yht3",
        "grade": "",
        "category": CATEGORY_SOCIAL_STUDIES,
        "osp": 1
    },
    {
        "name": "Yrittäjyys ja yrittäjämäinen toiminta",
        "id": "yht4",
        "grade": "",
        "category": CATEGORY_SOCIAL_STUDIES,
        "osp": 1
    },
    {
        "name": "Liikunta ja terveystieto sekä työkyvyn ja hyvinvoinnin edistäminen",
        "id": "yht5",
        "grade": "",
        "category": CATEGORY_SOCIAL_STUDIES,
        "osp": 2
    },
    {
        "name": "Kestävän kehityksen edistäminen",
        "id": "yht6",
        "grade": "",
        "category": CATEGORY_SOCIAL_STUDIES,
        "osp": 1
    }
];

const ELECTIVE_COURSES = JSON.parse(localStorage.getItem(ELECTIVE_COURSES_KEY)) ?? [
    {
        "name": "",
        "id": "elective1",
        "grade": "",
        "osp": 1.5
    },
    {
        "name": "",
        "id": "elective2",
        "grade": "",
        "osp": 1.5
    },
    {
        "name": "",
        "id": "elective3",
        "grade": "",
        "osp": 1.5
    },
    {
        "name": "",
        "id": "elective4",
        "grade": "",
        "osp": 1.5
    },
    {
        "name": "",
        "id": "elective5",
        "grade": "",
        "osp": 1.5
    },
    {
        "name": "",
        "id": "elective6",
        "grade": "",
        "osp": 1.5
    },
];

function createGradeSelect(course, storageKey, courses) {
    const select = document.createElement("select");
    select.addEventListener("change", () => {
        course.grade = select.value;
        localStorage.setItem(storageKey, JSON.stringify(courses));
        calculateTotals();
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

function addCourseToTable(tableID, course, storageKey = MANDATORY_COURSES_KEY, courses = MANDATORY_COURSES) {
    const courseTable = document.getElementById(tableID)
    const row =courseTable.insertRow();
    const courseCell = row.insertCell();
    courseCell.classList.add("name-column");
    courseCell.textContent = course.name;
    const ospCell = row.insertCell();
    ospCell.classList.add("osp-column");
    ospCell.textContent = course.osp;
    const gradeCell = row.insertCell();
    gradeCell.classList.add("grade-column");
    gradeCell.appendChild(createGradeSelect(course, storageKey, courses));
}

function populateTables() {
    MANDATORY_COURSES.forEach(course => {
    switch (course.category) {
        case CATEGORY_SCIENCES:
            addCourseToTable("sciencesTable", course)
            break;
            
            case CATEGORY_COMMUNICATIONS:
                addCourseToTable("communicationsTable", course)
            break;
            
        case CATEGORY_SOCIAL_STUDIES:
            addCourseToTable("socialStudiesTable", course)
            break;
            
            default:
                break;
            }
    });
        
    const electiveCourseTable = document.getElementById("electiveCourseTableBody");
    ELECTIVE_COURSES.forEach(course => {
        // Add row
        const row = electiveCourseTable.insertRow();
        // Add cell for course name
        const courseCell = row.insertCell();
        courseCell.classList.add("name-column");
        const inputField = document.createElement("input");
        courseCell.appendChild(inputField);
        inputField.placeholder = "-";
        inputField.addEventListener("focusout", () => {
            course.name = inputField.value;
            localStorage.setItem(ELECTIVE_COURSES_KEY, JSON.stringify(ELECTIVE_COURSES));
        })
        // Add cell for osp (default 1.5)
        const ospCell = row.insertCell();
        ospCell.classList.add("osp-column");
        const ospSelect = document.createElement("select");
        ospSelect.classList.add('ospSelect');
        [1, 1.5, 3].forEach(osp => {
            const option = document.createElement("option");
            option.value = osp;
            option.textContent = osp;
            if (osp === 1.5) {
                option.selected = "selected";
            }
            ospSelect.appendChild(option);

        })
        ospCell.addEventListener("change", () => {
            course.osp = ospSelect.value;
            localStorage.setItem(ELECTIVE_COURSES_KEY, JSON.stringify(ELECTIVE_COURSES));
            calculateTotals();
        })
        ospCell.appendChild(ospSelect);
        // Add cell for course grade
        const gradeCell = row.insertCell();
        const select = document.createElement("select");
        select.addEventListener("change", () => {
            course.grade = select.value;
            localStorage.setItem(ELECTIVE_COURSES_KEY, JSON.stringify(ELECTIVE_COURSES));
            calculateTotals();
        });
        GRADES.forEach(grade => {
            const option = document.createElement("option");
            option.value = grade;
            option.textContent = grade;
            select.appendChild(option);
        });
        gradeCell.appendChild(select);
        // Load values for the course name and grade
        inputField.value = course.name;
        select.value = course.grade;
    });
   
}

function addVocationalCourseToTable(course, storageKey, courses) {
    const row = document.getElementById("vocationalsTable").insertRow();
    const courseName = row.insertCell()
    courseName.classList.add("name-column")
    courseName.textContent = course.name;
    const ospCell = row.insertCell();
    ospCell.classList.add("osp-column");
    ospCell.textContent = course.osp;
    const gradeCell = row.insertCell()
    gradeCell.classList.add("grade-column");
    gradeCell.appendChild(createGradeSelect(course, storageKey, courses));
}

function addVocationalElectiveToTable(course, storageKey, courses) {
    const row = document.getElementById("vocationalsTable").insertRow();
    const nameCell = row.insertCell();
    nameCell.classList.add("name-column");
    const nameInput = document.createElement("input");
    nameInput.placeholder = "-";
    nameInput.value = course.name;
    nameInput.addEventListener("input", () => {
        course.name = nameInput.value;
        localStorage.setItem(storageKey, JSON.stringify(courses));
    });
    nameCell.appendChild(nameInput);

    const ospCell = row.insertCell();
    ospCell.classList.add("osp-column");
    const ospInput = document.createElement("input");
    ospInput.type = "number";
    ospInput.min = "0";
    ospInput.step = "0.5";
    ospInput.placeholder = "-";
    ospInput.value = course.osp;
    ospInput.addEventListener("input", () => {
        course.osp = ospInput.value;
        localStorage.setItem(storageKey, JSON.stringify(courses));
        calculateTotals();
    });
    ospCell.appendChild(ospInput);

    const gradeCell = row.insertCell();
    gradeCell.appendChild(createGradeSelect(course, storageKey, courses));
}

function populateVocationalsTable() {
    const noVocationInfoText = document.getElementById("noVocationSelected");
    const programSelect = document.getElementById("vocationalProgramSelect");
    const courseTable = document.getElementById("vocationalCourseTable");
    const savedProgram = localStorage.getItem(VOCATIONAL_PROGRAM_KEY);
    const initialProgram = VOCATIONAL_PROGRAMS[savedProgram] ? savedProgram : "";

    if (!initialProgram) {
        localStorage.removeItem(VOCATIONAL_PROGRAM_KEY);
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
            localStorage.setItem(VOCATIONAL_PROGRAM_KEY, programSelect.value);
        } else {
            localStorage.removeItem(VOCATIONAL_PROGRAM_KEY);
        }
        renderCourses(programSelect.value);
        calculateTotals();
    });

    renderCourses(initialProgram);
}

function configureResetButton() {
    const resetProgressButton = document.getElementById("resetProgressBtn");
    resetProgressButton.addEventListener("click", (e) => {
        if (confirm("Nollataanko kaikki kurssitiedot?")) {
            localStorage.removeItem(MANDATORY_COURSES_KEY);
            localStorage.removeItem(ELECTIVE_COURSES_KEY);
            localStorage.removeItem(VOCATIONAL_PROGRAM_KEY);
            localStorage.removeItem(NYO_MANDATORY_KEY);
            localStorage.removeItem(LAO_MANDATORY_KEY);
            localStorage.removeItem(NYO_ELECTIVE_KEY);
            localStorage.removeItem(LAO_ELECTIVE_KEY);
            calculateTotals();
            location.reload();
        }
    });
}
