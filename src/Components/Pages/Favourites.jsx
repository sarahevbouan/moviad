import { useContext } from "react";
import { FavContext } from "../Context/FavContext";
import MovieCard from "../MovieCard";
import SeeMore from "../SeeMore";

const Favourites = () => {
    const {favMovies} = useContext(FavContext);
    return ( 
        <div className="main-wrap">
            <h4>fav movies</h4>
            <div className="movielist-wrap">
                {favMovies.length > 0 && favMovies.map(movie => (<MovieCard movie={movie} key={movie.id} />))}
            </div>
        </div>
     );
}
 
export default Favourites;