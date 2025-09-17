import { useState } from "react";

const SeeMore = ({getData, handleStateOnClick, currentPage, searchQuery}) => {
    const [pageNumber, setPageNumber] = useState(1);
    const handleSeeMoreClick = () => {
        handleStateOnClick();
        const newPageNumber = pageNumber + 1;
        setPageNumber(newPageNumber);
        
        currentPage ? getData(`https://api.themoviedb.org/3/search/movie?include_adult=false&language=en-US&page=${newPageNumber}}&query=${searchQuery}`, "Oops...Something went wrong. Check your network connection")
        : getData(`https://api.themoviedb.org/3/movie/popular?language=en-US&page=${newPageNumber}`, "Couldn't load more... Try again");
        
    }
    
    return ( 
        <div className="see-more">
            <p onClick={handleSeeMoreClick}>See More...</p>
        </div>
     );
}
 
export default SeeMore;