import { tecnologiesData } from '../utils/tecnologiesData'

const Tecnologies = () => {
    return (
        <>
            <section className='relative my-10 h-fit flex flex-col items-center w-full' id='tech'>

                <div className='w-full flex mt-5 items-center justify-center'>
                    <div className='relative rounded w-5/6 bg-background p-5 md:p-5 lg:p-5 xl:p-14'>

                        <div className=' bg-secondary p-5 text-center'>
                            <p className='text-primary  font-bold
                                text-2xl
                                md:text-2xl
                                xl:text-3xl ms-1'>
                                🚀 My stack
                            </p>
                        </div>


                        <div className='mt-14'>
                            <div className='grid grid-rows-1 '>
                                <div className='p-8 bg-neutral-700 rounded-md shadow-lg'>
                                    {tecnologiesData.map((tech) => (
                                        <div id={tech.id} className='my-3'>
                                            <h4 className='text-primary  text-lg md:text-xl mb-5 underline font-bold'>
                                                {tech.title}
                                            </h4>
                                            <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3'>
                                                {tech.stack.map((data) => (
                                                    <div className='p-3 rounded-lg bg-neutral-600 hover:scale-105 transition-all  my-4 
                                                        transform' title={data.title}>
                                                        <img src={data.icon} 
                                                            className='w-16 h-18 xl:w-24 xl:h-24 grayscale 
                                                            hover:grayscale-0 transition-all mx-auto'/>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
        </>
    )
}

export default Tecnologies