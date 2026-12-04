const STORAGE_KEYS = {
    mandatory: "ytoMandatory",
    elective: "ytoElective",
    vocationalProgram: "vocationalProgram",
    nyoMandatory: "nyoMandatory",
    nyoElective: "nyoElective",
    laoMandatory: "laoMandatory",
    laoElective: "laoElective",
    soteMandatory: "soteMandatory",
    soteElective: "soteElective",
    hikaMandatory: "hikaMandatory",
    hikaElective: "hikaElective"
};

const CATEGORY_COMMUNICATIONS = "communications";
const CATEGORY_SCIENCES = "sciences";
const CATEGORY_SOCIAL_STUDIES = "social_studies";
const GRADES = ["", "Palautettu", "Valmis", "T1", "T2", "H3", "H4", "K5"];

function createCourse(name, id, osp, category) {
    return category
        ? { name, id, grade: "", category, osp }
        : { name, id, grade: "", osp };
}

function createCourses(category, definitions) {
    return definitions.map(([name, id, osp]) => createCourse(name, id, osp, category));
}

function createElectives(idPrefix, names, osp = "") {
    return names.map((name, index) => createCourse(name, `${idPrefix}${index + 1}`, osp));
}

function createVocationalProgram(label, courses, storageKey, electives, electiveStorageKey) {
    return {
        label,
        courses,
        storageKey,
        electives,
        electiveStorageKey
    };
}

const HIKA_MANDATORY = loadCourses(STORAGE_KEYS.hikaMandatory, [
    createCourse("Asiakaspalvelu ja myyntityö", "hika1", 10),
    createCourse("Yrittäjämäinen toiminta", "hika2", 10)
]);

const SOTE_MANDATORY = loadCourses(STORAGE_KEYS.soteMandatory, [
    createCourse("Asiakkaan kohtaaminen ja ohjaaminen", "sote1", 20),
    createCourse("Hyvinvoinnin ja toimintakyvyn edistäminen", "sote2", 25),
    createCourse("Lääkehoito lähihoitajan vastuualueella", "sote3", 10)
]);

const NYO_MANDATORY = loadCourses(STORAGE_KEYS.nyoMandatory, [
    createCourse("Ammatillinen kohtaaminen kasvatus- ja ohjausalalla", "nyo1", 20),
    createCourse("Yksilön, ryhmän ja yhteisön ohjaaminen", "nyo2", 35),
    createCourse("Nuoren kasvun ja hyvinvoinnin edistäminen", "nyo3", 30),
    createCourse("Osallisuuden tukeminen ja sosiaalinen vahvistaminen", "nyo4", 30)
]);

const LAO_MANDATORY = loadCourses(STORAGE_KEYS.laoMandatory, [
    createCourse("Ammatillinen kohtaaminen kasvatus- ja ohjausalalla", "lao1", 20),
    createCourse("Lapsen kasvun, hyvinvoinnin ja oppimisen edistäminen", "lao2", 40),
    createCourse("Varhaiskasvatuksen pedagogisen toiminnan toteuttaminen", "lao3", 35),
    createCourse("Perheiden kanssa toimiminen ja monialainen yhteistyö", "lao4", 20)
]);

const NYO_ELECTIVES = loadCourses(
    STORAGE_KEYS.nyoElective,
    createElectives("nyoElective", ["", ""])
);

const LAO_ELECTIVES = loadCourses(
    STORAGE_KEYS.laoElective,
    createElectives("laoElective", ["", "", ""])
);

const SOTE_ELECTIVES = loadCourses(
    STORAGE_KEYS.soteElective,
    createElectives("soteElective", ["Osaamisalakohtaiset pakolliset (60-75 osp)", "", ""])
);

const HIKA_ELECTIVES = loadCourses(
    STORAGE_KEYS.hikaElective,
    createElectives("hikaElective", ["", "", "", "", ""])
);

const VOCATIONAL_PROGRAMS = {
    nyo: createVocationalProgram(
        "Nuoriso- ja yhteisöohjaaja",
        NYO_MANDATORY,
        STORAGE_KEYS.nyoMandatory,
        NYO_ELECTIVES,
        STORAGE_KEYS.nyoElective
    ),
    lao: createVocationalProgram(
        "Lastenohjaaja",
        LAO_MANDATORY,
        STORAGE_KEYS.laoMandatory,
        LAO_ELECTIVES,
        STORAGE_KEYS.laoElective
    ),
    sote: createVocationalProgram(
        "Lähihoitaja",
        SOTE_MANDATORY,
        STORAGE_KEYS.soteMandatory,
        SOTE_ELECTIVES,
        STORAGE_KEYS.soteElective
    ),
    hika: createVocationalProgram(
        "Hius- ja kauneusala",
        HIKA_MANDATORY,
        STORAGE_KEYS.hikaMandatory,
        HIKA_ELECTIVES,
        STORAGE_KEYS.hikaElective
    )
};

const MANDATORY_COURSES = loadCourses(STORAGE_KEYS.mandatory, [
    ...createCourses(CATEGORY_SCIENCES, [
        ["Fysiikka", "fy", 1],
        ["Kemia", "ke", 1],
        ["MA1: Peruslaskutoimitukset", "ma1", 1],
        ["MA2: Geometria", "ma2", 1],
        ["MA3: Yhtälöt ja prosenttilaskenta", "ma3", 1],
        ["MA4: Talous ja tilastot", "ma4", 1]
    ]),
    ...createCourses(CATEGORY_COMMUNICATIONS, [
        ["Digi 1", "digi1", 1],
        ["Digi 2", "digi2", 1],
        ["Englanti 1", "en1", 1.5],
        ["Englanti 2", "en2", 1.5],
        ["Ruotsi", "ru", 1],
        ["Taide ja luova ilmaisu", "tli", 1],
        ["Äidinkieli 1 / S2 1", "ai1", 2],
        ["Äidinkieli 2 / S2 2", "ai2", 2]
    ]),
    ...createCourses(CATEGORY_SOCIAL_STUDIES, [
        ["Yhteiskunnassa ja kansalaisena toimiminen", "yht1", 2],
        ["Työelämässä toimiminen", "yht2", 2],
        ["Opiskelu- ja urasuunnitteluvalmiudet", "yht3", 1],
        ["Yrittäjyys ja yrittäjämäinen toiminta", "yht4", 1],
        ["Liikunta ja terveystieto sekä työkyvyn ja hyvinvoinnin edistäminen", "yht5", 2],
        ["Kestävän kehityksen edistäminen", "yht6", 1]
    ])
]);

const ELECTIVE_COURSES = loadCourses(
    STORAGE_KEYS.elective,
    createElectives("elective", ["", "", "", "", "", ""], 1.5)
);
