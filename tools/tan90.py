"""Build the two orthographic tree renders for QUẬN 444 without external assets.
Run from project root with blender -b --factory-startup -t 3 -P tools/tan90.py
Outputs stay in qa/trees90 until the atlas has been visually checked.
"""
import bpy, math, random, os
from pathlib import Path
from mathutils import Vector as V
from math import sin, cos, tau, pi
from random import uniform as U, choice as pick, random as r

folder = Path.cwd() / 'qa' / 'trees90'
folder.mkdir(parents=True, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene

def unit(x, y, z): return V((x, y, z)).normalized()
def polar(a, d=1, z=0): return V((d*cos(a), d*sin(a), z))
def col(css):
    return tuple((int(css[i:i+2], 16)/255)**2.2 for i in (0,2,4))
def mul(c, n): return tuple(n*x for x in c)
def pal(s): return list(map(col, s.split()))

# Deliberately interrupted, asymmetric shapes laid out in metres. The vòm
# develops broad horizontal boughs and hanging aerial roots. The bougainvillea
# is lower and bends into several flowering whips.
def tree(bloom):
    random.seed((9171,13580)[bloom])
    verts, faces, inks = [], [], []
    up=V((0,0,1))
    greens = pal('265737 3d782e 366e2e 23583f 355a23 427146 548638 68843c')
    leaf = pal('15433d 15453b 206353 1a4d41 244a2f 3b692e 1c4540')
    bract = pal('f65e77 e95375 c22b58 cd1a4a a02762 d55179 ff9861')
    bark = pal('422725 392e23 4e3631 6b4834 38242a 604232 46302a 54443a')
    def face(idx, c):
        faces.append(idx)
        inks.append((*c,1.0))
    def tube(pts, rad, n=7, colors=bark, intensity=1., twist=.1):
        # Bark strips follow every bend of the trunk, not a texture billboard.
        pts=list(map(V,pts))
        bias=[mul(pick(colors),intensity*U(.77,1.2)) for _ in range(n)]
        rib=[U(.77,1.15) for _ in range(n)]
        axis=unit(1,.03,0)
        for i,(p,sz) in enumerate(zip(pts,rad)):
            d=(pts[min(i+1,len(pts)-1)]-pts[max(i-1,0)]).normalized()
            if abs(d.dot(axis)) > .99: axis=d.orthogonal()
            side=d.cross(axis).normalized()
            axis=side.cross(d).normalized()
            b=len(verts)
            for j in range(n):
                a=j*tau/n+i*twist
                verts.append(p+(axis*cos(a)+side*sin(a))*(rib[j]*sz))
            if i:
                for j in range(n):
                    k=(j+1)%n
                    face((b+j-n,b+k-n,b+k,b+j),mul(bias[j],U(.87,1.12)))
        face(tuple(range(b,b+n)),bias[-1])
    def blade(p,a,z,l,w,c,fold=.2,hang=.21,roll=0):
        # Eight connected facets on a non-planar blade with warm tip and
        # strongly readable midrib. Half widths are given in metres.
        d=polar(a,1,z).normalized()
        u=polar(a+pi/2)
        n=d.cross(u)
        u,n=u*cos(roll)+n*sin(roll),n*cos(roll)-u*sin(roll)
        b=len(verts)
        verts.append(p)
        for t,s in ((.36,1),(.74,.7)):
            center=p+d*(l*t)-n*(hang*l*t*t)
            edge=center+n*(w*fold*s)
            verts.extend([edge-u*(w*s), center, edge+u*(w*s)])
        verts.append(p+d*l-n*(hang*l*1.15))
        face((b,b+1,b+2),c)
        face((b,b+2,b+3),mul(c,.77))
        face((b+1,b+4,b+5,b+2),mul(c,1.04))
        face((b+2,b+5,b+6,b+3),mul(c,.86))
        face((b+4,b+7,b+5),mul(c,1.28))
        face((b+5,b+7,b+6),mul(c,1.1))
    def spray(p, size, a, hot, sheen):
        c=pick(bract if hot else greens if sheen else leaf)
        for k in range(12 if hot else 15):
            bearing=k*2.4+a
            pitch=1.3-k*.12+U(-.24,.14)
            offset=polar(bearing, size*U(.1,.4), size*U(.04,.28)*pitch)
            blade(p+offset, bearing, pitch, U(.51,1.02)*size,
                  U(.14,.29 if hot else .21)*size, mul(c,U(.7,1.28)),
                  U(.15,.55), U(.12,.45), U(-.8,.8))
        if hot and r()<.5:
            for k in range(3):
                blade(p+up*size*.5,a+k*tau/3,.6,size*.22,size*.08,col('ffbe66'))
    root=V((0,0,0))
    major= .27 if bloom else .44
    trunk=[root, V((.025,0,.33)),V((-.12,-.02,.76)),V((-.14,.06,1.23)),
           V((.06,.03,1.76)),V((.11,.02,2.25)),V((-.12,.08,2.72)),V((-.27,.05,3.65))]
    tube(trunk,[major*k for k in (1.48,.92,.85,.86,.79,.56,.38,.26)],19)
    # Exposed roots and intertwined ribs of the ficus.
    for i in range(14):
        a=i*tau/14
        foot=polar(a, U(.45,.81) * (.73 if bloom else 1),.01)
        rib=[foot,foot*.77+up*.052,polar(a,major*1.24,.2)]
        height=random.randint(3,6)
        for k in range(1,height+1):
            rib.append(trunk[k]+polar(a+(k-1)*.22,major*(1-k*.088)))
        tube(rib,[.012,.052,major*.34]+[major*(.34-.24*j/height) for j in range(1,height+1)],7)
    def tendril(p, length, green):
        a=r()*tau
        pts=[p+polar(a+.9*j,.038,-length*j/7) for j in range(8)]
        tube(pts,[.017-j*.0015 for j in range(8)],4,leaf if green else bark,intensity=1.45)
        if green:
            for k in range(2,8):
                blade(pts[k],a+k*pi,U(-.6,-.15),U(.12,.27),.055,pick(greens))
    # Each branch is shaped separately to break up the silhouette.
    if bloom:
        limbs=[(-164,1.87,3.05),(-112,1.33,3.87),(-42,1.7,2.76),
               (8,1.74,3.9),(54,1.45,3.45),(114,1.35,3.79),
               (166,1.65,4.23),(-45,.79,4.3),(16,.46,4.87)]
    else:
        limbs=[(-162,2.14,3.05),(-112,1.67,3.91),(-36,2.04,3.53),
               (10,2.13,3.83),(55,1.85,3.51),(104,1.7,4.17),
               (153,1.95,4.08),(-41,.92,4.35),(-128,.8,4.56),(42,.44,4.96)]
    for j,(deg,dist,h) in enumerate(limbs):
        a=math.radians(deg)
        origin=trunk[3 if j<3 else 4 if j<7 else 5]
        end=polar(a,dist,h)
        bend=polar(a+pi/2,U(-.36,.36))
        branch=[origin,origin.lerp(end,.31)+bend+up*.2,
                origin.lerp(end,.58)+bend*.92+up*.04,origin.lerp(end,.77)+bend*.55-up*.1,end]
        tube(branch,[major*k for k in (.55,.455,.303,.19,.095)],10)
        if not bloom and j<7:
            for k in range(random.randint(3,5)):
                f=U(.06,.95)
                tendril(branch[1].lerp(branch[2],f),U(.47,1.4),r()<.43)
        for k in range(6):
            ang=k*tau/6+a+U(-.2,.2)
            size=U(.53,.92) if bloom else U(.62,.97)
            center=end+polar(ang,size*.79,U(-.25,.45)) if k!=5 else end+up*.49
            twig=branch[-3 if k%2 else -2]
            joint=twig.lerp(center,.55)+polar(ang,.17,-.12)
            tube([twig,joint,center],[.054,.04,.016],6)
            hot=bloom and (k==5 or r()<.55)
            for m in range(12):
                bearing=m*2.4+ang
                s=m/11
                loc=center+polar(bearing,size*(.64-.32*s**3),size*(s-.29)*.91)
                # Dark inner leaves give thickness to the brighter crown.
                spray(loc,size*U(.31,.49),bearing,hot and m>3,m>5)
            if k%3==0:
                tendril(center+polar(ang,size*.46),U(.58,1.03),True)
            if hot and k%2==0:
                p=center+polar(ang,size*.66)
                for i in range(5):
                    p+=polar(ang,.05,-.124)
                    spray(p,U(.26,.36)-i*.023,ang,i!=2,True)
    if not bloom:
        for i in range(9):
            p = V((.44+i*.132, .03-.094*i, 1.89+i*.118))
            a = i*2.4
            length=U(.065,.137)
            points=[p+polar(a+k*.5,.022, -k*length) for k in range(9)]
            tube(points,[.024*.89**k for k in range(9)],5,bark,intensity=1.2)
            if i%3==2:
                for j in range(1,9):
                    blade(points[j],j*2.44,-.61,U(.09,.19),.052,pick(greens))
    for i in [0,2,3,5] if not bloom else [1,2,5]:
        for j in range(9):
            a = 3.1+i*.43+j*.09
            p = trunk[j//2].lerp(trunk[j//2+1],(j%2)/2) + polar(a,major*(1.05-j*.037))
            blade(p, a+(-.61 if j%2 else .62),U(.15,.75),U(.105,.27),.06,pick(greens),.24,.55)

    for j in range(17):
        a=j*2.4
        spray(polar(a,U(.3,.52),.03),U(.15,.36),a,bloom and r()<.19,r()<.45)
    mesh=bpy.data.meshes.new('Bông giấy' if bloom else 'Cây đa')
    mesh.from_pydata(verts,[],faces)
    mesh.update()
    attr=mesh.color_attributes.new('albedo','FLOAT_COLOR','CORNER')
    attr.data.foreach_set('color',[ch for face,c in zip(faces,inks) for _ in face for ch in c])
    obj=bpy.data.objects.new(mesh.name,mesh)
    scene.collection.objects.link(obj)
    mesh.materials.append(mat)
    return obj

def light(name, kind, pos, color, power, size):
    l=bpy.data.lights.new(name,kind)
    o=bpy.data.objects.new(name,l)
    scene.collection.objects.link(o)
    o.location=V(pos)
    o.rotation_euler=(V((0,0,2.5))-o.location).to_track_quat('-Z','Y').to_euler()
    l.energy=power
    l.color=color
    if kind=='SUN': l.angle=size
    else: l.shadow_soft_size=size
    return o

scene.world=bpy.data.worlds.new('Đêm')
scene.world.color=(.22,.38,.52)
scene.render.engine='CYCLES'
scene.cycles.samples=int(os.getenv('SAMPLES','14'))
scene.cycles.use_denoising=False
scene.cycles.max_bounces=1
scene.cycles.use_adaptive_sampling=False
scene.render.resolution_x=scene.render.resolution_y=int(os.getenv('RES','672'))
scene.render.resolution_percentage=100
scene.render.film_transparent=True
scene.render.image_settings.file_format='PNG'
scene.render.image_settings.color_mode='RGBA'
scene.view_settings.view_transform='Standard'
scene.view_settings.look='None'
cam=bpy.data.cameras.new('Quận 444')
scene.camera=bpy.data.objects.new('Camera',cam)
scene.collection.objects.link(scene.camera)
cam.type='ORTHO'
cam.ortho_scale=8.6
fwd=V((-.28,-.96,.62/.88)).normalized()
scene.camera.location=V((0,0,3.46))+fwd*25
scene.camera.rotation_euler=(-fwd).to_track_quat('-Z','Y').to_euler()
mat=bpy.data.materials.new('Lá · matte')
mat.use_nodes=True
nodes=mat.node_tree.nodes
links=mat.node_tree.links
m=nodes.new('ShaderNodeBsdfDiffuse')
m.inputs['Roughness'].default_value=.99
attr=nodes.new('ShaderNodeVertexColor')
attr.layer_name='albedo'
links.new(attr.outputs['Color'],m.inputs['Color'])
links.new(m.outputs[0],nodes.get('Material Output').inputs[0])
light('Nắng','SUN',(-5,-1,8),(1,.79,.5),4.9,.17)
light('Viền','SUN',(2.3,6,4.2),(.35,.9,1),6.3,.23)
light('Đèn','POINT',(-3.4,-2.4,2.8),(1,.48,.16),880,.7)
light('Hắt nước','POINT',(2.7,-1.6,1.3),(.14,.65,.78),215,.9)
light('Hắt tường','POINT',(-1.1,-1.6,1.6),(1,.56,.21),65,.83)
for i in (0,1):
    obj=tree(i)
    scene.render.filepath=str(folder / ('tree-%s.png'%i))
    bpy.ops.render.render(write_still=True)
    bpy.data.objects.remove(obj,do_unlink=True)

# Pack and resample the orthographic render for the game. Keep a transparent
# gutter at each seam, and keep the root at (168, 228.5) in either 336x256 cell.
if scene.render.resolution_x == 672:
    import subprocess
    subprocess.run(['convert',str(folder/'tree-0.png'),str(folder/'tree-1.png'),
        '-crop','672x512+0+100','+repage','+append','-resize','672x256!',
        '-define','webp:lossless=true',str(folder/'tan90.webp')],check=True)
