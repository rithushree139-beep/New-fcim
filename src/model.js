import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

// A strip-lit photography studio. Values above 1 give the metal bright highlights.
export function studio(renderer) {
  const w = 1024, h = 512
  const radiance = new Uint16Array(4*w*h)
  const smooth = x => {x=Math.min(Math.max(x,0),1); return x*x*(3-2*x)}
  const box = (x,y,width,height,edge) => smooth((width-Math.abs(x))/edge)*smooth((height-Math.abs(y))/edge)
  for(let j=0,k=0;j<h;j++){
    const y=j/h*2-1
    for(let i=0;i<w;i++){
      const x=i/w*2-1
      let l=.025 + .94*smooth((-y-.11)*4) + .45*smooth((y-.03)*3)
      l+=box(x-.42,y-.49,.36,.21,.12)*1.85
      l+=box(x+.64,y-.25,.23,.3,.055)*1.7
      l+=box(x+.35,y-.2,.025,.37,.01)*4
      l+=box(x-.85,y-.22,.14,.16,.018)*2.8
      l+=box(x+.04,y+.12,.075,.5,.025)*2
      l+=box(x-.35,y+.21,.36,.045,.03)*1.25
      l*=1-.98*box(x+.27,y+.36,.36,.08,.025)
      l*=1-.97*box(x-.08,y-.16,.19,.07,.035)
      l*=1-.94*box(x-.57,y-.06,.23,.12,.009)
      l*=1-.97*box(x-.7,y-.53,.7,.12,.095)
      l*=1-.98*box(x-.32,y+.13,.17,.075,.02)
      l*=1-.8*box(x+.45,y-.48,.28,.12,.08)
      l*=1-.95*box(x-.65,y+.53,.42,.06,.025)
      for(let c of [.99,1,1.028,0]) radiance[k++]=T.DataUtils.toHalfFloat(c?l*c:1)
    }
  }
  const env = new T.DataTexture(radiance,w,h,T.RGBAFormat,T.HalfFloatType)
  env.mapping=T.EquirectangularReflectionMapping
  env.needsUpdate=true
  const pmrem=new T.PMREMGenerator(renderer)
  const target=pmrem.fromEquirectangular(env)
  env.dispose()
  pmrem.dispose()
  return target
}

