
import { FaShoppingBasket } from "react-icons/fa";

function ListProductsComponent({product}){
    console.log(product);
    return(
        <div className="p-[20px] w-[300px] h-full border border-blue-500 flex flex-col gap-[20px] items-center justify-center">
            <img src={product.thumbnail} alt={product.title} className="w-full h-[150px] object-cover"/>
            <div className="mt-[50px] text-center">

                <h2>{product.title}</h2>
                <p>{product.price}</p>
            </div>
            <FaShoppingBasket size={32} color="green" className="cursor-pointer"/>
        </div>
    );
}

export default ListProductsComponent;