import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import ListProductsComponent from './components/ListProductsComponent';
import SingleProductComponent from './components/SingleProductComponent';

  import { ToastContainer, toast } from 'react-toastify'
function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [allProducts, setAllProducts] = useState([]);

  useEffect(() =>{
    
    //JA ZELIM PODATKE KAD SE POKRENE KOMPONENTA
    fetch('https://dummyjson.com/products')
        .then(res => res.json())
        .then((data) => {
          setAllProducts(data.products)
          setIsLoading(true);
        });

  }, []);


  return (
    <>
      <h1>Radii</h1>
      <ToastContainer/>
      {/*<div className='flex flex-wrap items-center justify-center gap-[20px]'>
        {isLoading ? allProducts.map((product) => {
          return <ListProductsComponent key={product.id} product={product}/>
        }) : <h2>Loading....</h2>}  
      </div>*/}
      <SingleProductComponent/>
     </>
  )
}

export default App
