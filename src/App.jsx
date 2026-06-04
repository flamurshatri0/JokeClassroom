import Header from './components/Header'
import JokeCard from './components/JokeCard'
import SavedJokes from './components/SavedJokes'
import { useState, useEffect } from 'react'

import './App.css'

const title = 'Joke Classroom'

const API_URL = 'http://www.official-joke-api.appspot.com'
function App() {
  // const [studentName, setStudentName] = useState('Default Name')
  const [savedJokes, setSavedJokes] = useState([])
  const [randomJoke, setRandomJoke] = useState(null)
  const [loading, setLoading] = useState(false)
  const [errror, setError] = useState('')

 
  

  // const handleNameChange = (event) => {
  //   setStudentName(event.target.value)
  // }

  const handleSaveJoke = (joke) => {
    setSavedJokes([...savedJokes, joke])
  }

  const handleDeleteJoke = (jokeFromDelete) => {
    const filteredJokes = savedJokes.filter((savedJoke) => {
      return savedJoke.id !== jokeFromDelete.id
    })

    setSavedJokes(filteredJokes)
  }



  const handleGetRandomJoke = async () => {
    setLoading(true);
    setError('');

     try {
    const response = await fetch(`${API_URL}/random_joke`)

    const data = await response.json()

    console.log(data)

    setRandomJoke(data)
  } catch (error) {
  setError('Something went wrong!', error)
  } finally {
    setLoading(false)
  }
   }

   handleGetRandomJoke()

   {error && <p>{error}</p>}

   
 
    



  return (
    <div>
      <Header title={title} subtitle="Learn React with funny jokes" />

      <button disabled={loading} onClick={handleGetRandomJoke}>{loading ? 'Loading...' : 'Get Random Joke'}</button>

     
       


      {randomJoke && (
        <JokeCard
          setup={randomJoke.setup}
          punchline={randomJoke.punchline}
          onSave={() => handleSaveJoke(randomJoke)}
          
        />
      )}

      {savedJokes.length !== 0 && <h1>Saved Jokes</h1>}

      {savedJokes.map((savedJoke) => {
        return (
          <SavedJokes
            key={savedJoke.id}
            savedJoke={savedJoke}
            handleDeleteJoke={handleDeleteJoke}
          />
        )
      })}
    </div>
  )
}



export default App

{
  /* <StudentForm
        studentName={studentName}
        handleNameChange={handleNameChange}
      /> */
}

{
  /* 
      {jokes.map((joke) => {
        const isSaved = savedJokes.some((savedJoke) => savedJoke.id === joke.id)
        return (
          <JokeCard
            key={joke.id}
            setup={joke.setup}
            punchline={joke.punchline}
            onSave={() => handleSaveJoke(joke)}
            isSaved={isSaved}
          />
        )
      })} */
} 
