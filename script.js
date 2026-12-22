
// ==========================================
// TMU EXAM HUB
// COURSE, YEAR AND PAPER SELECTION SYSTEM
// ==========================================


// 1. EXAMINATION PAPER DATABASE

const papers = [

    // INFORMATION TECHNOLOGY - YEAR 1

    {
        title: "fundamentals of Programming",
        code: "CIT 111",
        course: "Information Technology",
        studyYear: 1,
        semester: "Semester One",
        year: 2025,
        file: "papers/CIT-111-2025.pdf"
    },
    {
        title: "fundamentals of Programming",
        code: "CIT 111",
        course: "Information Technology",
        studyYear: 1,
        semester: "Semester One",
        year: 2026,
        file: "papers/CIT -111-2026.pdf"
    },
    {
        title: "Computer Applications",
        code: "CIT 109",
        course: "Information Technology",
        studyYear: 1,
        semester: "Semester one",
        year: 2025,
        file: "papers/CIT-109-2025.pdf"
    },
    {
       title: "Computer Applications",
        code: "CIT 109",
        course: "Information Technology",
        studyYear: 1,
        semester: "Semester one",
        year: 2026,
        file: "papers/CIT -109-2026.pdf"
    },
    {
       title: "fundamentals of IT",
        code: "CIT 107",
        course: "Information Technology",
        studyYear: 1,
        semester: "Semester one",
        year: 2024,
        file: "papers/CIT-107-2024.pdf"
    },
    { 
        title: "Fundamentals of IT",
        code: "CIT 107",
        course: "Information Technology",
        studyYear: 1,
        semester: "Semester one",
        year: 2026,
        file: "papers/CIT -107-2026.pdf"
    },
    {
        title: "Discrete structures",
        code: "CIT 101",
        course: "Information Technology",
        studyYear: 1,
        semester: "Semester one",
        year: 2025,
        file: "papers/CIT-101-2025.pdf"
    },
    {
        title: "Discrete structures",
        code: "CIT 101",
        course: "Information Technology",
        studyYear: 1,
        semester: "Semester one",
        year: 2026,
        file: "papers/CIT-101-2026.pdf"
    },
    {
        title: "Electrical principals",
        code: "CIT 105",
        course: "Information Technology",
        studyYear: 1,
        semester: "Semester one",
        year: 2025,
        file: "papers/CIT-105-2025.pdf"
    },
    {
        title: "Electrical principals",
        code: "CIT 105",
        course: "Information Technology",
        studyYear: 1,
        semester: "Semester one",
        year: 2026,
        file: "papers/CIT -105-2026.pdf"
    },
    {
        title: "Mathematics for IT",
        code: "CIT 103",
        course: "Information Technology",
        studyYear: 1,
        semester: "Semester one",
        year: 2025,
        file: "papers/CIT-103-2025.pdf"
        
    },
    {
        title: "Communication skills",
        code: "AEN 105",
        course: "Information Technology",
        studyYear: 1,
        semester: "Semester one",
        year: 2026,
        file: "papers/AEN-105-2026.pdf"
        
    },
    

    // INFORMATION TECHNOLOGY - YEAR 2


    // INFORMATION TECHNOLOGY - YEAR 3

    
      
    // INFORMATION TECHNOLOGY - YEAR 4



    // COMPUTER SCIENCE - YEAR 1




    // AGRIBUSINESS - YEAR 1


    {
        title: "Principals farm animal prodution",
        code: "AAB 104",
        course: "Agribusiness management with IT",
        studyYear: 1,
        semester: "Semester one",
        year: 2026,
        file: "papers/AAB-104-2026.pdf"
        
    },

     //EDUCATION(SCIENCE) - YEAR 1
 
    {
        title: "Plant structure and function",
        code: "SBT 101",
        course: "Education(science) with IT",
        studyYear: 1,
        semester: "Semester one",
        year: 2024,
        file: "papers/SBT-101-2024.pdf"
    },




    //Education(special needs) with IT - YEAR 1

    {
        title: "Map reading and photo interpretation",
        code: "NGE 102",
        course: "Education(special needs) with IT",
        studyYear: 1,
        semester: "Semester one",
        year: 2024,
        file: "papers/NGE-102-2024.pdf"
    },
 
    {
        title: "Introduction to the study of language and linguistics",
        code: "AKI 101",
        course: "Education(special needs) with IT",
        studyYear: 1,
        semester: "Semester one",
        year: 2024,
        file: "papers/AKI-101-2024.pdf"
    },

    {
        title: "Introduction to linguistic theory",
        code: "AKI 104",
        course: "Education(special needs) with IT",
        studyYear: 1,
        semester: "Semester two",
        year: 2024,
        file: "papers/AKI-104-2024.pdf"
    },
 
    {
        title: "Introduction to kiswahili literature",
        code: "AKI 102",
        course: "Education(special needs) with IT",
        studyYear: 1,
        semester: "Semester two",
        year: 2024,
        file: "papers/AKI-102-2024.pdf"
    },

    {
        title: "Environmental education",
        code: "EMA 111",
        course: "Education(special needs) with IT",
        studyYear: 1,
        semester: "Semester two",
        year: 2024,
        file: "papers/EMA-111-2024.pdf"
    },

    {
        title: "History of education, sociology and comparative education",
        code: "EDF 111",
        course: "Education(special needs) with IT",
        studyYear: 1,
        semester: "Semester two",
        year: 2024,
        file: "papers/EDF-111-2024.pdf"
    },

   {
        title: "Spacial organisation",
        code: "NGE 105",
        course: "Education(special needs) with IT",
        studyYear: 1,
        semester: "Semester two",
        year: 2024,
        file: "papers/NGE-105-2024.pdf"
    },

  

//Education(special needs) with IT - YEAR 2


    {
        title: "Oral literature 1",
        code: "AKI 202",
        course: "Education(special needs) with IT",
        studyYear: 2,
        semester: "Semester one",
        year: 2026,
        file: "papers/AKI-202-2026.pdf"
    },

    {
        title: "Oral literature 1",
        code: "AKI 202",
        course: "Education(special needs) with IT",
        studyYear: 2,
        semester: "Semester one",
        year: 2025,
        file: "papers/AKI-202-2025 (1).pdf"
    },

    {
        title: "Theory and standardization of kiswahili",
        code: "AKI 201",
        course: "Education(special needs) with IT",
        studyYear: 2,
        semester: "Semester one",
        year: 2025,
        file: "papers/AKI-201-2025.pdf"
    },


    {
        title: "introduction to learners with deafblindness and cerebral palsy",
        code: "ESE 209",
        course: "Education(special needs) with IT",
        studyYear: 2,
        semester: "Semester one",
        year: 2024,
        file: "papers/ESE-209-2024.pdf"
    },

    {
        title: "Geographic thought",
        code: "NGE 201",
        course: "Education(special needs) with IT",
        studyYear: 2,
        semester: "Semester one",
        year: 2025,
        file: "papers/NGE-201-2025.pdf"
    },

    {
        title: "Philosophy of education",
        code: "EDF 210",
        course: "Education(special needs) with IT",
        studyYear: 2,
        semester: "Semester one",
        year: 2025,
        file: "papers/EDF-210-2025.pdf"
    },


    {
        title: "Kiswhili poetry",
        code: "AKI 204",
        course: "Education(special needs) with IT",
        studyYear: 2,
        semester: "Semester two",
        year: 2025,
        file: "papers/AKI-204-2025.pdf"
    },
    {
        title: "Children literature",
        code: "AKI 212",
        course: "Education(special needs) with IT",
        studyYear: 2,
        semester: "Semester two",
        year: 2025,
        file: "papers/AKI-212-2025.pdf"
    },

   {
        title: "Agricultural geography",
        code: "NGE 205",
        course: "Education(special needs) with IT",
        studyYear: 2,
        semester: "Semester two",
        year: 2025,
        file: "papers/NGE-205-2025.pdf"
    },

   {
        title: "Geomorphology",
        code: "NGE 208",
        course: "Education(special needs) with IT",
        studyYear: 2,
        semester: "Semester two",
        year: 2025,
        file: "papers/NGE-208-2025.pdf"
    },

    {
        title: "English braille",
        code: "ESE 212",
        course: "Education(special needs) with IT",
        studyYear: 2,
        semester: "Semester two",
        year: 2025,
        file: "papers/ESE-212-2025.pdf"
    },

    {
        title: "Education media and resources",
        code: "ECT 211",
        course: "Education(special needs) with IT",
        studyYear: 2,
        semester: "Semester two",
        year: 2025,
        file: "papers/ECT-211-2025.pdf"
    },


   {
        title: "Curriculum development",
        code: "ECT 212",
        course: "Education(special needs) with IT",
        studyYear: 2,
        semester: "Semester two",
        year: 2025,
        file: "papers/ECT-212-2025.pdf"
    },


//Education(special needs) with IT - YEAR 3

    {
        title: "Goegraphy of kenya",
        code: "NGE 303",
        course: "Education(special needs) with IT",
        studyYear: 3,
        semester: "Semester one",
        year: 2026,
        file: "papers/NGE-303-2026.pdf"
    },

   {
        title: "Quantitative methods in geography",
        code: "NGE 301",
        course: "Education(special needs) with IT",
        studyYear: 3,
        semester: "Semester one",
        year: 2026,
        file: "papers/NGE-301-2026.pdf"
    },

    {
        title: "Research methodology and fieldwork",
        code: "NGE 317",
        course: "Education(special needs) with IT",
        studyYear: 3,
        semester: "Semester two",
        year: 2024,
        file: "papers/NGE-317-2024.pdf"
    },

    {
        title: "Research methodology and fieldwork",
        code: "NGE 310",
        course: "Education(special needs) with IT",
        studyYear: 3,
        semester: "Semester two",
        year: 2024,
        file: "papers/NGE-310-2024.pdf"
    },

    {
        title: "Special methods of teaching the visually impaired",
        code: "ECT 331",
        course: "Education(special needs) with IT",
        studyYear: 3,
        semester: "Semester one",
        year: 2026,
        file: "papers/ECT-331-2026.pdf"
    },

    {
        title: "Subject methods of teaching kiswahili",
        code: "ECT 316",
        course: "Education(special needs) with IT",
        studyYear: 3,
        semester: "Semester one",
        year: 2026,
        file: "papers/ECT-316-2026.pdf"
    },

    {
        title: "Kiswahili, mathematics and music braille",
        code: "ESE 321",
        course: "Education(special needs) with IT",
        studyYear: 3,
        semester: "Semester one",
        year: 2026,
        file: "papers/ESE-321-2026.pdf"
    },

    {
        title: "Literary theory and analysis in kiswahili",
        code: "AKI 303",
        course: "Education(special needs) with IT",
        studyYear: 3,
        semester: "Semester one",
        year: 2026,
        file: "papers/AKI-303-2026.pdf"
    },


//Education(special needs) with IT - YEAR 4

   {
        title: "Educational administration",
        code: "EMA 411",
        course: "Education(special needs) with IT",
        studyYear: 4,
        semester: "Semester one",
        year: 2025,
        file: "papers/EMA-411-2025.pdf"
    },

    {
        title: "Educational administration",
        code: "EPY 410",
        course: "Education(special needs) with IT",
        studyYear: 4,
        semester: "Semester one",
        year: 2025,
        file: "papers/EPY-410-2025.pdf"
    },

    {
        title: "Human behaviour learning guidance and counselling",
        code: "EPY 412",
        course: "Education(special needs) with IT",
        studyYear: 4,
        semester: "Semester two",
        year: 2025,
        file: "papers/EPY-412-2025.pdf"
    },

   {
        title: "Environmental impact assessment and audit",
        code: "NGE 408",
        course: "Education(special needs) with IT",
        studyYear: 4,
        semester: "Semester one",
        year: 2025,
        file: "papers/NGE-408-2025.pdf"
    },

    {
        title: "Arid and semi arid land resources management",
        code: "NGE 404",
        course: "Education(special needs) with IT",
        studyYear: 4,
        semester: "Semester one",
        year: 2025,
        file: "papers/NGE-404-2025.pdf"
    },

    {
        title: "Arban geography",
        code: "NGE 411",
        course: "Education(special needs) with IT",
        studyYear: 4,
        semester: "Semester two",
        year: 2025,
        file: "papers/NGE-411-2025.pdf",
    },

   {
        title: "Geography of Africa",
        code: "NGE 414",
        course: "Education(special needs) with IT",
        studyYear: 4,
        semester: "Semester two",
        year: 2025,
        file: "papers/NGE-414-2025.pdf"
    },







];   

