import React, { useEffect, useState } from 'react'

const NumberBackground = ({quantity}) => {

    return (
            <div className={`absolute xl:mt-5 w-full h-full overflow-hidden pointer-events-none`}>

                {Array.from({ length: quantity }).map((_, index) => (
                    <>
                        <div className="flex whitespace-nowrap animate-[moveLeftContinuous_30s_linear_infinite]" key={index}>
                            <p className='text-white opacity-5 text-[8rem] md:text-[10rem] lg:text-[8rem] xl:text-[9rem]'>
                            0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1
                            0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1
                            </p>
                            <p className='text-white opacity-5 text-[8rem] md:text-[10rem] lg:text-[8rem] xl:text-[9rem]'>
                            0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1
                            0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1
                            </p>
                        </div>
                        <div className="flex whitespace-nowrap animate-[moveRight_30s_linear_infinite]" key={index}>
                            <p className='text-white opacity-5 text-[8rem] md:text-[10rem] lg:text-[8rem] xl:text-[9rem]'>
                            0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1
                            0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1
                            </p>
                            <p className='text-white opacity-5 text-[8rem] md:text-[10rem] lg:text-[8rem] xl:text-[9rem]'>
                            0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1
                            0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1
                            </p>
                        </div>  
                    </>
                ))}
            </div>
    )
}

export default NumberBackground