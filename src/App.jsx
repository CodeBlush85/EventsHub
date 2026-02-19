import { Routes, Route } from "react-router-dom";
import DashboardLayout from "./layouts/DashboardLayout";
import EventsPage from "./pages/EventsPage";
import EventPage from "./pages/EventPage";
import AboutPage from "./pages/AboutPage";

function App() {
    return (
        <Routes>
            <Route element={<DashboardLayout />}>
                <Route path="/" element={<EventsPage />} />
                <Route path="/event/:id" element={<EventPage />} />
                <Route path="/about" element={<AboutPage />} />
            </Route>
        </Routes>
    );
}

export default App;
