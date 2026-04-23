import { Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import LenisScroll from "./components/Lenis"
import Generate from "./pages/Generate"
import Pricing from "./sections/Pricing"
import Document from "./components/Document"


export default function App() {
    return (
        <>
            <Navbar />
            <LenisScroll />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/generate" element={<Generate />} />
                <Route path="/pricing" element={<Pricing />} />
                <Route path="/docs" element={<Document />} />
                
            </Routes>
            <Footer />
        </>
    )
}