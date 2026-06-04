import { useState } from 'react'

function JokeCard({setup, punchLine, saveJoke, onSave, isSaved}) {

    const [likes, setLikes] = useState(0)

    const [showPunchline, setShowPunchline] = useState(false);


    const handleLikes = () => {
        setLikes(likes + 1)
    }

    const handleTogglePunchline = () => {

        setShowPunchline(!showPunchline)  

    }

   
  return (
    <div className="joke-card">
      <h2>{setup}</h2>

      <div className="joke-actions">
        <button onClick={handleTogglePunchline}>
          {showPunchline ? 'Hide Punchline' : 'Show Punchline'}
        </button>

        <button onClick={handleLikes}>Like joke</button>

        <button onClick={onSave} disabled={isSaved}>
          {isSaved ? 'Saved' : 'Save joke'}
        </button>
      </div>

      {showPunchline && <p className="punchline">{punchLine}</p>}

      <p className="likes">Likes: {likes}</p>
    </div>
  );
}

export default JokeCard





