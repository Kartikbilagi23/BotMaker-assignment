import React from 'react'
import Feature from './Features'
import { feature } from "../data/feature"
import right from '../assets/images/right.svg'
import CategoryCard from './CategoryCard'
import Category from './Category'

const FeaturePage = () => {
    return (
        <div className='bg-zinc-900 p-12'>
            <h2 className=' text-left text-white font-bold text-3xl michroma-regular'>WHAT IS BOTLEAGUE?</h2>
            <div className='flex justify-around'>
            <div className="grid grid-cols-2 gap-8">
                {feature.map((item) => (
                    <Feature key={item.number} {...item} />
                ))}
            </div>
            <div>
                <img
                    src={right}
                    alt="BotLeague ecosystem"
                    className="mx-auto h-[45vh]"
                />
        </div>
            </div>
            <Category/>
        </div>
    )
}

export default FeaturePage