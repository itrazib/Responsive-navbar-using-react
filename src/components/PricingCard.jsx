import React, { use } from 'react';
import Card from './Card';

const PricingCard = ({pricingPromise}) => {
    const cards = use(pricingPromise)
    console.log(cards)
    return (
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8 mt-5 p-5'>
             {
                cards.map(card => <Card card={card}></Card>)
             }
        </div>
    );
};

export default PricingCard;