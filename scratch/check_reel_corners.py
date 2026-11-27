from PIL import Image

for i, name in enumerate(['reel_1_papez.png', 'reel_2_mri.png', 'reel_3_deep_nuclei.png', 'reel_4_fluid_spaces.png']):
    path = f'public/images/riaura/reels/{name}'
    img = Image.open(path)
    w, h = img.size
    print(f'{name}: size=({w}, {h})')