// 2. GET HTML ELEMENTS

const courseCards =
    document.querySelectorAll(".course-card");

const yearSection =
    document.getElementById("yearSection");

const papersSection =
    document.getElementById("papersSection");

const selectedCourseTitle =
    document.getElementById("selectedCourseTitle");

const selectedYearTitle =
    document.getElementById("selectedYearTitle");

const yearContainer =
    document.getElementById("yearContainer");

const papersContainer =
    document.getElementById("papersContainer");

const searchInput =
    document.getElementById("searchInput");

const semesterFilter =
    document.getElementById("semesterFilter");

const resultsCount =
    document.getElementById("resultsCount");

const noResults =
    document.getElementById("noResults");

const backToCourses =
    document.getElementById("backToCourses");

const backToYears =
    document.getElementById("backToYears");


// 3. STORE THE STUDENT'S SELECTION

let selectedCourse = "";

let selectedStudyYear = 0;


// 4. SELECT A COURSE

courseCards.forEach(card => {

    card.addEventListener("click", () => {

        selectedCourse = card.dataset.course;

        selectedCourseTitle.textContent = selectedCourse;

        // Hide course section
        document.getElementById("courses").hidden = true;

        // Hide papers section
        papersSection.hidden = true;

        // Show year selection
        yearSection.hidden = false;

        // Display the four years
        displayYears();

        // Move to year section
        yearSection.scrollIntoView({
            behavior: "smooth"
        });

    });

});


