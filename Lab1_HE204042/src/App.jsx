import { useEffect, useState } from 'react'
import hero from './assets/hero.png'
import './App.css'

function App() {
  const student = {
    name: "Phạm Quốc Quý",
    id: "HE204042",
    class: "SE2004",
    major: "Computer Science",
  }

  const listofHobbies = ["Reading", "Coding", "Gaming", "Traveling"]
  const [status, setStatus] = useState(true)
  const [likes, setLikes] = useState(0)
  const [lightTheme, setLightTheme] = useState(false)

  useEffect(() => {
    document.body.classList.toggle('light-theme', lightTheme)
  }, [lightTheme])

  return (
    <main className="app-wrapper">
      <div className="card">
        <div className="card-header">
          <img src={hero} alt="Hero" className="hero-image" />
        </div>

        <h1>{student.name}</h1>
        <p>ID: {student.id}</p>
        <p>Class: {student.class}</p>
        <p>Major: {student.major}</p>

        <button className="action-button" onClick={() => setStatus(!status)}>
          Toggle Status
        </button>
        <p>Status: {status ? 'Active' : 'Inactive'}</p>

        <ul className="hobby-list">
          {listofHobbies.map((hobby, index) => (
            <li key={index}>{hobby}</li>
          ))}
        </ul>
        <br/>
        <button className="action-button" onClick={() => setLikes(likes + 1)}>
          Like
        </button>
        <p>Likes: {likes}</p>
        <button className="theme-button" onClick={() => setLightTheme(prev => !prev)}>
            {lightTheme ? 'Chuyển sang tối' : 'Chuyển sang sáng'}
        </button>
      </div>
    </main>
  )
}

export default App
