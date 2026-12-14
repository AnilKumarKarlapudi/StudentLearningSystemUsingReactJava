
import './Header.css'

function Header() {
  return (
    <header className="app-header">
      <div className="header-container">
        <h1>Student Learning System</h1>

        <nav>
          <a href="/">Home</a>&nbsp;&nbsp;&nbsp;
          <a href="#courses">Courses</a>&nbsp;&nbsp;&nbsp;
          <a href="#practice">Practice</a>&nbsp;&nbsp;&nbsp;
          <a href="#about">About</a>
        </nav>
      </div>
    </header>
  )
}

export default Header
