import { Center, OrbitControls } from '@react-three/drei'
import { Perf } from 'r3f-perf'
import { Text3D } from '@react-three/drei'
import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

export default function Experience()
{


    const array = [...Array(200)];
    const ref = useRef(); // mesh 200

    console.log(ref);

    useFrame((state,delta)=>{


        for(const item of ref.current.children){
            item.rotation.y += delta * 0.2
        }

        

    })
    

    return <>

        <Perf position="top-left" />

        <OrbitControls makeDefault />

        <Center>
            <Text3D 
            font={'./fonts/helvetiker_regular.typeface.json'}
            size={0.75}
            height={0.2}
            curveSegments={4}
            bevelEnabled
            bevelThickness={0.02}
            bevelSize={0.02}
            bevelOffset={0.02}
            bevelSegments={5}
            >
                The Mind Platform
                <meshNormalMaterial />
            </Text3D>
        </Center>

        
            <group ref={ref}>
                {
                        array.map((item,index)=>{
                        return (
                        <>
                        
                            <mesh 
                                key={index}
                                scale={ (0.2 + Math.random()) * 0.5  }
                                position={[
                                    (Math.random() - 0.5) * 14,
                                    (Math.random() - 0.5) * 14,
                                    (Math.random() - 0.5) * 14,
                                ]}
                                rotation={[
                                    Math.random() * Math.PI,
                                    Math.random() * Math.PI,
                                    0
                                ]}
                                
                                >
                                <boxGeometry />
                                <meshNormalMaterial />
                            </mesh>

                        </>
                        )
                        })
                }
            </group>
        

    </>
}