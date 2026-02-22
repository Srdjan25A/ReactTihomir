import { useEffect, useState } from "react";
import Productservice from "../services/productService";



const useFetch = () => {
    const [data, setData] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
   useEffect(() => {
    Productservice.getAllProducts()
                .then(res => {
                    console.log(res.data.products)
                    setData(res.data.products);
                    setIsLoading(true);
                })
                .catch(err => console.log(err))
   }, [])
    return {data: data, isLoading: isLoading}
}

export default useFetch;