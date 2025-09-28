import React from 'react';

const Item = ({item}) => {
    return (
        <div>
             <li className='text-xl hover:bg-amber-500 p-3 rounded-xl'><a href={item.link}>{item.title}</a></li>
        </div>
    );
};

export default Item;