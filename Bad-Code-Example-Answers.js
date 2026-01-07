// ========================================
// MESSY FIRST DRAFT - COURSE REGISTRATION SYSTEM
// This is INTENTIONALLY BAD CODE for teaching purposes!
// ========================================

// Everything in ONE giant file with NO organization

let courses = [];
let students = [];
let registrations = [];
let courseIdCounter = 1;
let studentIdCounter = 1;
let registrationIdCounter = 1;

// Hardcoded values everywhere!
const MAX_CAPACITY = 30; // What if this needs to change to 50?
const ADMIN_PASSWORD = "admin123"; // Hardcoded password!
const DATABASE_URL = "mysql://localhost:3306/school"; // Hardcoded!

// ========================================
// FUNCTION 1: Add a new course
// ========================================
function addCourse(courseName, instructor) {
  // Validation mixed with business logic
  if (!courseName || courseName.length < 3) {
    console.log("ERROR: Course name too short!");
    return;
  }
  
  // Creating course object
  let course = {
    id: courseIdCounter++,
    name: courseName,
    instructor: instructor,
    capacity: 30, // Hardcoded again!
    enrolled: 0
  };
  
  courses.push(course);
  
  // Directly printing to console (UI logic mixed in)
  console.log("✅ Course added: " + courseName);
  console.log("Total courses: " + courses.length);
  
  // Trying to save to "database" (actually just in memory)
  saveToDatabase();
}

// ========================================
// FUNCTION 2: View all courses
// ========================================
function viewCourses() {
  console.log("\n📚 AVAILABLE COURSES:");
  console.log("====================");
  
  // Loop through courses
  for (let i = 0; i < courses.length; i++) {
    let c = courses[i];
    let available = 30 - c.enrolled; // Hardcoded capacity AGAIN!
    
    console.log("ID: " + c.id);
    console.log("Name: " + c.name);
    console.log("Instructor: " + c.instructor);
    console.log("Available seats: " + available + "/30"); // Hardcoded!
    console.log("---");
  }
}

// ========================================
// FUNCTION 3: Add a student
// ========================================
function addStudent(name, email) {
  // Validation
  if (!email.includes("@")) {
    console.log("ERROR: Invalid email!");
    return;
  }
  
  // Check if email already exists (inefficient loop)
  for (let i = 0; i < students.length; i++) {
    if (students[i].email === email) {
      console.log("ERROR: Email already exists!");
      return;
    }
  }
  
  let student = {
    id: studentIdCounter++,
    name: name,
    email: email,
    registeredCourses: []
  };
  
  students.push(student);
  console.log("✅ Student added: " + name);
  
  saveToDatabase();
}

// ========================================
// FUNCTION 4: Register student for course
// ========================================
function registerStudentForCourse(studentId, courseId) {
  // Find student (inefficient)
  let student = null;
  for (let i = 0; i < students.length; i++) {
    if (students[i].id === studentId) {
      student = students[i];
      break;
    }
  }
  
  if (!student) {
    console.log("ERROR: Student not found!");
    return;
  }
  
  // Find course (inefficient again)
  let course = null;
  for (let i = 0; i < courses.length; i++) {
    if (courses[i].id === courseId) {
      course = courses[i];
      break;
    }
  }
  
  if (!course) {
    console.log("ERROR: Course not found!");
    return;
  }
  
  // Check capacity (hardcoded value AGAIN)
  if (course.enrolled >= 30) {
    console.log("ERROR: Course is full!");
    return;
  }
  
  // Check if already registered (another loop)
  for (let i = 0; i < registrations.length; i++) {
    if (registrations[i].studentId === studentId && 
        registrations[i].courseId === courseId) {
      console.log("ERROR: Already registered!");
      return;
    }
  }
  
  // Create registration
  let registration = {
    id: registrationIdCounter++,
    studentId: studentId,
    courseId: courseId,
    registeredAt: new Date()
  };
  
  registrations.push(registration);
  course.enrolled++;
  student.registeredCourses.push(courseId);
  
  console.log("✅ " + student.name + " registered for " + course.name);
  
  // Send email (hardcoded in the same function!)
  console.log("📧 Sending email to " + student.email);
  console.log("Subject: Registration Confirmation");
  console.log("Body: You are registered for " + course.name);
  
  saveToDatabase();
}

// ========================================
// FUNCTION 5: View student's courses
// ========================================
function viewStudentCourses(studentId) {
  // Find student (SAME inefficient loop again)
  let student = null;
  for (let i = 0; i < students.length; i++) {
    if (students[i].id === studentId) {
      student = students[i];
      break;
    }
  }
  
  if (!student) {
    console.log("ERROR: Student not found!");
    return;
  }
  
  console.log("\n📖 " + student.name + "'s Courses:");
  console.log("====================");
  
  // Loop through student's courses
  for (let i = 0; i < student.registeredCourses.length; i++) {
    let courseId = student.registeredCourses[i];
    
    // Find course details (ANOTHER inefficient loop)
    for (let j = 0; j < courses.length; j++) {
      if (courses[j].id === courseId) {
        console.log("- " + courses[j].name + " (Instructor: " + courses[j].instructor + ")");
        break;
      }
    }
  }
}

