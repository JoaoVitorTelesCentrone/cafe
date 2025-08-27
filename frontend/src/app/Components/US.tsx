import Image from 'next/image'
import React from 'react'

import logo from '../Assets/logo.png'

const US = () => {
  return (
    <div className='p-16 bg-secondary'>
        <Image className='border-2 border-white' alt='' src={logo} />
    </div>
  )
}

export default US