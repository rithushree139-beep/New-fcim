import * as T from 'three'
import { studio,megaphone } from './model.js'

export function mount(host,hex) {
 const renderer=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true,powerPreference:'low-power'})
 renderer.toneMapping=T.NeutralToneMapping
 const scene=new T.Scene(), camera=new T.PerspectiveCamera(30,1,.1,50)
 camera.position.z=10
 const env=studio(renderer)
 scene.environment=env.texture
 scene.environmentIntensity=.9
 const light=new T.DirectionalLight(0xffffff,1.15)
 light.position.set(-4,7,4)
 const {model,setColor}=megaphone()
 scene.add(light,model)
 model.position.set(-.18,.32,0)
 setColor(hex)
 const canvas=renderer.domElement
 canvas.ariaHidden='true'
 host.append(canvas)
 let width
 function draw(yaw,tilt){
   const w=host.clientWidth
   if(w!==width){
     width=w
     renderer.setPixelRatio(Math.min(devicePixelRatio,w<600?1.5:2))
     renderer.setSize(w,w,false)
     camera.aspect=1
     camera.updateProjectionMatrix()
   }
   model.rotation.set(0,-.656+yaw,.34+tilt,'ZYX')
   renderer.render(scene,camera)
 }
 function dispose(){
   canvas.remove()
   const materials=new Set()
   model.traverse(o=>{if(o.isMesh){o.geometry.dispose();materials.add(o.material);if(o.isInstancedMesh)o.dispose()}})
   materials.forEach(m=>{m.map?.dispose();m.dispose()})
   env.dispose()
   renderer.dispose()
 }
 return {dispose,draw,canvas,setColor}
}
