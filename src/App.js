// src/App.js

import React from 'react';
import './App.css';
import CharacterList from './CharacterList';
import Dataloader from './DataLoader';  
import CharacterLoader from './CharacterLoader';

function App() {
  return (
    <div className="App">
      <CharacterLoader/>
    </div>
  );
}

export default App;
