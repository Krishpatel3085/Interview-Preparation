
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Form from './component/Form'
import UserForm from './component/UserForm'
function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Form />} />
          <Route path="/userform" element={<UserForm />} />

        </Routes>
      </BrowserRouter>
      
    </>
  )
}

export default App
