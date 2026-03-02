import Photo from '../../src/assets/foto.png'
import Navbar from './Navbar'
import { FaArrowAltCircleDown, } from 'react-icons/fa'

const FirstSection = () => {
    return (
        <section className="my-4 w-full flex flex-col">

            <Navbar />

            {/* Contenido centrado */}
            <div className="flex items-center mt-8 justify-center">
                <div className="w-5/6 bg-background p-12 text-white rounded">
                    <div className="flex flex-col  gap-10 md:flex-row md:gap-20 justify-center  items-center">
                        <div>
                            <p className='text-lg text-center md:text-xl xl:text-2xl'>
                                <span className='text-primary text-2xl font-bold  xl:text-4xl'>
                                    Hi, 
                                </span><br/>My name is Camilo Prada and <br/>im a <span className='text-primary font-bold underline'>Fullstack </span>
                                developer.

                                <a  type='button' 
                                    className='bg-primary hidden text-xl hover:bg-secondary 
                                    xl:flex items-center justify-center
                                    hover:underline cursor-pointer 
                                    mt-5 text-white p-3 rounded' href="#about">
                                        <FaArrowAltCircleDown/>
                                        <span className='mx-2'>Learn more</span>
                                </a>
                            </p>

                        </div>
                        <div>
                            <img className= ' rounded-full' 
                            src={Photo} width={400} height={400}/>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default FirstSection