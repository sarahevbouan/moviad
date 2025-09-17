import { useContext } from "react";
import { FavContext } from "./Context/FavContext";
import { ThemeContext } from "./Context/ThemeContext";

const MovieCard = ({movie}) => {
    const {isFavMovie, addFavMovie, removeFavMovie} = useContext(FavContext);
    const handleFavClick = (e) => {
        e.preventDefault();
        // console.log(isFavMovie(movie.id));
        isFavMovie(movie.id) ? removeFavMovie(movie.id) : addFavMovie(movie)
    }

    const {isLightTheme, lightTheme, darkTheme} = useContext(ThemeContext);
    const theme = isLightTheme ? lightTheme : darkTheme;
    const boxshadow = isLightTheme ? `0 0 4px ${theme.shadowColor}` : `0 0 4px ${theme.accentColor}`;
    

    return ( 
        <div className="movie-card" style={{backgroundColor: theme.secBgColor, boxShadow: boxshadow}}>
            <div className="card-body">
                <img className="poster-img" src={`https://image.tmdb.org/t/p/w154${movie.poster_path}`} alt={movie.title} />
                <p className={`favourite-emoji ${isFavMovie(movie.id) ? "favourited" : ""}`}
                onClick={handleFavClick}></p>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" strokeWidth={0}
                stroke="currentColor" className={`favourite-emoji size-6 ${isFavMovie(movie.id) ? "favourited" : ""}`}
                onClick={handleFavClick}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                </svg>
                <div className="vote" style={{backgroundColor: theme.accentColor}}>
                    <p style={{color: theme.secBgColor}}>{Number(movie.vote_average.toFixed(1))}</p>
                </div>

            </div>
            <div className="card-details">
                <h4 className="movie-title">{movie.title}</h4>
                <p className="release-date">{movie.release_date?.split("-")[0]}</p>
            </div>
        </div>
     );
}
 
export default MovieCard;