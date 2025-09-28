import React, { useState } from 'react';
import Item from './item';
import { Menu, X } from 'lucide-react';

const navbarItems = [
  { id: 1, title: "Home", link: "/" },
  { id: 2, title: "About", link: "/about" },
  { id: 3, title: "Services", link: "/services" },
  { id: 4, title: "Blog", link: "/blog" },
  { id: 5, title: "Contact", link: "/contact" }
];


const Navbar = () => {
    const[open, setOpen] = useState(false)
    const links = navbarItems.map(item => <Item item={item}></Item>)
    return (
        <div className='flex justify-between items-center p-4'>
              <span className='md:hidden' onClick={() => setOpen(!open)} >
                {
                    open?<Menu className='md:hidden'></Menu>:<Menu className='md:hidden'></Menu>
                }
                 <ul className={`absolute left-3 ${open?'top-18':'-top-75'} duration-1000  bg-amber-300 rounded-xl p-4`}>
                    {
                        links
                    }
                 </ul> 
              </span>
              <h1 className='text-3xl'>My Navbar</h1>
              <ul className='md:flex hidden gap-8'>
                   {
                      links
                   }
              </ul>
              <button className='btn btn-primary'>Sign In</button>
        </div>
    );
};

export default Navbar;  
