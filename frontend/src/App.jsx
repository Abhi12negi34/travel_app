
import {BrowserRouter,Routes,Route} from 'react-router-dom';
import Login from './pages/Login';
import Search from './pages/Search';
export default function App(){
 return <BrowserRouter><Routes>
 <Route path="/" element={<Login/>}/>
 <Route path="/search" element={<Search/>}/>
 </Routes></BrowserRouter>
}
