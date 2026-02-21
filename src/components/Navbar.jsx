

function Navbar(){

    let array = ['Home', 'About', 'Contact', 'Gallery']
    
    return(
        <nav className="container flex flex-col gap-[20px] sm:gap-[0px] sm:flex-row justify-center items-center sm:flex bg-red-500 h-[100px] sm:items-center sm:justify-between mx-auto">
            <h1>Alpha Code</h1>
            <ul className="flex items-center gap-[20px]">
                {array.map((nav, index)=>{
                    return <li key={index}>{nav}</li>
                })}
            </ul>
        </nav>
    );
}
export default Navbar;