export function megaphone() {
  const model = new T.Group()
  const standard = (color,metalness,roughness,opts={}) => new T.MeshStandardMaterial({color,metalness,roughness,...opts})
  const aluminum=standard(0xd8d8d9,.98,.172,{vertexColors:true})
  const bright=standard(0xfefefe,1,.13)
  const gunmetal=standard(0x444445,.8,.29)
  const grip=standard(0x303031,.24,.42)
  const black=standard(0x080809,.05,.55)
  const accent=standard(0xff3b0a,.23,.25)
  const cone=standard(0xff3b0a,.29,.28,{vertexColors:true})
  const dark=standard(0x363637,.54,.28,{vertexColors:true})
  function mesh(g,m,p=model){
    const obj=new T.Mesh(g,m)
    p.add(obj)
    return obj
  }
  function spin(points,m,parent=model,n=112){
    const g=new T.LatheGeometry(points.map(([x,r])=>new T.Vector2(r,x)),n)
    if(m.vertexColors) {
      const colors=[]
      for(let i=0;i<=n;i++) for(const [,,v=1] of points) colors.push(v,v,v)
      g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
    }
    g.rotateZ(-Math.PI/2)
    return mesh(g,m,parent)
  }
  function ring(x,r,s,m,p=model){
    const g=new T.TorusGeometry(r,s,10,112)
    g.rotateY(Math.PI/2)
    const o=mesh(g,m,p)
    o.position.x=x
    return o
  }
  function box(p,m,x,y,z,w,h,d,r){
    const o=mesh(new RoundedBoxGeometry(w,h,d,3,r),m,p)
    o.position.set(x,y,z)
    return o
  }
  // Turned aluminium shell, flared acoustic horn and rolled bump guard
  const shell=[[-.985,.51,.14],[-.93,.55,.45],[-.84,.568,.8],[-.7,.603],[-.5,.658],[-.2,.755],[.15,.887],[.5,1.026],[.88,1.19],[1.15,1.32,.95],[1.23,1.36,.6],[1.3,1.397,.16]]
  spin(shell,aluminum)
  spin([[1.41,1.336,.8],[1.36,1.317,.97],[1.28,1.28],[1.01,1.15,.79],[.72,1.02,.51],[.4,.88,.33],[.15,.77,.22],[-.07,.69,.16],[-.32,.6,.32],[-.6,.51,.18],[-.81,.46,.045],[-.9,.4,.01],[-.9,0,0]],cone)
  spin([[1.245,1.37],[1.25,1.409],[1.265,1.435],[1.3,1.448],[1.44,1.448],[1.472,1.44],[1.496,1.418],[1.506,1.386],[1.503,1.35],[1.492,1.327],[1.47,1.315],[1.44,1.311],[1.394,1.33],[1.245,1.37]],accent)
  ring(1.237,1.371,.022,gunmetal)
  ring(1.219,1.364,.012,bright)
  ring(1.405,1.447,.003,accent)
  // Inner driver
  spin([[-.86,.29,.08],[-.45,.285,.28],[.15,.266,.53],[.64,.25,.8],[.88,.246,.8],[.91,.232,.25]],dark)
  spin([[.895,.23],[.904,.25],[.93,.252],[.945,.243],[.956,.224],[.955,0]],bright)
  spin([[.947,.23],[.966,.214],[.98,.183],[.988,.135],[.991,0]],grip)
  ring(.97,.19,.006,black)
  const holes=new T.InstancedMesh(new T.CircleGeometry(.009,8).rotateY(Math.PI/2),black,127)
  const matrix=new T.Matrix4()
  let k=0
  for(let i=0;i<=6;i++){
    for(let j=0;j<Math.max(1,i*6);j++){
      const r=i*.027, theta=j*Math.PI*2/(6*i || 1)
      holes.setMatrixAt(k++,matrix.makeTranslation(.9925-.33*r*r,r*Math.cos(theta),r*Math.sin(theta)))
    }
  }
  model.add(holes)
  // Rear housing, rubber seals, ventilation and silver detailing
  spin([[-2.02,0],[-2.02,.375],[-2.013,.425],[-1.997,.452],[-1.973,.48],[-1.94,.492],[-1.87,.499],[-1.84,.499],[-1.81,.48],[-1.79,.47],[-1.045,.513],[-.97,.515],[-.933,.48],[-.93,0]],grip)
  ring(-1.84,.483,.017,black)
  spin([[-1.826,.45,.23],[-1.815,.493,.68],[-1.79,.51,.97],[-1.76,.515],[-1.22,.547],[-1.17,.546,.83],[-1.15,.51,.24]],dark)
  for(let i=0;i<7;i++) ring(-1.743+i*.046,.514+i*.0027,.012,black)
  spin([[-1.183,.52],[-1.169,.554],[-1.15,.565],[-1.03,.565],[-1.01,.547],[-1,.51]],gunmetal)
  ring(-1.151,.562,.009,bright)
  ring(-1.039,.563,.008,bright)
  ring(-.992,.534,.025,black)
  ring(-.948,.54,.023,bright)
  ring(-.92,.546,.018,gunmetal)
  ring(-1.42,.532,.013,accent)
  for(let i=0;i<7;i++) ring(-2.019,.085+.04*i,.012,black)

  const handle=new T.Group()
  model.add(handle)
  handle.position.set(-1.1,-.42,0)
  handle.rotation.z=-.23
  box(handle,grip,0,-.178,0,.662,.39,.505,.108)
  box(handle,gunmetal,.01,-.36,0,.55,.09,.45,.039)
  box(handle,grip,0,-.963,0,.437,1.365,.406,.115)
  box(handle,grip,0,-1.59,0,.48,.205,.45,.069)
  box(handle,black,0,-1.663,0,.477,.046,.442,.021)
  box(handle,grip,0,-1.697,0,.47,.07,.441,.033)
  box(handle,black,.19,-.61,0,.117,.472,.307,.04)
  box(handle,accent,.251,-.62,0,.145,.389,.254,.055).rotation.z=.13
  for(let i=0;i<9;i++) box(handle,black,.015,-.956-i*.055,0,.42,.022,.41,.011)
  for(let side of [-1,1]){
    for(const [x,y,z] of [[-.176,-.18,.25],[.173,-.18,.25],[0,-1.589,.223]]){
      const screw=mesh(new T.CylinderGeometry(.036,.036,.009,24),gunmetal,handle)
      screw.rotation.x=Math.PI/2
      screw.position.set(x,y,z*side)
      box(handle,black,x,y,(z+.005)*side,.046,.008,.005,.002).rotation.z=.7
    }
  }

  // Screen print wrapped around the tapered shell
  const label=document.createElement('canvas')
  label.width=1024;label.height=360
  const ctx=label.getContext('2d')
  ctx.fillStyle='#0b0b0c'
  ctx.font='900 308px Inter, Arial'
  ctx.letterSpacing='-17px'
  ctx.translate(65,0)
  ctx.transform(1,0,-.12,1,0,0)
  ctx.fillText('FCIM',0,286,920)

  const tex=new T.CanvasTexture(label)
  tex.colorSpace=T.SRGBColorSpace
  tex.anisotropy=4
  const ink=standard(0x111111,.12,.48,{map:tex,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1})
  const width=1.22
  for(let side of [1,-1]){
    const plane=new T.PlaneGeometry(1,1,44,12)
    const pos=plane.attributes.position
    for(let i=0;i<pos.count;i++){
      const x=pos.getX(i)*width*side+.04
      const j=shell.findIndex(pt=>pt[0]>=x)
      const [x0,r0]=shell[j-1], [x1,r1]=shell[j]
      const r=r0+(r1-r0)*(x-x0)/(x1-x0)+.003
      const a=pos.getY(i)*.325/r+.302
      pos.setXYZ(i,x,r*Math.sin(a),side*r*Math.cos(a))
    }
    plane.computeVertexNormals()
    mesh(plane,ink)
  }
  return {model, setColor(hex){accent.color.set(hex);cone.color.set(hex)}}
}
