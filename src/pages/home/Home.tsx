function Home() {
    return (
        <>
            <div className="bg-blue-600 flex justify-center">
                <div className='container grid grid-cols-2 text-white'>
                    <div className="flex flex-col gap-4 items-center justify-center py-4">
                        <h2 className='text-5xl font-extrabold'>
                            FarmaGen
                        </h2>
                        <p className='text-xl'>
                            Se até o seu deploy precisa de saúde imagina você
                        </p> 
                    </div>

                    <div className="flex justify-center ">
                        <img
                            src="https://imgur.com/a/MTvd0xg.png"
                            alt="Imagem Página Home"
                            className='w-2/3'
                        />
                    </div>
                </div>
            </div>
        </>
    )
}

export default Home