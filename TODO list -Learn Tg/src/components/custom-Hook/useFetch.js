import axios from "axios"
import { useEffect, useState } from "react"

function useFetch(url) {
    const [products, setProducts] = useState([])
    const [error, setError] = useState('')
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get(url)
                console.log(response);
                setProducts(response.data)  


            }
            catch (error) {
                console.error(error.message);
                setError(error)
            }
            finally {
                setIsLoading(false)
            }
        }

        fetchData()
    }, [])
    return { products, setProducts, error, isLoading }

}
export default useFetch 
