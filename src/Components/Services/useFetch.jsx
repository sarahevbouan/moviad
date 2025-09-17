import { useEffect, useState } from "react";

const useFetch = (url, searchQuery) => {
    const [data, setData] = useState(null);
    const [error, setError] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [pageNumber, setPageNumber] = useState(null);

    

    const getData = async (url, errMessage) => {
        
        const options2 = {
        method: 'GET',
        headers: {
            accept: 'application/json',
            Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI5MGFmZTk2NTRmZjQ0YjVhODEwMGVkMzQ4M2RjY2U4YSIsIm5iZiI6MTc0ODQ1Mzg1NS4yMjU5OTk4LCJzdWIiOiI2ODM3NDlkZjRiMTMxZTMxNTllYjQxNGYiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.dhodW9rxwGXoMG5zTYbJUAIYg2-tuTPz3VjhbrlEjPU'
    }
    };
            try{
                const response = await fetch(url, options2);
                if(!response.ok){
                    throw new Error;
                }
                const data = await response.json();
                console.log(data);
                setData(data.results);
                setPageNumber(data.page);
            }
            catch(err){
                setError(errMessage)
            }
            finally{
                setIsLoading(false)
            }
        }

    useEffect(() => {
        if(!searchQuery){
            getData(url, "Oops...Something went wrong. Check your network connection");
        }
  }, [url, searchQuery]);

  return {data, isLoading, error, setIsLoading, setError, getData, pageNumber}
    }

export default useFetch;