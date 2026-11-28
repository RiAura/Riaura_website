from PIL import Image, ImageDraw

# Create backups first, then clean up the tiny pause icon circle at bottom right
for name in ['reel_1_papez.png', 'reel_2_mri.png', 'reel_3_deep_nuclei.png', 'reel_4_fluid_spaces.png']:
    path = f'public/images/riaura/reels/{name}'
    img = Image.open(path).convert('RGBA')
    w, h = img.size
    
    # Sample background color near the bottom right but away from the button (e.g. x=280, y=650)
    bg_pixel = img.getpixel((280, 650))
    
    # Draw a smooth ellipse/rectangle matching bg_pixel over the tiny button at (310, 620, 375, 685)
    draw = ImageDraw.Draw(img)
    # Use radial or smooth blend
    for r in range(40, 0, -1):
        cx, cy = 345, 655
        draw.ellipse([cx - r, cy - r, cx + r, cy + r], fill=bg_pixel)
        
    img.save(path)
    print(f'Cleaned {name}')