// ========================================
// FUNCTION 6: Drop a course
// ========================================
function dropCourse(studentId, courseId) {
  // Find student (SAME code copied again!)
  let student = null;
  for (let i = 0; i < students.length; i++) {
    if (students[i].id === studentId) {
      student = students[i];
      break;
    }
  }
  
  if (!student) {
    console.log("ERROR: Student not found!");
    return;
  }
  
  // Find course
  let course = null;
  for (let i = 0; i < courses.length; i++) {
    if (courses[i].id === courseId) {
      course = courses[i];
      break;
    }
  }
  
  if (!course) {
    console.log("ERROR: Course not found!");
    return;
  }
  
  // Remove from registrations
  let found = false;
  for (let i = 0; i < registrations.length; i++) {
    if (registrations[i].studentId === studentId && 
        registrations[i].courseId === courseId) {
      registrations.splice(i, 1);
      found = true;
      break;
    }
  }
  
  if (!found) {
    console.log("ERROR: Not registered for this course!");
    return;
  }
  
  // Update course enrollment
  course.enrolled--;
  
  // Remove from student's courses
  for (let i = 0; i < student.registeredCourses.length; i++) {
    if (student.registeredCourses[i] === courseId) {
      student.registeredCourses.splice(i, 1);
      break;
    }
  }
  
  console.log("✅ Dropped " + course.name);
  
  saveToDatabase();
}

// ========================================
// FUNCTION 7: "Database" save (fake)
// ========================================
function saveToDatabase() {
  // This doesn't actually do anything!
  // In real life, this would save to database
  console.log("💾 Saving to database...");
}

// ========================================
// FUNCTION 8: Update course capacity
// ========================================
function updateCourseCapacity(courseId, newCapacity) {
  // Find course (SAME loop again)
  let course = null;
  for (let i = 0; i < courses.length; i++) {
    if (courses[i].id === courseId) {
      course = courses[i];
      break;
    }
  }
  
  if (!course) {
    console.log("ERROR: Course not found!");
    return;
  }
  
  // But wait... we're still using hardcoded 30 in other places!
  course.capacity = newCapacity;
  console.log("✅ Updated capacity to " + newCapacity);
  
  // But the MAX_CAPACITY constant is still 30!
  // And we hardcoded "30" in multiple places!
}

// ========================================
// DEMO: Let's use this messy system
// ========================================

console.log("🎓 COURSE REGISTRATION SYSTEM");
console.log("================================\n");

// Add some courses
addCourse("Software Design", "Dr. Smith");
addCourse("Data Structures", "Prof. Johnson");
addCourse("Web Development", "Dr. Brown");

// View courses
viewCourses();

// Add students
addStudent("Alice Kumar", "alice@email.com");
addStudent("Bob Patel", "bob@email.com");
addStudent("Charlie Singh", "charlie@email.com");

// Register students
console.log("\n📝 REGISTRATIONS:");
console.log("==================");
registerStudentForCourse(1, 1); // Alice -> Software Design
registerStudentForCourse(1, 2); // Alice -> Data Structures
registerStudentForCourse(2, 1); // Bob -> Software Design

// View student courses
viewStudentCourses(1); // Alice's courses

// Drop a course
console.log("\n❌ DROPPING COURSE:");
console.log("==================");
dropCourse(1, 2); // Alice drops Data Structures

// View again
viewStudentCourses(1);

// ========================================
// PROBLEMS WITH THIS CODE:
// ========================================
/*
1. HARDCODED VALUES EVERYWHERE
   - Capacity "30" appears 5+ times
   - Changing from 30 to 50 means editing multiple places
   - Easy to miss one and introduce bugs

2. NO SEPARATION OF CONCERNS
   - Business logic mixed with console.log (UI)
   - Email sending mixed with registration logic
   - Database operations mixed with everything

3. REPEATED CODE
   - Finding student/course loops repeated 6+ times
   - Same validation logic copied everywhere
   - Any bug fix needs to be applied in multiple places

4. POOR DATA MANAGEMENT
   - Everything stored in memory (no real database)
   - Arrays searched inefficiently (O(n) every time)
   - No indexes, no optimization

5. NO ERROR HANDLING
   - What if console.log fails?
   - What if saveToDatabase fails?
   - No try-catch blocks

6. DIFFICULT TO TEST
   - Can't test registration without printing to console
   - Can't test without adding courses first
   - Everything is interconnected

7. DIFFICULT TO EXTEND
   - Want to add SMS notification? Edit registerStudentForCourse()
   - Want to add course prerequisites? Touch multiple functions
   - Want to add waitlist? Rewrite everything

8. NO SECURITY
   - Password hardcoded
   - No input sanitization
   - No authentication checks

9. TIGHT COUPLING
   - Registration function does: validation, registration, email, database
   - If email service changes, must edit registration function
   - Everything depends on everything else

10. NO MODULARITY
    - Can't reuse code in other projects
    - Can't replace email service easily
    - All code must exist in one file
*/

// ========================================
// CHALLENGE FOR STUDENTS:
// ========================================
/*
1. The professor wants to change capacity from 30 to 50
   - How many places do you need to edit?
   
2. Add a new feature: "Add course to waitlist when full"
   - How would you do this?
   - What functions need to change?
   
3. Change email service from console.log to real email API
   - What needs to change?
   
4. Add a new feature: "Students can rate courses"
   - Where would this code go?
   - What would break?

This exercise helps students FEEL the pain of bad design
before we teach them the solutions!
*/