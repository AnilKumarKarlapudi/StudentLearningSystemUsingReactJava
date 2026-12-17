
import { useState } from 'react'
import Header from './components/Header.jsx'
import './App.css'

function App() {
  
  const [studentCount,setStudentCount] = useState(5);
  function handleClick() {
    alert('Welcome to Student Learning System! This is a simple React application that demonstrates the use of components, props, and event handling. Enjoy exploring and learning!');
  }
  return (
    <>
      <Header 
      title="Anil's Student Learning System"
      subtitle="Learn,Practice,Test and Improve" 
      year ={'2026 - 2027'}
      showYear={true}/>

      <main>
        <h2>Welcome to Student Learning System</h2>
        <h3>Total Students: {studentCount}</h3>
        <button onClick={() => setStudentCount(studentCount + 1)}>
          Add Student
        </button>
        <button 
          disabled={studentCount === 0}
          onClick={() => {
          if(studentCount > 0) {
            setStudentCount(studentCount - 1);
          }
        }}
        >
          Remove Student
        </button>
        <br />
        <br />
        <br />
        <p>Hi there! Learn, Practice, Test and Improve your skills.</p>
        <button onClick={handleClick}>Click Me</button>
      </main>
    </>
  )
}

export default App
