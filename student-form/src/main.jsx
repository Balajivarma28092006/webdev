import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import InputCard from './InputCard.jsx'
import StudentManager from './ShowData.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <InputCard />
    <StudentManager />
  </StrictMode>,
)
