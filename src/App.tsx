import "./App.css"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import MainPage from "./pages/main-page/MainPage"
import InfoPage from "./pages/InfoPages/InfoPage"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/info" element={<InfoPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App