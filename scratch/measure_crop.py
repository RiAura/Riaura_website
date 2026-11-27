from PIL import Image

img = Image.open('C:/Users/sugum/.gemini/antigravity/brain/6690a67b-5391-4acb-a3d8-b26d213418f8/.user_uploaded/media_1795701119079_80f9b42d.jpg')
w, h = img.size
print(f'Uploaded crop image dimensions: {w} x {h}')
