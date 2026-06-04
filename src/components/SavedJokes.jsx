function SavedJokes({ savedJoke, handleDeleteJoke }) {
   return (
    <div className="saved-jokes">
      <h3>{savedJoke.setup}</h3>
      <p>{savedJoke.punchLine}</p>
      <button onClick={() => handleDeleteJoke(savedJoke)}>Remove</button>
    </div>

    
  )
}

export default SavedJokes