"""v0 digital twin: single-photo 2.5D relief mesh (MiDaS depth) -> GLB.
Usage: python build_v0.py <photo.jpg> <midas model-small.onnx> <out_dir>
shortcut: one profile photo gives depth only for the visible side; needs multi-view photos or a face-model fit for a real full 3D head.
"""
import sys, os, numpy as np, onnxruntime as ort, trimesh
from PIL import Image
from scipy import ndimage

photo, model, out = sys.argv[1:4]
os.makedirs(out, exist_ok=True)
img = Image.open(photo).convert("RGB")
W, H = img.size

# MiDaS small: 256x256, ImageNet norm, output = relative inverse depth (bigger = closer)
x = np.asarray(img.resize((256, 256), Image.BICUBIC), np.float32) / 255.0
x = ((x - [0.485, 0.456, 0.406]) / [0.229, 0.224, 0.225]).transpose(2, 0, 1)[None].astype(np.float32)
sess = ort.InferenceSession(model)
d = sess.run(None, {sess.get_inputs()[0].name: x})[0].squeeze()

# mesh grid resolution (keeps GLB small)
gw = 320; gh = round(gw * H / W)
d = np.asarray(Image.fromarray(d.astype(np.float32)).resize((gw, gh), Image.BICUBIC))
d = (d - d.min()) / (d.max() - d.min())

# person mask: background wall is the far plane; keep largest connected blob
mask = d > np.percentile(d, 35)
mask = ndimage.binary_opening(mask, iterations=2)
lab, n = ndimage.label(mask)
mask = lab == (np.argmax(ndimage.sum(mask, lab, range(1, n + 1))) + 1)
mask = ndimage.binary_fill_holes(mask)
assert mask.mean() > 0.2, "mask failed"

# depth: subject relief relative to its own nearest/farthest, scaled to ~ head depth
dm = d.copy(); lo = dm[mask].min(); dm = np.clip((dm - lo) / (1 - lo), 0, 1)
dm = ndimage.gaussian_filter(dm, 1.2)
width = 1.0; height = width * H / W; depth = 0.45 * width
ys, xs = np.mgrid[0:gh, 0:gw]
V = np.stack([xs / (gw - 1) * width - width / 2, (1 - ys / (gh - 1)) * height - height / 2, dm * depth], -1).reshape(-1, 3)
UV = np.stack([xs / (gw - 1), 1 - ys / (gh - 1)], -1).reshape(-1, 2)

idx = np.arange(gw * gh).reshape(gh, gw)
m = mask[:-1, :-1] & mask[1:, :-1] & mask[:-1, 1:] & mask[1:, 1:]
a, b, c, e = idx[:-1, :-1][m], idx[1:, :-1][m], idx[:-1, 1:][m], idx[1:, 1:][m]
F = np.concatenate([np.stack([a, b, c], 1), np.stack([c, b, e], 1)])

tex = img.resize((1024, round(1024 * H / W)), Image.LANCZOS)
mat = trimesh.visual.material.PBRMaterial(baseColorTexture=tex, roughnessFactor=0.75, metallicFactor=0.0, doubleSided=True)
mesh = trimesh.Trimesh(V, F, visual=trimesh.visual.TextureVisuals(uv=UV, material=mat), process=False)
mesh.remove_unreferenced_vertices()
mesh.export(os.path.join(out, "haoskyland_twin_v0.glb"))
tex.save(os.path.join(out, "albedo_v0.png"))
Image.fromarray((d * 255).astype(np.uint8)).save(os.path.join(out, "depth_v0.png"))
print("verts", len(mesh.vertices), "faces", len(mesh.faces))
