
import { useEffect, useState } from 'react';
import profileImage from '../assets/react.svg'
  import { toast } from 'react-toastify'

function SingleProductComponent(){
    const [singleProduct, setSingleProduct] = useState({})
    const [allImages, setAllImages] = useState([]);

    useEffect(() =>{
        fetch('https://dummyjson.com/products/10')
            .then(res => res.json())
            .then((response) => {
                setSingleProduct(response)
                toast('Dosao proizvod')
                console.log(response)
                setAllImages(response.images)
            });
    }, [])
    const handleImageClick =(clickedImage, index) => {

        const oldThumbnail = singleProduct.thumbnail

        setSingleProduct(prev=> ({
            ...prev,
            thumbnail: clickedImage
        }))

        //zamenimo slike u galeriji

        const updatedImages = [...allImages]
        updatedImages[index] = oldThumbnail

        setAllImages(updatedImages)
    }
    return(
        <div className='flex flex-col justify-center items-center'>
            <img src={singleProduct.thumbnail} alt="" className='rounded-full border border-blue-400 w-[300px] object-contain' />
             <h2>{singleProduct.title}</h2>
            <div className='flex gap-[20px] justify-center items-center'>
                {allImages.map((image, index) =>{
                    return <img src= {image} key={index} alt="productgalleries" className="w-[300px] h-[300px] object-cover cursor-pointer border hover:scale-105 transition" id={index} onClick={() => handleImageClick(image, index)}/>
                })}
            </div>
        </div>
    );
}

export default SingleProductComponent;