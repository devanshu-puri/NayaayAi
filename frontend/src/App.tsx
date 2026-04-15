import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Landing } from './pages/Landing';
import { Chat } from './pages/Chat';
import { Documents } from './pages/Documents';
import { Predict } from './pages/Predict';
import { Safety } from './pages/Safety';
import { Rights } from './pages/Rights';
import { Limitation } from './pages/Limitation';
import { ODR } from './pages/ODR';
import { Lawyers } from './pages/Lawyers';
import { Dashboard } from './pages/Dashboard';
import { Schemes } from './pages/Schemes';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/documents" element={<Documents />} />
        <Route path="/predict" element={<Predict />} />
        <Route path="/safety" element={<Safety />} />
        <Route path="/rights" element={<Rights />} />
        <Route path="/limitation" element={<Limitation />} />
        <Route path="/odr" element={<ODR />} />
        <Route path="/lawyers" element={<Lawyers />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/schemes" element={<Schemes />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App;
