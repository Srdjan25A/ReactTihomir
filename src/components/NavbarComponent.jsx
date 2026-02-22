
import { useState } from 'react';
import logo from '../assets/react.svg'
import { GiHamburgerMenu } from "react-icons/gi";
import { FaWindowClose } from "react-icons/fa";


function NavbarComponent(){
    const [toggle, setToggle] = useState(false);

    function handleToggle(){
        setToggle(!toggle)
    }

    return(
        <div className='container h-[120px] flex items-center justify-between px-[20px]'>
            <img src={logo} alt="log" className='w-[100px] h-[100px]' />
            
            {/* desktop view */}
            <ul className='hidden lg:flex items-center justify-center gap-[10px]'>
                <li className='text-[20px] text-blue-500'>Home</li>
                <li className='text-[20px] text-blue-500'>About</li>
                <li className='text-[20px] text-blue-500'>Contact</li>
            </ul>

            {/* mobile view */}
            <div className='flex lg:hidden'>
                <GiHamburgerMenu size={40} onClick={handleToggle}/>

                {/* NOVI ELEMENT */}
                {toggle && <div className='absolute top-0 bottom-0 right-0 w-[300px] bg-blue-500'>
                        <FaWindowClose size={40} className='absolute top-[20px] left-[20px]' onClick={handleToggle}/>                       
                        <ul className='flex items-center gap-[10px] flex-col mt-[100px]'>
                            <li className='text-[20px] text-white'>Home</li>
                            <li className='text-[20px] text-white'>About</li>
                            <li className='text-[20px] text-white'>Contact</li>
                        </ul>
                </div>}
            </div>
        </div>
    );
}

export default NavbarComponent;