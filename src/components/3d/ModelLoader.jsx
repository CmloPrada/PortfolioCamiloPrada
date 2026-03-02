import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment,Float,OrbitControls } from '@react-three/drei'
import { SphereGeometry } from 'three'
import ModelMesh from './mesh/ModelMesh'

const ModelLoader = () => {
    return (
        <div className='translate-y-[-5rem] w-[30vh] h-[30vh] 
                        sm:translate-y-[-5rem] sm:w-[30vh] sm:h-[30vh]
                        md:translate-y-[-5rem] md:w-[35vh] md:h-[35vh] 
                        lg:w-[30vh] lg:h-[30vh] lg:translate-x-[0rem] lg:translate-y-[-2rem]
                        xl:w-[40vh] xl:h-[40vh] xl:translate-x-[8rem] xl:translate-y-[2rem]'>
            <Canvas camera={{fov: 20, position: [0, 5, -950]}}>
                <Suspense fallback={null}>
                    <directionalLight position={[10, 10, 5]} intensity={3} color={'#6577eb'}/>
                    <directionalLight position={[-10, -10, -5]} intensity={3} color={'#6577eb'}/>
                    <directionalLight position={[5, 0, -5]} intensity={4} color={'#6577eb'} />
                    <directionalLight position={[0, 0, 0]} intensity={4} color={'#6577eb'} />
                    <directionalLight position={[-5, 0, 5]} intensity={4} color={'#6577eb'}/>
                    <directionalLight position={[-10, 0, 5]} intensity={8} color={'#6577eb'}/>
                    <Float  speed={10}>
                        <ModelMesh/>
                    </Float>
                </Suspense>
            </Canvas>
        </div>
    )
}

export default ModelLoader