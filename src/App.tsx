import { useState } from 'react'
import './App.css'
import Card from './components/Card';
import cardFrontImage from './assets/card-front-1.webp';

function App() {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <main>
      <Card 
        cardFrontImagePath={cardFrontImage}
        isFlippend={isFlipped}
        isMatched={false}
        onClick={() => setIsFlipped(true)}
      />
      <button
        type="button"
        onClick={() => setIsFlipped(false)}
        style={{ marginTop: '16px', width: '100%' }}
      >
        裏に戻す
      </button>
    </main>
  )
}

export default App
