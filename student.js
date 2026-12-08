
const students = [
  {
    "id": 1,
    "studentName": "Alice Smith",
    "majors": "Computer Science",
    "enrollmentYear": 2025,
    "email": "alicesmith@gmail.com",
    "age": 22
  },
  {
    "id": 2,
    "studentName": "Bob Johnson",
    "majors": "Electrical Engineering",
    "enrollmentYear": 2025,
    "email": "bobjohnson@gmail.com",
    "age": 21
  },
  {
    "id": 3,
    "studentName": "Charlie Brown",
    "majors": "Biology",
    "enrollmentYear": 2024,
    "email": "charliebrown@gmail.com",
    "age": 20
  },
  {
    "id": 4,
    "studentName": "Diana Miller",
    "majors": "Psychology",
    "enrollmentYear": 2026,
    "email": "dianamiller@gmail.com",
    "age": 23
  },
  {
    "id": 5,
    "studentName": "Ethan Davis",
    "majors": "History",
    "enrollmentYear": 2023,
    "email": "ethandavis@gmail.com",
    "age": 24
  },
  {
    "id": 6,
    "studentName": "Fiona Wilson",
    "majors": "English Literature",
    "enrollmentYear": 2025,
    "email": "fionawilson@gmail.com",
    "age": 22
  },
  {
    "id": 7,
    "studentName": "George Moore",
    "majors": "Physics",
    "enrollmentYear": 2024,
    "email": "georgemoore@gmail.com",
    "age": 21
  },
  {
    "id": 8,
    "studentName": "Hannah Taylor",
    "majors": "Chemistry",
    "enrollmentYear": 2026,
    "email": "hannahtaylor@gmail.com",
    "age": 20
  },
  {
    "id": 9,
    "studentName": "Ian Jackson",
    "majors": "Sociology",
    "enrollmentYear": 2023,
    "email": "ianjackson@gmail.com",
    "age": 23
  },
  {
    "id": 10,
    "studentName": "Jasmine White",
    "majors": "Art History",
    "enrollmentYear": 2025,
    "email": "jasminewhite@gmail.com",
    "age": 22
  },
  {
    "id": 11,
    "studentName": "Kevin Harris",
    "majors": "Computer Science",
    "enrollmentYear": 2024,
    "email": "kevinharris@gmail.com",
    "age": 21
  },
  {
    "id": 12,
    "studentName": "Laura Clark",
    "majors": "Electrical Engineering",
    "enrollmentYear": 2026,
    "email": "lauraclark@gmail.com",
    "age": 20
  },
  {
    "id": 13,
    "studentName": "Michael Lewis",
    "majors": "Biology",
    "enrollmentYear": 2023,
    "email": "michaellewis@gmail.com",
    "age": 24
  },
  {
    "id": 14,
    "studentName": "Nina Young",
    "majors": "Psychology",
    "enrollmentYear": 2025,
    "email": "ninayoung@gmail.com",
    "age": 22
  },
  {
    "id": 15,
    "studentName": "Oscar King",
    "majors": "History",
    "enrollmentYear": 2024,
    "email": "oscarking@gmail.com",
    "age": 21
  },
  {
    "id": 16,
    "studentName": "Paula Scott",
    "majors": "English Literature",
    "enrollmentYear": 2026,
    "email": "paulascott@gmail.com",
    "age": 20
  },
  {
    "id": 17,
    "studentName": "Quinn Adams",
    "majors": "Physics",
    "enrollmentYear": 2023,
    "email": "quinnadams@gmail.com",
    "age": 23
  },
  {
    "id": 18,
    "studentName": "Rachel Baker",
    "majors": "Chemistry",
    "enrollmentYear": 2025,
    "email": "rachelbaker@gmail.com",
    "age": 22
  },
  {
    "id": 19,
    "studentName": "Sam Carter",
    "majors": "Sociology",
    "enrollmentYear": 2024,
    "email": "samcarter@gmail.com",
    "age": 21
  },
  {
    "id": 20,
    "studentName": "Tina Parker",
    "majors": "Art History",
    "enrollmentYear": 2026,
    "email": "tinaparker@gmail.com",
    "age": 20
  },
  {
    "id": 21,
    "studentName": "Ulysses Turner",
    "majors": "Computer Science",
    "enrollmentYear": 2023,
    "email": "ulyssesturner@gmail.com",
    "age": 24
  },
  {
    "id": 22,
    "studentName": "Victoria Hall",
    "majors": "Electrical Engineering",
    "enrollmentYear": 2025,
    "email": "victoriahall@gmail.com",
    "age": 22
  },
  {
    "id": 23,
    "studentName": "William Murphy",
    "majors": "Biology",
    "enrollmentYear": 2024,
    "email": "williammurphy@gmail.com",
    "age": 21
  },
  {
    "id": 24,
    "studentName": "Xena Ramirez",
    "majors": "Psychology",
    "enrollmentYear": 2026,
    "email": "xenaramirez@gmail.com",
    "age": 20
  },
  {
    "id": 25,
    "studentName": "Yara Hernandez",
    "majors": "History",
    "enrollmentYear": 2023,
    "email": "yarahernandez@gmail.com",
    "age": 23
  },
  {
    "id": 26,
    "studentName": "Zane Perez",
    "majors": "English Literature",
    "enrollmentYear": 2025,
    "email": "zaneperez@gmail.com",
    "age": 22
  },
  {
    "id": 27,
    "studentName": "Ava Jones",
    "majors": "Physics",
    "enrollmentYear": 2024,
    "email": "avajones@gmail.com",
    "age": 21
  },
  {
    "id": 28,
    "studentName": "Ben Wright",
    "majors": "Chemistry",
    "enrollmentYear": 2026,
    "email": "benwright@gmail.com",
    "age": 20
  },
  {
    "id": 29,
    "studentName": "Chloe Green",
    "majors": "Sociology",
    "enrollmentYear": 2023,
    "email": "chloegreen@gmail.com",
    "age": 24
  },
  {
    "id": 30,
    "studentName": "Daniel Hall",
    "majors": "Art History",
    "enrollmentYear": 2025,
    "email": "danielhall@gmail.com",
    "age": 22
  },
  {
    "id": 31,
    "studentName": "Emily King",
    "majors": "Computer Science",
    "enrollmentYear": 2024,
    "email": "emilyking@gmail.com",
    "age": 21
  },
  {
    "id": 32,
    "studentName": "Frank Miller",
    "majors": "Electrical Engineering",
    "enrollmentYear": 2026,
    "email": "frankmiller@gmail.com",
    "age": 20
  },
  {
    "id": 33,
    "studentName": "Grace Davis",
    "majors": "Biology",
    "enrollmentYear": 2023,
    "email": "gracedavis@gmail.com",
    "age": 23
  },
  {
    "id": 34,
    "studentName": "Henry Wilson",
    "majors": "Psychology",
    "enrollmentYear": 2025,
    "email": "henrywilson@gmail.com",
    "age": 22
  },
  {
    "id": 35,
    "studentName": "Isabella Moore",
    "majors": "History",
    "enrollmentYear": 2024,
    "email": "isabellamoore@gmail.com",
    "age": 21
  },
  {
    "id": 36,
    "studentName": "Jack Taylor",
    "majors": "English Literature",
    "enrollmentYear": 2026,
    "email": "jacktaylor@gmail.com",
    "age": 20
  },
  {
    "id": 37,
    "studentName": "Katherine Jackson",
    "majors": "Physics",
    "enrollmentYear": 2023,
    "email": "katherinejackson@gmail.com",
    "age": 24
  },
  {
    "id": 38,
    "studentName": "Leo White",
    "majors": "Chemistry",
    "enrollmentYear": 2025,
    "email": "leowhite@gmail.com",
    "age": 22
  },
  {
    "id": 39,
    "studentName": "Mia Harris",
    "majors": "Sociology",
    "enrollmentYear": 2024,
    "email": "miaharris@gmail.com",
    "age": 21
  },
  {
    "id": 40,
    "studentName": "Noah Clark",
    "majors": "Art History",
    "enrollmentYear": 2026,
    "email": "noahclark@gmail.com",
    "age": 20
  },
  {
    "id": 41,
    "studentName": "Olivia Lewis",
    "majors": "Computer Science",
    "enrollmentYear": 2023,
    "email": "olivialewis@gmail.com",
    "age": 23
  },
  {
    "id": 42,
    "studentName": "Patrick Young",
    "majors": "Electrical Engineering",
    "enrollmentYear": 2025,
    "email": "patrickyoung@gmail.com",
    "age": 22
  },
  {
    "id": 43,
    "studentName": "Quincy King",
    "majors": "Biology",
    "enrollmentYear": 2024,
    "email": "quincyking@gmail.com",
    "age": 21
  },
  {
    "id": 44,
    "studentName": "Rose Scott",
    "majors": "Psychology",
    "enrollmentYear": 2026,
    "email": "rosescott@gmail.com",
    "age": 20
  },
  {
    "id": 45,
    "studentName": "Sebastian Adams",
    "majors": "History",
    "enrollmentYear": 2023,
    "email": "sebastianadams@gmail.com",
    "age": 24
  },
  {
    "id": 46,
    "studentName": "Taylor Baker",
    "majors": "English Literature",
    "enrollmentYear": 2025,
    "email": "taylorbaker@gmail.com",
    "age": 22
  },
  {
    "id": 47,
    "studentName": "Vincent Carter",
    "majors": "Physics",
    "enrollmentYear": 2024,
    "email": "vincentcarter@gmail.com",
    "age": 21
  },
  {
    "id": 48,
    "studentName": "Wendy Parker",
    "majors": "Chemistry",
    "enrollmentYear": 2026,
    "email": "wendyparker@gmail.com",
    "age": 20
  },
  {
    "id": 49,
    "studentName": "Xavier Turner",
    "majors": "Sociology",
    "enrollmentYear": 2023,
    "email": "xavierturner@gmail.com",
    "age": 23
  },
  {
    "id": 50,
    "studentName": "Yvonne Hall",
    "majors": "Art History",
    "enrollmentYear": 2025,
    "email": "yvonnehall@gmail.com",
    "age": 22
  },
  {
    "id": 51,
    "studentName": "Zack Murphy",
    "majors": "Computer Science",
    "enrollmentYear": 2024,
    "email": "zackmurphy@gmail.com",
    "age": 21
  },
  {
    "id": 52,
    "studentName": "Amy Ramirez",
    "majors": "Electrical Engineering",
    "enrollmentYear": 2026,
    "email": "amyramirez@gmail.com",
    "age": 20
  },
  {
    "id": 53,
    "studentName": "Brian Hernandez",
    "majors": "Biology",
    "enrollmentYear": 2023,
    "email": "brianhernandez@gmail.com",
    "age": 24
  },
  {
    "id": 54,
    "studentName": "Catherine Perez",
    "majors": "Psychology",
    "enrollmentYear": 2025,
    "email": "catherineperez@gmail.com",
    "age": 22
  },
  {
    "id": 55,
    "studentName": "David Jones",
    "majors": "History",
    "enrollmentYear": 2024,
    "email": "davidjones@gmail.com",
    "age": 21
  },
  {
    "id": 56,
    "studentName": "Elizabeth Wright",
    "majors": "English Literature",
    "enrollmentYear": 2026,
    "email": "elizabethwright@gmail.com",
    "age": 20
  },
  {
    "id": 57,
    "studentName": "Frank Green",
    "majors": "Physics",
    "enrollmentYear": 2023,
    "email": "frankgreen@gmail.com",
    "age": 23
  },
  {
    "id": 58,
    "studentName": "Gabriella Hall",
    "majors": "Chemistry",
    "enrollmentYear": 2025,
    "email": "gabriellahall@gmail.com",
    "age": 22
  },
  {
    "id": 59,
    "studentName": "Harry King",
    "majors": "Sociology",
    "enrollmentYear": 2024,
    "email": "harryking@gmail.com",
    "age": 21
  },
  {
    "id": 60,
    "studentName": "Isla Miller",
    "majors": "Art History",
    "enrollmentYear": 2026,
    "email": "islamiller@gmail.com",
    "age": 20
  },
  {
    "id": 61,
    "studentName": "Jacob Davis",
    "majors": "Computer Science",
    "enrollmentYear": 2023,
    "email": "jacobdavis@gmail.com",
    "age": 24
  },
  {
    "id": 62,
    "studentName": "Kylie Wilson",
    "majors": "Electrical Engineering",
    "enrollmentYear": 2025,
    "email": "kyliewilson@gmail.com",
    "age": 22
  },
  {
    "id": 63,
    "studentName": "Liam Moore",
    "majors": "Biology",
    "enrollmentYear": 2024,
    "email": "liammoore@gmail.com",
    "age": 21
  },
  {
    "id": 64,
    "studentName": "Madison Taylor",
    "majors": "Psychology",
    "enrollmentYear": 2026,
    "email": "madisontaylor@gmail.com",
    "age": 20
  },
  {
    "id": 65,
    "studentName": "Nathan Jackson",
    "majors": "History",
    "enrollmentYear": 2023,
    "email": "nathanajackson@gmail.com",
    "age": 23
  },
  {
    "id": 66,
    "studentName": "Olivia White",
    "majors": "English Literature",
    "enrollmentYear": 2025,
    "email": "oliviawhite@gmail.com",
    "age": 22
  },
  {
    "id": 67,
    "studentName": "Peter Harris",
    "majors": "Physics",
    "enrollmentYear": 2024,
    "email": "peterharris@gmail.com",
    "age": 21
  },
  {
    "id": 68,
    "studentName": "Quinn Clark",
    "majors": "Chemistry",
    "enrollmentYear": 2026,
    "email": "quinnclark@gmail.com",
    "age": 20
  },
  {
    "id": 69,
    "studentName": "Riley Lewis",
    "majors": "Sociology",
    "enrollmentYear": 2023,
    "email": "rileylewis@gmail.com",
    "age": 24
  },
  {
    "id": 70,
    "studentName": "Sophia Young",
    "majors": "Art History",
    "enrollmentYear": 2025,
    "email": "sophiaayoung@gmail.com",
    "age": 22
  },
  {
    "id": 71,
    "studentName": "Thomas King",
    "majors": "Computer Science",
    "enrollmentYear": 2024,
    "email": "thomasaking@gmail.com",
    "age": 21
  },
  {
    "id": 72,
    "studentName": "Ursula Scott",
    "majors": "Electrical Engineering",
    "enrollmentYear": 2026,
    "email": "ursulascott@gmail.com",
    "age": 20
  },
  {
    "id": 73,
    "studentName": "Victor Adams",
    "majors": "Biology",
    "enrollmentYear": 2023,
    "email": "victoradams@gmail.com",
    "age": 23
  },
  {
    "id": 74,
    "studentName": "Willow Baker",
    "majors": "Psychology",
    "enrollmentYear": 2025,
    "email": "willowbaker@gmail.com",
    "age": 22
  },
  {
    "id": 75,
    "studentName": "Xavier Carter",
    "majors": "History",
    "enrollmentYear": 2024,
    "email": "xaviercarter@gmail.com",
    "age": 21
  },
  {
    "id": 76,
    "studentName": "Yara Parker",
    "majors": "English Literature",
    "enrollmentYear": 2026,
    "email": "yaraparker@gmail.com",
    "age": 20
  },
  {
    "id": 77,
    "studentName": "Zane Turner",
    "majors": "Physics",
    "enrollmentYear": 2023,
    "email": "zaneturner@gmail.com",
    "age": 24
  },
  {
    "id": 78,
    "studentName": "Amber Hall",
    "majors": "Chemistry",
    "enrollmentYear": 2025,
    "email": "amberhall@gmail.com",
    "age": 22
  },
  {
    "id": 79,
    "studentName": "Brandon Murphy",
    "majors": "Sociology",
    "enrollmentYear": 2024,
    "email": "brandonmurphy@gmail.com",
    "age": 21
  },
  {
    "id": 80,
    "studentName": "Cassidy Ramirez",
    "majors": "Art History",
    "enrollmentYear": 2026,
    "email": "cassidyramirez@gmail.com",
    "age": 20
  },
  {
    "id": 81,
    "studentName": "Derek Hernandez",
    "majors": "Computer Science",
    "enrollmentYear": 2023,
    "email": "derekhernandez@gmail.com",
    "age": 23
  },
  {
    "id": 82,
    "studentName": "Elena Perez",
    "majors": "Electrical Engineering",
    "enrollmentYear": 2025,
    "email": "elenaperez@gmail.com",
    "age": 22
  },
  {
    "id": 83,
    "studentName": "Finn Jones",
    "majors": "Biology",
    "enrollmentYear": 2024,
    "email": "finnjones@gmail.com",
    "age": 21
  },
  {
    "id": 84,
    "studentName": "Genevieve Wright",
    "majors": "Psychology",
    "enrollmentYear": 2026,
    "email": "genevievewright@gmail.com",
    "age": 20
  },
  {
    "id": 85,
    "studentName": "Henry Green",
    "majors": "History",
    "enrollmentYear": 2023,
    "email": "henrygreen@gmail.com",
    "age": 24
  },
  {
    "id": 86,
    "studentName": "Iris Hall",
    "majors": "English Literature",
    "enrollmentYear": 2025,
    "email": "irishall@gmail.com",
    "age": 22
  },
  {
    "id": 87,
    "studentName": "James King",
    "majors": "Physics",
    "enrollmentYear": 2024,
    "email": "jamesking@gmail.com",
    "age": 21
  },
  {
    "id": 88,
    "studentName": "Kayla Miller",
    "majors": "Chemistry",
    "enrollmentYear": 2026,
    "email": "kaylamiller@gmail.com",
    "age": 20
  },
  {
    "id": 89,
    "studentName": "Liam Davis",
    "majors": "Sociology",
    "enrollmentYear": 2023,
    "email": "liamdavis@gmail.com",
    "age": 23
  },
  {
    "id": 90,
    "studentName": "Morgan Wilson",
    "majors": "Art History",
    "enrollmentYear": 2025,
    "email": "morganwilson@gmail.com",
    "age": 22
  },
  {
    "id": 91,
    "studentName": "Natalie Moore",
    "majors": "Computer Science",
    "enrollmentYear": 2024,
    "email": "nataliemoore@gmail.com",
    "age": 21
  },
  {
    "id": 92,
    "studentName": "Owen Taylor",
    "majors": "Electrical Engineering",
    "enrollmentYear": 2026,
    "email": "owentaylor@gmail.com",
    "age": 20
  },
  {
    "id": 93,
    "studentName": "Paige Jackson",
    "majors": "Biology",
    "enrollmentYear": 2023,
    "email": "paigejackson@gmail.com",
    "age": 24
  },
  {
    "id": 94,
    "studentName": "Ryan White",
    "majors": "Psychology",
    "enrollmentYear": 2025,
    "email": "ryanwhite@gmail.com",
    "age": 22
  },
  {
    "id": 95,
    "studentName": "Sara Harris",
    "majors": "History",
    "enrollmentYear": 2024,
    "email": "saraharris@gmail.com",
    "age": 21
  },
  {
    "id": 96,
    "studentName": "Trevor Clark",
    "majors": "English Literature",
    "enrollmentYear": 2026,
    "email": "trevorclark@gmail.com",
    "age": 20
  },
  {
    "id": 97,
    "studentName": "Vanessa Lewis",
    "majors": "Physics",
    "enrollmentYear": 2023,
    "email": "vanessalewis@gmail.com",
    "age": 23
  },
  {
    "id": 98,
    "studentName": "Wyatt Young",
    "majors": "Chemistry",
    "enrollmentYear": 2025,
    "email": "wyattyoung@gmail.com",
    "age": 22
  },
  {
    "id": 99,
    "studentName": "Zoe King",
    "majors": "Sociology",
    "enrollmentYear": 2024,
    "email": "zoeking@gmail.com",
    "age": 21
  },
  {
    "id": 100,
    "studentName": "Adam Scott",
    "majors": "Art History",
    "enrollmentYear": 2026,
    "email": "adamscott@gmail.com",
    "age": 20
  }
];
// with this If Statment default data will be saved only one time otherwise 
// everytime we reload default data will replace all the data 
if(localStorage.getItem('studentsArray') == null){
  localStorage.setItem('studentsArray',JSON.stringify(students));
}

