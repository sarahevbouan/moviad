import { createContext, useEffect, useState } from "react";

export const FavContext = createContext();

const FavContextProvider = ({children}) => {
    const [favMovies, setFavMovies] = useState(JSON.parse(localStorage.getItem("favMovies")) || []);

    const addFavMovie = (movie) => {
        setFavMovies(prev => [...prev, movie])
    };

    const removeFavMovie = (id) => {
        setFavMovies(prev => prev.filter(movie => movie.id !== id))
    };

    const isFavMovie = (id) => favMovies.some(movie => movie.id === id);

    useEffect(() => {
        localStorage.setItem("favMovies", JSON.stringify(favMovies))
    }, [favMovies]);

    return ( 
        <FavContext.Provider value={{favMovies, addFavMovie, removeFavMovie, isFavMovie}}>
            {children}
        </FavContext.Provider>
     );
}
 
export default FavContextProvider;