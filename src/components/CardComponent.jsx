
function CardComponent({product}){

    return(
        <div className="border border-[#E88D67] w-[300px] -z-10">
            <div className="relative">
                <img src={product.thumbnail} 
                    alt="" 
                    className=" w-full h-[150px] object-cover"/> 
            <div className="absolute bg-black/40 hover:bg-black/0 cursor-pointer inset-0 transition-all duration-500 "></div>
            </div>
            <div className="p-[15px] mt-[20px] flex flex-col gap-[10px]">    
                <h2>{product.title}</h2>
                <h2>{product.price}</h2>
                <button className="hover:scale-105 hover:bg-blue-500 transition-all duration-300  px-[20px] py-[10px] bg-orange-500 text-white rounded-[10px]">View more</button>
            </div>
        </div>
    );
}
export default CardComponent;