// function to show which button is now active
const secondHeaderButtons = document.querySelectorAll('.SHB'); //All three Second Header Buttons
secondHeaderButtons.forEach((button)=>{
    button.addEventListener('click',()=>{
        secondHeaderButtons.forEach((button)=>{
            button.classList.remove ('active');  // Remove active class from all three buttons
        });
        button.classList.add ('active');    // Add active class to the button
    })
})

const showInfoButton = document.querySelector('.SHB1') ; // SH(second header) First button to show info
const FirstBox = document.querySelector('.FirstBox');   // First Box that is connected to SH First button
const showFullListBtn = document.querySelector('.ShowFullList'); // this button will show full list of students data.
const firstBoxDiv2 = document.querySelector('.FirstBoxDiv2');// this box under First box will show full student list

// Connecting SH first button to First box
showInfoButton.addEventListener('click',()=>{
    FirstBox.style.display = 'block'; // make first box visible.
    SecondBox.style.display = 'none'; // If second box is visible make it hide
    thirdBox.style.display = 'none'; // If third Box is visible make it hide
})
//function to show full list of student data.
const majorFilter = document.querySelector('.majorFilter');// filter options 
showFullListBtn.addEventListener('click',()=>{
    firstBoxDiv2.style.display = 'block';  // show this box that will have full list of student data.
    firstBoxDiv3.style.display = 'none'; // hide this box that show  student Data after receiving Id.
    firstBoxDiv4.style.display = 'none'; // filter button div is hidden now.
    // this for loop receive student data one by one and print inside the specific box. 
    firstBoxDiv2.innerHTML = ''; // this will clear previous data;
    majorFilter.style.display = 'block';// filter options will appear
    // getting student data from local Storage
    let studentsArray = JSON.parse(localStorage.getItem('studentsArray')); 
    for(i=0; i < studentsArray.length; i++){
      // Commenting out the previous statment
      //let studentsData = students[i]; First student data received 
      let studentsData = studentsArray[i]; // Using local Storage Data
      generateStudentIdentityCard(studentsData,firstBoxDiv2);      
    }
})

