import React from 'react'

const DropdownNav = () => {
    return (
        <div className='p-3 bg-light-gray lg:hidden'>
            <ul className={`text-white uppercase`}>
                <li className='m-3'>
                    <a className='no-underline' href='#about'>
                        <span className='hover:border-b-4 border-primary transition-colors font-semibold'>
                            Sobre mi
                        </span>
                    </a> 
                </li>
                <li  className='m-3'> 
                    <span className='hover:border-b-4 border-primary transition-colors font-semibold'>
                        Proyectos
                    </span>
                </li>
            </ul>
        </div>
    )
}

export default DropdownNav