import './App.css';
import {createBrowserRouter, RouterProvider} from 'react-router-dom';
import Layout from './Components/Layout/Layout';
import Home from './Components/Home/Home';
import About from './Components/About/About';
import Skills from './Components/Skills/Skills';
import Projects from './Components/Projects/Projects';
import Contact from './Components/Contact/Contact';
import Experience from './Components/Experience/Experience';

let router = createBrowserRouter([
  {path:'/',element:<Layout/>, children:[
     {index:true , element:<Home/>},
  {path:'aboutMe' , element:<About/>},
  {path:'skills', element:<Skills/>},
  {path:'projects' , element:<Projects/>},
  {path:'experience' , element:<Experience/>},
  {path:'contact' ,element:<Contact/>},
  ]}
])
function App() {
  return (
<>
<RouterProvider router={router} >

</RouterProvider>

</>
  );
}

export default App;
