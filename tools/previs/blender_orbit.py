"""Fixed, local-only graybox pilot. Run inside trusted Blender, not system Python."""
import sys
import math
from pathlib import Path
import bpy
from mathutils import Vector

args = sys.argv[sys.argv.index("--")+1:] if "--" in sys.argv else []
if not args or len(args) > 2 or (len(args) == 2 and args[1] != "--render"):
    raise SystemExit("Usage: blender ... -- OUTPUT_DIR [--render]")
out = Path(args[0]).expanduser().resolve()
out.mkdir(parents=True, exist_ok=True)
if any(out.iterdir()):
    raise SystemExit("Output directory must be empty; refusing overwrite")
frames = out / "frames"
frames.mkdir()

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.engine = "BLENDER_WORKBENCH"
scene.display.shading.light = "STUDIO"
scene.display.shading.color_type = "MATERIAL"
scene.display.shading.show_shadows = True
scene.display.shading.show_cavity = True
scene.render.resolution_x = 540
scene.render.resolution_y = 960
scene.render.resolution_percentage = 100
scene.render.fps = 24
scene.frame_start = 1
scene.frame_end = 120

def material(name, rgb):
    m = bpy.data.materials.new(name)
    m.diffuse_color = (*rgb, 1)
    return m

def assign(obj, name, mat):
    obj.name = name
    obj.data.materials.append(mat)
    return obj

bpy.ops.mesh.primitive_cylinder_add(vertices=64, radius=0.55, depth=1.6, location=(0,0,0.8))
product = assign(bpy.context.object, "Product proxy", material("Product gray", (.48,.52,.56)))
bevel = product.modifiers.new("Rounded edges", "BEVEL")
bevel.width = .06
bevel.segments = 3
bpy.ops.mesh.primitive_cylinder_add(vertices=64, radius=1.15, depth=.16, location=(0,0,-.08))
assign(bpy.context.object, "Pedestal", material("Pedestal gray", (.24,.26,.29)))
bpy.ops.mesh.primitive_plane_add(size=200, location=(0,0,-.17))
assign(bpy.context.object, "Ground", material("Floor gray", (.14,.15,.17)))

bpy.ops.object.camera_add()
cam = bpy.context.object
cam.name = "Orbit camera"
cam.data.lens = 48
scene.camera = cam
# Sample deterministic positions every frame, tracking the product center.
target = Vector((0,0,.8))
for frame in range(scene.frame_start, scene.frame_end + 1):
    t = (frame-1)/(scene.frame_end-1)
    a = math.radians(-55 + 110*t)
    cam.location = (5.2*math.cos(a), 5.2*math.sin(a), 2.4)
    cam.rotation_euler = (target-cam.location).to_track_quat("-Z","Y").to_euler()
    cam.keyframe_insert(data_path="location", frame=frame)
    cam.keyframe_insert(data_path="rotation_euler", frame=frame)
scene.frame_set(1)
scene.render.image_settings.file_format = "PNG"
scene.render.filepath = str(frames / "frame_")
bpy.ops.wm.save_as_mainfile(filepath=str(out / "orbit.blend"))
print("Saved local graybox scene:", out / "orbit.blend")
if len(args) == 2:
    bpy.ops.render.render(animation=True)
    expected = [frames / ("frame_%04d.png" % i) for i in range(1,121)]
    if not all(p.is_file() and p.stat().st_size > 0 for p in expected):
        raise RuntimeError("Incomplete PNG sequence")
    print("Verified 120 nonempty frames")
