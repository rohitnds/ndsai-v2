import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import SalesAutomation from "@/pages/SalesAutomation";

function App() {
    return (
        <BrowserRouter basename={process.env.PUBLIC_URL}>
            <Routes>
                <Route path="/" element={<SalesAutomation />} />
                <Route path="/ai-services/ai-sales-automation" element={<SalesAutomation />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
