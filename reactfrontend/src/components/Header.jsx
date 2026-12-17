
import './Header.css'

function Header({title,subtitle,year,showYear}) {
  return (
    <header className="app-header">
      <div className="header-container">
        <h1>{title}</h1>
        <p>{subtitle}</p>
        {showYear
        ? <p>Established Academic Year:  {year}</p>
        : <p>Academic year not specified</p>}
      </div>
        <nav>
          <a href="/">Home</a>&nbsp;&nbsp;&nbsp;
          <a href="#courses">Courses</a>&nbsp;&nbsp;&nbsp;
          <a href="#practice">Practice</a>&nbsp;&nbsp;&nbsp;
          <a href="#about">About</a>
        </nav>
      
    </header>
  )
}

export default Header