// function to show student data after receiving student ID. 
let inputID = document.querySelector('.inputID'); // this input will receive id
const submitbtn = document.querySelector('.FirstBoxSubmitBtn'); // this is submit button to show student data
const firstBoxDiv3 = document.querySelector('.FirstBoxDiv3'); // this box will show the student data.
//this function will show student data after matching student id.
submitbtn.addEventListener('click',()=>{
    firstBoxDiv2.style.display = 'none'; // this other box is visible make it hide that container student full list
    firstBoxDiv3.style.display = 'block';// this box will appear to show the student data.
    firstBoxDiv4.style.display = 'none'; // filter data div is hidden now
    firstBoxDiv3.innerHTML =''; // to clear previous data 
    // this for loop will access student data one by one and try to match user input id to student id 
    // if it matches than we will show that student data.
    let studentsArray = JSON.parse(localStorage.getItem('studentsArray'));// local storage Array Data
    for(i=0; i< studentsArray.length; i++){
      //let studentsData = students[i];  first student data received 
      let studentsData = studentsArray[i]; // Using local Storage Data
      let studentID = studentsData.id; // from that student data we take student Id
      if (inputID.value == studentID){ // if every loop we will match the input id to student id 
            // if input id matches the student id that we will show the student data
                // this box will have all info related to student
              //let studentsData = students[i];  First studnet data received 
              let studentsData = studentsArray[i];  // local Storage Data using
              generateStudentIdentityCard(studentsData,firstBoxDiv3);
      }  
    }
})
// we have added new button that will filter "show full list button"
const firstBoxFilter = document.querySelector('.majorFilter');
const firstBoxDiv4 = document.querySelector('.FirstBoxDiv4');
firstBoxFilter.addEventListener('click',(e)=>{
  firstBoxDiv2.style.display = 'none';   // hide other div
  firstBoxDiv3.style.display = 'none';  // hide other divs
  firstBoxDiv4.style.display = 'block'; // this div will show filter data
  firstBoxDiv4.innerHTML = ''; // this will clear previous data 
  const selectedMajor= e.target.value;  // user input received
  for(i=0;i<students.length;i++){
    let studentsData = students[i]; // get student data to display in div
    if(selectedMajor === 'All'){ // generate all data
      generateStudentIdentityCard(studentsData,firstBoxDiv4);
    }
    else if(selectedMajor == studentsData.majors){ // generate only matching data
      generateStudentIdentityCard(studentsData,firstBoxDiv4);
    }
  } 
  
})
// creating a function to generate student identity card
function generateStudentIdentityCard(studentsData,ParentDiv){
   let studentInfoBox = document.createElement("div"); // div(box) created to store all student data
            studentInfoBox.className = 'studentIdentityCard'; // class added So we can add CSS to this box
            let SICHeader1 = document.createElement('p');
            SICHeader1.classList = 'SICHeading';
            SICHeader1.textContent = 'XZY University';
            let SICHeader2 = document.createElement('p');
            SICHeader2.className = 'SICHeading';
            SICHeader2.textContent = `Student Identity Card`
            // p element created to store and show student name 
            let SICPic = document.createElement('div');
            SICPic.className = 'SICPic';
            let studentFullName = document.createElement('p');
            studentFullName.textContent = `StudentName: ${studentsData.studentName}`;
            studentFullName.className = 'SICInfo';
            // p element created to store and show student id
            let studentId = document.createElement('p');
            studentId.textContent=`id: ${studentsData.id}`; 
            studentId.className = 'SICInfo';
            // p element created to store and show student majors
            let studentMajors = document.createElement('p');
            studentMajors.textContent = `Majors: ${studentsData.majors}`;
            studentMajors.className = 'SICInfo';
            // p element created to store and show student enrollment year.
            let studentEnrollmentYear = document.createElement('p');
            studentEnrollmentYear.textContent = `EnrollmentYear: ${studentsData.enrollmentYear}`;
            studentEnrollmentYear.className = 'SICInfo';
            // p element created to store and show student email
            let studentEmail = document.createElement('p');
            studentEmail.textContent = `Email : ${studentsData.email}`;
            studentEmail.className = 'SICInfo';
            // p element created to store and show student age
            let studentAge = document.createElement('p');
            studentAge.textContent = `age: ${studentsData.age}`;
            studentAge.className = 'SICInfo';
            // with the help to append child we can decide which is parent element and which is child element.
            
            
             ParentDiv.appendChild(studentInfoBox);
             studentInfoBox.appendChild(SICHeader1);
             studentInfoBox.appendChild(SICHeader2);
             studentInfoBox.appendChild(SICPic);
             studentInfoBox.appendChild(studentFullName);
             studentInfoBox.appendChild(studentId);
             studentInfoBox.appendChild(studentMajors);
             studentInfoBox.appendChild(studentEnrollmentYear);
             studentInfoBox.appendChild(studentEmail);   
             studentInfoBox.appendChild(studentAge);
}
// now we will add new student data 
const AddNewStudentBtn = document.querySelector('.SHB2'); // SH second button to add new student data
const SecondBox = document.querySelector('.SecondBox') // this second box will show form to add student data
const StudentIDInput = document.querySelector('.StudentIDInput'); // new student id
const StudentInputName = document.querySelector('.StudentInputName'); // this input will receive name from user
const StudentInputMajors = document.querySelector('.StudentInputMajors');// this input will receive major from user
const StudentInputEnrollmentYear = document.querySelector('.StudentInputEnrollmentYear');// for enrollment
const StudentInputEmail = document.querySelector('.StudentInputEmail');// for email
const StudentInputAge = document.querySelector('.StudentInputAge');// for age
const StudentInputSubmitBtn = document.querySelector('.StudentInputSubmitBtn');// submit button to data
// SH second button (add new student Btn) is connected to second box that have form to add new student data
// Getting Student Data from local storage
let studentsArray = JSON.parse(localStorage.getItem('studentsArray'));
AddNewStudentBtn.addEventListener('click',()=>{
    FirstBox.style.display = 'none'; // If First Box is visible make it hide.
    thirdBox.style.display = 'none'; // If Third Box is visible make it hide
    SecondBox.style.display = 'block';// Second Box is visible now.
    //StudentIDInput.value = students.length +1; new student will get ID from here.
    let studentsArray = JSON.parse(localStorage.getItem('studentsArray'));
    StudentIDInput.value = studentsArray.length+1;
});
// After filling form user will click the submit button to add new student data.
const firstPopUp = document.querySelector('.firstPopUp');

