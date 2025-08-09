import './App.css'
import Home from './components/Pages/Home.tsx'
import Favorite from './components/Pages/Favorites.tsx'
import {BrowserRouter, Routes , Route} from 'react-router-dom'
import NavBar from './components/navbar.tsx'
function App (){
  
  
    return (
      <div className="">
        <NavBar/>
      <main>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home/>}></Route>
            <Route path="/favorites" element={<Favorite/>}></Route>
          </Routes> 
        </BrowserRouter>
      </main>
      </div>
    )

    
 
}
export default App