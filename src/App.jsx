import ALLDetails from './assets/components/ALLDetails/ALLDetails';
import { createBrowserRouter, RouterProvider } from "react-router";
import Home from "./assets/components/Home/Home";
import About from "./assets/components/About/About";
import NotFound from "./assets/components/NotFound/NotFound";
import Projecto from "./assets/components/Pojecto/Projecto";
import LayOut from "./assets/components/LayOut/LayOut";

const routing = createBrowserRouter([
  {path:"", element:<LayOut/>, children:[
    {index:true, element:<Home/>},
    {path:"home", element:<Home/>},
    {path:"about", element:<About/>},
    {path:"details", element:<ALLDetails/>},
    {path:"projecto", element:<Projecto/>, children:[
      {index:true, element:<div className="text-center fs-1 fw-bold">React</div>},
      {path:"react", element:<div className="text-center fs-1 fw-bold">React</div>},
      {path:"angular", element:<div className="text-center fs-1 fw-bold">Angular</div>},
      {path:"desktop", element:<div className="text-center fs-1 fw-bold">Desktop</div>}
    ]},
    { path: "*", element: <NotFound /> }
  ]}
])
export default function App() {
    return (
    <>
    <RouterProvider router={routing}/>
    </>
  )
}
