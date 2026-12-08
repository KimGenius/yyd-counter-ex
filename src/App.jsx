import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Counter from './pages/CounterPage'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <main>
      <Routes>
        <Route path='/counter' element={<Counter />}/>
        <Route path='*' element={<NotFound />} />
      </Routes>
    </main>
  )
}
