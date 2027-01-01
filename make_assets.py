from PIL import Image
# The application and every icon use exactly the same reference-derived dial.
# Flatten to the CK My Apps neutral gray only for opaque installation artwork.
dial=Image.open('dial.png').convert('RGBA')
icon=Image.new('RGB',(1024,1024),'#c4c4c6')
rim=dial.resize((1010,1010),Image.Resampling.LANCZOS)
icon.paste(rim,(7,7),rim)
icon.save('AppIcon-1024.png')
for size in [192,512]:
    icon.resize((size,size),Image.Resampling.LANCZOS).save(f'icon-{size}.png')
