import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Home from "./Components/Pages/Home";
import Favourites from "./Components/Pages/Favourites";
import FavContextProvider from "./Components/Context/FavContext";
import ThemeContextProvider, { ThemeContext } from "./Components/Context/ThemeContext";
import { useContext, useState } from "react";

const App = () => {
  const {isLightTheme, lightTheme, darkTheme} = useContext(ThemeContext);
  const theme = isLightTheme ? lightTheme : darkTheme;
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(false);
return (
  <Router>
      <FavContextProvider>
      <div className="app-wrap" style={{backgroundColor: theme.priBgColor, color: theme.textColor}}>
        <Navbar setSearchQuery={setSearchQuery} setCurrentPage = {setCurrentPage} />
        <Routes>
          <Route path="/" element={<Home searchQuery={searchQuery} setSearchQuery={setSearchQuery} currentPage={currentPage} setCurrentPage={setCurrentPage} />} />
          <Route path="/favourites" element={<Favourites />} />
        </Routes>
      </div>
    </FavContextProvider>
  </Router>
)
}
 
export default App;
