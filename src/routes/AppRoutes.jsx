import {
BrowserRouter,
Routes,
Route
} from "react-router-dom"

import Home from "../pages/Home"
import About from "../pages/About"
import Destinations from "../pages/Destinations"
import Packages from "../pages/Packages"
import GalleryPage from "../pages/GalleryPage"
import Contact from "../pages/Contact"

export default function AppRoutes(){

return(

<BrowserRouter>

<Routes>

<Route path="/" element={<Home/>}/>

<Route path="/about" element={<About/>}/>

<Route path="/destinations" element={<Destinations/>}/>

<Route path="/packages" element={<Packages/>}/>

<Route path="/gallery" element={<GalleryPage/>}/>

<Route path="/contact" element={<Contact/>}/>

</Routes>

</BrowserRouter>

)

}