function loadCourses(storageKey, defaults) {
    return JSON.parse(localStorage.getItem(storageKey)) ?? defaults;
}

function saveCourses(storageKey, courses) {
    localStorage.setItem(storageKey, JSON.stringify(courses));
}