// 5. DISPLAY FOUR YEARS

function displayYears() {

    yearContainer.innerHTML = "";

    const studyYears = [
        { number: 1, name: "First Year" },
        { number: 2, name: "Second Year" },
        { number: 3, name: "Third Year" },
        { number: 4, name: "Fourth Year" }
    ];


    studyYears.forEach(year => {

        const card = document.createElement("button");

        card.className = "year-card";

        card.innerHTML = `

            <span>${String(year.number).padStart(2, "0")}</span>

            <h3>${year.name}</h3>

            <p>View examination papers</p>

        `;


        // When a student selects a year

        card.addEventListener("click", () => {

            selectYear(year.number, year.name);

        });


        yearContainer.appendChild(card);

    });

}


// 6. SELECT A YEAR

function selectYear(number, name) {

    selectedStudyYear = number;

    selectedYearTitle.textContent =
        selectedCourse + " - " + name;


    // Hide year selection

    yearSection.hidden = true;


    // Show examination papers

    papersSection.hidden = false;


    // Clear previous search and filters

    searchInput.value = "";

    semesterFilter.value = "all";


    // Display the papers

    filterPapers();


    papersSection.scrollIntoView({
        behavior: "smooth"
    });

}


// 7. DISPLAY EXAMINATION PAPERS

