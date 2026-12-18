
import {useState} from 'react'
import Header from './components/Header.jsx'
import './App.css'

function App() {

  const[count, setCount] = useState(0)
  function handleClick() {
    alert('Welcome to Student Learning System!')
  }

  function handleStudentClick(studentName) {
    alert('Welcome ' + studentName + ' to Student Learning System!')
  }

  function increaseCount() {
    setCount(count + 1)
  }
  function decreaseCount() {
    if(count > 0){
      setCount(count - 1)
    }
    
  }

  return (
    <>
      <Header
        title="Student Learning System"
        subtitle="Learn, Practice, Test and Improve"
        year="2026 - 2027"
        showYear={true}
      />

      <main>
        <h2>Welcome to Student Learning System</h2>

        <p>Learn, Practice, Test and Improve your skills.</p>

        <button onClick={handleClick}>
          Click Me
        </button>
        <button onClick={() => handleStudentClick('Rahul')}>
          Welcome Student
        </button>
        <h3>Student Counter: {count}</h3>
        <button onClick={increaseCount}>
          Increase
        </button>
        <button onClick={decreaseCount}
          disabled={count === 0}
        >
          Decrease
        </button>

      </main>
    </>
  )
}

export default App
