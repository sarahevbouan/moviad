import { useContext, useState } from "react";
import { ThemeContext } from "./Context/ThemeContext";
// import useFetch from "./Services/useFetch";

const SearchForm = ({getData, handleStateOnClick, setCurrentPage, searchQuery, setSearchQuery}) => {
const [searchValue, setSearchValue] = useState("");
const {isLightTheme, lightTheme, darkTheme} = useContext(ThemeContext);
const theme = isLightTheme ? lightTheme : darkTheme;
const boxshadow = isLightTheme ? `0 0 20px ${theme.shadowColor}` : `0 0 2px ${theme.accentColor}`;

const handleSubmit = (e) => {
    e.preventDefault();
    const currentSearchQuery = searchValue;
    setSearchQuery(currentSearchQuery);
    handleStateOnClick();
    setTimeout(() => {
        getData(`https://api.themoviedb.org/3/search/movie?include_adult=false&language=en-US&page=1&query=${currentSearchQuery}`, "Oops...Something went wrong. Check your network connection");
    }, 1000);
    setCurrentPage(true);
    
}

    return ( 
        <form onSubmit={handleSubmit}>
            <div className="input-group" style={{backgroundColor: theme.secBgColor, boxShadow: boxshadow}}>
                <input
                type="text"
                required
                placeholder="Search for any movie..."
                // style={{backgroundColor: theme.secBgColor}}
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
            />
            <input type="submit" value="Search" style={{backgroundColor: theme.accentColor}} />
        
            </div>
        </form>
     );
}
 
export default SearchForm;