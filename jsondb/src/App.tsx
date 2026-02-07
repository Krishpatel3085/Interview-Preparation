
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Form from './Component/Form'
import UserForm from './Component/UserForm'
function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Form />} />
          <Route path='/userform' element={<UserForm />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
