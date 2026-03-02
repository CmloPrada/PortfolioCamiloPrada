import { useLoader } from "@react-three/fiber";
import { MTLLoader } from 'three/examples/jsm/loaders/MTLLoader'
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader'
import { FBXLoader } from 'three/examples/jsm/loaders/FBXLoader.js'

const ModelMesh = () => {
    const obj = useLoader(OBJLoader, '/models/react/react.obj');

    return (
      <mesh scale={[0.65,0.65,0.65,0.65]} position={[0,0,0]}  rotation={[0,0,0]}  castShadow>
        <primitive object={obj} />
      </mesh>
    );
};

export default ModelMesh

