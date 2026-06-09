import { useState } from "react";
import "./App.css";
 
//This block imports everything the component needs before it can run.
//Without useState, the app cannot remember:Student name, Age, Course, Student records
 
function App() {
  const [student, setStudent] = useState({
    name: "",
    age: "",
    course: "",
  });
 
// useState({...}): This is a built-in React Hook. By passing an object { name: "", age: "", course: "" } inside the parentheses, you are telling React: "This is the default, starting data for my student."
// Initially, all fields are empty strings.
// student: This is the state variable. It holds the current data.
// If you want to display the student's name in your UI, you would reference student.name.
// setStudent: This is the setter function.
// In React, you cannot mutate state directly (e.g., doing student.name = "Alex" will not work and won't trigger a re-render).
// Instead, you must use setStudent to tell React that the data has changed so it can update the screen.
// const [..., ...] =: This syntax is called array destructuring.
// useState always returns an array with exactly two items: the current state and the function to update it.
// This syntax is just a clean way to assign names to those two items.
 
  const [students, setStudents] = useState([]);
 
// This line initializes a state variable to hold a list (array) of students.
// useState([]): You are passing an empty array [] as the initial value.
// This tells React that students will start out empty, but it expects to hold a list of items later.
// students: The state variable that holds your current array of student data.
// setStudents: The updater function you will use whenever you want to add, remove, or modify students in that list.
 
  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value,
    });
  };
 
// e.target: This represents the HTML input element that triggered the change event (like typing a letter).
// ...student (The Spread Operator): This copies all the existing properties of the current student object.
// Because React state updates replace the old state rather than merging it, you must copy the old data first. Otherwise, typing in the "age" field would erase the "name" field.
// [e.target.name]: e.target.value (Computed Property Name): The square brackets allow you to use a variable as an object key.
// If the user is typing in <input name="name" />, this evaluates to name: "whatever they typed".
// If they are typing in <input name="age" />, it evaluates to age: "whatever they typed".
 
  const addStudent = () => {
    if (!student.name || !student.age || !student.course) {
      alert("Please fill all fields");
      return;
    }
 
// 1. The Condition Check (if (!student.name || ... ))
// This line uses the logical OR operator (||) and the logical NOT operator (!) to inspect your student state object.
// !student.name translates to: "If the student's name is empty or falsy..."
// The || means if any single one of these conditions is true (name is empty, OR age is empty, OR course is empty), the whole if statement triggers.
// 2. The Warning (alert(...))
// If the condition is met (meaning the user forgot to type something), a browser alert pop-up will appear on the screen telling them: "Please fill all fields".
// 3. The Stop Sign (return;)
// This is crucial. The return keyword immediately exits the addStudent function.
// By exiting early, it prevents any code written below this block (like the code that actually saves the student to your students array) from running.
 
    setStudents([...students, student]);
 
// 1. ...students (The Spread Operator)
// The three dots ... are called the spread operator in JavaScript. They literally "spread" or unpack the contents of your existing array into a new one.
// If students currently looks like: ["Alice", "Bob", "yash"]
// Then ...students acts like copying and pasting them into place: "Alice", "Bob", "yash"
// 2. , student (The New Item)
// By placing a comma and then student right after the spread operator, you are appending the new student data to the very end of that brand-new list.
 
    setStudent({
      name: "",
      age: "",
      course: "",
    });
  };
 
  // setStudent(...): This is the updater function for your student state.
  // It tells React, "Throw away whatever data was in the student object before,
  // and replace it with this new object."
 
  return (
    <div>
      {/* Header */}
      <header className="header">
        <h1>Student Management Portal</h1>
 
        <nav>
          <a href="#home">Home</a>
          
          
          <a href="#students">Students</a>

          <a href="#courses">Courses</a>

          <a href="#contact">Contact</a>
        </nav>
      </header>
 
      {/* Hero Section */}
      <section className="hero">
        <h2 >Welcome to Student Portal</h2>
        <p>
          Manage student records easily using React.
        </p>
      </section>
 
      {/* Cards */}
      <section className="cards">
        <div className="card">
          <h3>Students</h3>
          <p>Total student records managed in one place.</p>
        </div>
 
        <div className="card">
          <h3>Courses</h3>
          <p>Track enrolled courses and batches.</p>
        </div>
 
        <div className="card">
          <h3>Reports</h3>
          <p>Generate reports and monitor progress.</p>
        </div>
      </section>
 
      {/* Form Section */}
      <section className="form-container">
        <h2>Add Student</h2>
        <input
          type="text"
          name="name"
          placeholder="Student Name"
          value={student.name}
          onChange={handleChange}
        />
        <input
          type="number"
          name="age"
          placeholder="Age"
          value={student.age}
          onChange={handleChange}
        />
        <input
          type="text"
          name="course"
          placeholder="Course"
          value={student.course}
          onChange={handleChange}
        />
        <button onClick={addStudent}>
          Add Student
        </button>
      </section>
 
      {/* Table Section */}
      <section className="table-container">
        <h2>Student Records</h2>
 
        {students.length === 0 ? (
          <p>No students added yet.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Age</th>
                <th>Course</th>
              </tr>
            </thead>
 
            <tbody>
              {students.map((stu, index) => (
                <tr key={index}>
                  <td>{stu.name}</td>
                  <td>{stu.age}</td>
                  <td>{stu.course}</td>
                </tr>
              ))}
            </tbody>
 
{/* 1. <tbody>
This is a standard HTML tag used to group the body content in an HTML table.
2. {students.map((stu, index) => ( ... ))}
The Curly Braces {}: In React, you use curly braces to drop out of HTML mode and write regular JavaScript inside your JSX.
.map(): This is a JavaScript array method. It loops through the students array one by one.
For every student it finds, it executes the code inside the parentheses and outputs a piece of JSX.
(stu, index):
stu represents the current student object in the loop (e.g., {name: "Alex", age: "20", course: "Math"}).
You can name this whatever you want (like item or student).
index is the numerical position of that student in the array (0, 1, 2, etc.).
3. <tr key={index}>
<tr>: This creates a Table Row.
key={index}: This is crucial for React. Whenever you render a list using .map(), React needs a unique identifier for each item.
This helps React's virtual DOM keep track of which items change, get added, or get deleted, allowing it to update the screen efficiently.
(Note: While using the array index works fine for simple lists, using a unique ID like stu.id is preferred if your list items can be reordered or deleted).
4. <td>{stu.name}</td> (and age, and course)
<td>: This creates a Table Data cell (a column).
{stu.name}: This pulls the specific property out of the current student object and displays it as text inside that table cell. */}
 
          </table>
        )}
      </section>
 
      {/* Useful Links */}
      <section className="links">
        <h2>Learning Resources</h2>
        <a
          href="https://react.dev"
          target="_blank"
          rel="noreferrer"
        >
          React Documentation
        </a>
        <br />
        <a
          href="https://developer.mozilla.org"
          target="_blank"
          rel="noreferrer"
        >
          MDN Web Docs
        </a>
        <br />
        <a
          href="https://vitejs.dev"
          target="_blank"
          rel="noreferrer"
        >
          Vite Documentation
        </a>
      </section>
      {/* Footer */}
      <footer className="footer">
        <p>
          © 2026 Student Management Portal | Built with React
        </p>
      </footer>
    </div>
  );
}
 
export default App;