StudentInputSubmitBtn.addEventListener('click', ()=>{
  
    if(StudentInputName.value === ''){
      firstPopUp.textContent = 'Enter your Name';
      firstPopUp.style.display='block'
      setTimeout(() => {
        firstPopUp.style.display = 'none';
      }, 2000);
    }
    else if (isEmailRegistered(StudentInputEmail.value,students)){
      firstPopUp.textContent = 'Email already Registered';
      firstPopUp.style.display = 'block';
      setTimeout(() => {
        firstPopUp.style.display = 'none';
      }, (2000));
    }
    else{
            students.push({   // New Data will go inside student Array.
            id:StudentIDInput.value, // id for new student
            studentName:`${StudentInputName.value}`, // name for new student
            majors:`${StudentInputMajors.value}`, // major of new student
            enrollmentYear:`${StudentInputEnrollmentYear.value}`, // year of new student
            email:`${StudentInputEmail.value}`, // email of new student
                age:StudentInputAge.value // age of new student
            })
            localStorage.setItem('studentsArray',JSON.stringify(students)) // updating student data in localStorage
            firstPopUp.textContent = 'Registered successfully'
            firstPopUp.style.display='block'
            setTimeout(() => {
              firstPopUp.style.display = 'none';
            }, 2000);
            SecondBox.style.display = 'none';
          }
})
function isEmailRegistered(email,array){
  return array.some((student)=>{student.email === email})
}
// now we will edit student data
const editInfoBtn = document.querySelector('.SHB3');   // this is third Button(Edit Info) in Second Header.
const thirdBox = document.querySelector('.ThirdBox');  // Third Box that is for Edit Info Button
const thirdBoxDiv1Input =document.querySelector('.ThirdBoxDiv1Input');// User will give Id to edit info
const ThirdBoxDiv1SubmitBtn = document.querySelector('.ThirdBoxDiv1SubmitBtn');// after giving id user will use this submit button
const ThirdBoxDiv2 = document.querySelector('.ThirdBoxDiv2'); // this box will show saved student data
const ThirdBoxIDInput = document.querySelector('.ThirdBoxIDInput'); // user will give id to edit info
const ThirdBoxDeleteBtn = document.querySelector('.deleteStudentDataButton');
// lets connect Third Box with Edit Info Button
editInfoBtn.addEventListener('click',()=>{
    FirstBox.style.display = 'none'; // If first box is visible make it hide
    SecondBox.style.display = 'none'; // If second box is visible make it hide
    thirdBox. style.display = 'block';// Now third box is visible
    ThirdBoxDiv2.innerHTML = ''; // clear previous data
});
// After giving id user will submit the id 
ThirdBoxDiv1SubmitBtn.addEventListener('click',()=>{
    ThirdBoxDeleteBtn.style.display = 'block'; // delete button will appear;
    ThirdBoxIDInput.value = thirdBoxDiv1Input.value; // this will be default id in edit form
    //By using this for loop we will show what data is saved for the given id
    //  So User can compare before filling the form
    ThirdBoxDiv2.innerHTML = ''; // clear previous data
    // Getting Student Data from local storage
    let studentsArray = JSON.parse(localStorage.getItem('studentsArray'));// local storage Array Data
    for(i=0;i<studentsArray.length; i++){
        let studentsData = studentsArray[i];
        let studentId = studentsData.id;
        if(studentId == thirdBoxDiv1Input.value){
            // after id match we will create elements and show students info inside them
            generateStudentIdentityCard(studentsData,ThirdBoxDiv2)
        }
    }
});
//below consts are User inputs to change student Data.
const ThirdBoxInputName = document.querySelector('.ThirdBoxInputName');// new name given by user
const ThirdBoxInputMajors = document.querySelector('.ThirdBoxInputMajors');// new major
const ThirdBoxEnrollmentYear = document.querySelector('.ThirdBoxEnrollmentYear');// new year
const ThirdBoxInputEmail = document.querySelector('.ThirdBoxInputEmail');//new email
const ThirdBoxInputAge = document.querySelector('.ThirdBoxInputAge');// new age
// After submitting student new data lets change the student data.
const ThirdBoxInputSubmitBtn = document.querySelector('.ThirdBoxInputSubmitBtn'); // submit button of the form
const secondPopUp = document.querySelector('.secondPopUp');
ThirdBoxInputSubmitBtn.addEventListener('click',()=>{
    const studentData = students[(thirdBoxDiv1Input.value)-1]; // index value will be one less of the id
    // save new data inside the Array.
    studentData.studentName = ThirdBoxInputName.value;
    studentData.majors = ThirdBoxInputMajors.value;
    studentData.enrollmentYear = ThirdBoxEnrollmentYear.value;
    studentData.email = ThirdBoxInputEmail.value;
    studentData.age = ThirdBoxInputAge.value;
    localStorage.setItem('studentsArray',JSON.stringify(students)); // updating student data in localStorage
    secondPopUp.style.display='block';
    setTimeout(() => {
      secondPopUp.style.display = 'none';
    }, 2000);
    thirdBox.style.display = 'none';
})
