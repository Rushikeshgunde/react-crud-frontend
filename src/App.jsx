
import './App.css'
import {Routes,Route} from 'react-router-dom';
import Student from './component/Student';
import Update from './component/Update';
import Dashboard from './component/Dashboard';

function App() {
 

  return (
    <>
      <Routes>
        <Route path='/' element={<Dashboard />} />
        <Route path='/student' element={<Student />} />
        <Route path='/update/:id' element={<Update />} />
      </Routes>
    
    </>
  )
}

export default App
