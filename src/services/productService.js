import axios from "axios"

class Productservice{
    static getAllProducts = () => axios.get('/products')
}

export default Productservice