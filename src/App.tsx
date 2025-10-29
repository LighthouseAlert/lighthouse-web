import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import { LandingPage } from "./components/LandingPage"
import { RequestDemoPage } from "./components/RequestDemoPage"

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/request-demo" element={<RequestDemoPage />} />
            </Routes>
        </Router>
    )
}

export default App

