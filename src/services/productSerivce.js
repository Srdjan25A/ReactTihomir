//da salje request sve sto se desava da li zelis jedan prozivod ili vise
import axios from 'axios';
class ProductService {
    static getAllProducts = () => axios.get('/products') //vraca promise, obecanje da ce podaci 
    static getSingleProduct= () => axios.get('/products/1')
}
//putem get metode uzmi mi proizvode sa endpointa ili ti urla!


export default ProductService;