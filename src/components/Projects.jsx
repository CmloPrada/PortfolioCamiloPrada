import { projectsData } from "../utils/projectsData"

const Projects = () => {
    return (
        <>
            <section className='relative my-10 h-fit flex flex-col items-center w-full' id='projects'>

                    <div className='flex mt-8 items-center justify-center'>
                        <div className='relative rounded w-5/6 bg-background  p-0 md:p-3 lg:p-3 xl:p-10'>
                            <div className='grid grid-cols-1 mt-6 lg:mt-6 items-center place-items-center justify-center place-content-center'>
                                <div className='mb-5 col-span-2 p-5 sm:p-2 md:p-2  lg:col-span-1 lg:p-2 xl:p-2 rounded'>
                                                            
                                    <div className=' bg-secondary p-5 text-center rounded'>
                                        <p className='text-primary font-bold
                                            text-2xl
                                            md:text-2xl
                                            xl:text-3xl ms-1'>
                                            💻 Projects
                                        </p>
                                    </div>


                                    <div className='p-2 md:p-3 xl:p-0'>
                                        <div className='grid md:grid-cols-1 space-y-5  mt-10'>

                                            {projectsData.map((project) => (
                                                <a className='no-underline' href={project.link} target="_blank" rel="noopener noreferrer">
                                                    <div className='xl:flex md:justify-between rounded bg-neutral-600  
                                                        hover:bg-neutral-700 mt-3 items-center p-2'>
                                                        <div className='xl:w-[25%] '>
                                                            <img src={project.project_image}   
                                                            className="w-full h-auto object-contain"/>
                                                        </div>
                                                        <div className='xl:w-9/12'>
                                                            <div>
                                                                <div className='text-md sm:text-md md:text-lg xl:text-lg'>
                                                                    <p className='ms-4 text-white p-3 md:p-5 xl:p-0'>
                                                                        <span className='text-primary font-semibold'>
                                                                            {project.title}
                                                                        </span> 
                                                                        {project.description}
                                                                    </p>
                                                                </div>
                                                            </div>
                                                            <div className='p-3 md:p-5 xl:p-0'>
                                                                <div className='flex flex-wrap justify-center xl:justify-end me-5'>
                                                                    {project.stack.map((info) => (
                                                                        <button className='text-2xl p-2 bg-neutral-600 shadow 
                                                                            rounded-full ms-4 mt-3'
                                                                            title={info.title}>
                                                                            <img src={info.icon} 
                                                                                className='w-[23px] h-[23px] grayscale 
                                                                                hover:grayscale-0 transition-all'/>
                                                                        </button>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </a>
                                            ))}


                                        </div>
                                    </div>


                            </div>
                        </div>
                    </div>
                </div>

            </section>
        </>
    )
}

export default Projects