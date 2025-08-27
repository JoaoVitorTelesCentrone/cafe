import React from 'react'

import icon1 from '../Assets/icon1.png'
import icon2 from '../Assets/icon2.png'
import icon3 from '../Assets/icon3.png'
import Image from 'next/image'

const Values = () => {
  return (
    <div className='p-8 bg-primary flex  justify-around'>
        <div className='justify-center'>
            <Image alt='' src={icon1} />
            <h1 className="text-tertiary text-center text-4xl font-bold mt-14 max-w-[400px]">The passionate cup of coffe Your favorite coffe delivered at home</h1>
        </div>

        <div className='justify-center'>
            <Image alt='' src={icon2} />
            <h1 className="text-tertiary text-center text-4xl font-bold mt-32 max-w-[400px]">The passionate cup of coffe Your favorite coffe delivered at home</h1>
        </div>

        <div className='justify-center'>
            <Image alt='' src={icon3} />
            <h1 className="text-tertiary text-center text-4xl font-bold mt-14 max-w-[400px]">The passionate cup of coffe Your favorite coffe delivered at home</h1>
        </div>
    </div>
  )
}

export default Values