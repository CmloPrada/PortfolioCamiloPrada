const Footer = () => {
    return (
        <>
            <div className='p-6 text-center bg-background text-white'>
                <p className='text-lg
                            md:text-2xl 
                            lg:text-lg'>
                    © Camilo Prada - {new Date().getFullYear()}
                </p>
            </div>
        </>
    )
}

export default Footer