// import { useEffect, useState } from "react";
import { useContext, useState } from "react";
import MovieCard from "../MovieCard";
import SearchForm from "../SearchForm";
import useFetch from "../Services/useFetch";
import { ThemeContext } from "../Context/ThemeContext";
import SeeMore from "../SeeMore";

const Home = ({searchQuery, setSearchQuery, currentPage, setCurrentPage}) => {
  const {isLightTheme, lightTheme, darkTheme} = useContext(ThemeContext);
  const theme = isLightTheme ? lightTheme : darkTheme;
  // const [searchQuery, setSearchQuery] = useState("");
  // const [isSearchPage, setIsSearchPage] = useState(false);
  console.log(currentPage);
  
  
const {data: movies, isLoading, error, setIsLoading, setError, getData, pageNumber} = useFetch("https://api.themoviedb.org/3/movie/popular?language=en-US&page=1", searchQuery);
const handleStateOnClick = () => {
  // setIsLoading(true);
  setError(null);
}
// const handleCurrentPage = () => {
//   setIsSearchPage(true);
// }

const myComponent = (
  <main>
    <hi id="title">Hello Ma</hi>
  </main>
);

console.log(myComponent);

  return ( 
        <div className="main-wrap">
            <SearchForm getData={getData} handleStateOnClick={handleStateOnClick} setCurrentPage={setCurrentPage} searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
            <div className="movielist-wrap">
              {isLoading ? (<div>Loading... </div>)
              : (movies && movies.map(movie => (<MovieCard movie={movie} key={movie.id}/>)))}
              {error && <div>{error}</div>}
            </div>
            {movies && <p>{pageNumber}</p>}
            {movies && (<SeeMore getData ={getData} handleStateOnClick={handleStateOnClick} searchQuery={searchQuery}  currentPage={currentPage} />)}
        </div>
     );
}
 
export default Home;