function displayPapers(paperList) {

    papersContainer.innerHTML = "";

    resultsCount.textContent =
        "Found " + paperList.length + " examination paper(s)";


    if (paperList.length === 0) {

        noResults.hidden = false;

        return;

    }

    noResults.hidden = true;


    paperList.forEach(paper => {

        const card = document.createElement("div");

        card.className = "paper-card";

        card.innerHTML = `

            <h3>${paper.title}</h3>

            <div class="paper-info">

                <p><strong>Unit Code:</strong> ${paper.code}</p>

                <p><strong>Semester:</strong> ${paper.semester}</p>

                <p><strong>Examination Year:</strong> ${paper.year}</p>

            </div>

            <a
                href="${paper.file}"
                class="download-button"
                download
            >

                Download PDF

            </a>

        `;

        papersContainer.appendChild(card);

    });

}


// 8. SEARCH AND FILTER PAPERS

function filterPapers() {

    const searchTerm =
        searchInput.value.toLowerCase().trim();

    const selectedSemester =
        semesterFilter.value;


    const filteredPapers = papers.filter(paper => {

        // Match the selected course

        const matchesCourse =
            paper.course === selectedCourse;


        // Match the selected year of study

        const matchesStudyYear =
            paper.studyYear === selectedStudyYear;


        // Search unit name or code

        const matchesSearch =
            paper.title.toLowerCase().includes(searchTerm) ||
            paper.code.toLowerCase().includes(searchTerm);


        // Match semester

        const matchesSemester =
            selectedSemester === "all" ||
            paper.semester === selectedSemester;


        return matchesCourse &&
               matchesStudyYear &&
               matchesSearch &&
               matchesSemester;

    });


    displayPapers(filteredPapers);

}


// 9. SEARCH WHILE TYPING

searchInput.addEventListener("input", filterPapers);


// 10. FILTER BY SEMESTER

semesterFilter.addEventListener("change", filterPapers);


// 11. GO BACK TO COURSES

backToCourses.addEventListener("click", () => {

    yearSection.hidden = true;

    papersSection.hidden = true;

    document.getElementById("courses").hidden = false;

    document.getElementById("courses").scrollIntoView({
        behavior: "smooth"
    });

});


// 12. GO BACK TO YEARS

backToYears.addEventListener("click", () => {

    papersSection.hidden = true;

    yearSection.hidden = false;

    yearSection.scrollIntoView({
        behavior: "smooth"
    });

});


// 13. MOBILE NAVIGATION

const menuToggle =
    document.getElementById("menuToggle");

const mainNav =
    document.getElementById("mainNav");

if (menuToggle && mainNav) {

    menuToggle.addEventListener("click", () => {

        const isOpen =
            mainNav.classList.toggle("open");

        menuToggle.setAttribute(
            "aria-expanded",
            isOpen ? "true" : "false"
        );

    });


    mainNav.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            mainNav.classList.remove("open");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

        });

    });

}

