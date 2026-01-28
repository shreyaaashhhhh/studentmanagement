import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Increment from './components/increment.jsx'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import StudentList from './components/StudentList.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <StudentList />
   {/*<Increment></Increment>
   <Header></Header>
   <Footer></Footer>*/}
    
  </StrictMode>,
)
