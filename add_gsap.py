import os
import time

files = [f for f in os.listdir('.') if f.endswith('.html')]
gsap_scripts = '''<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"></script>
</body>'''

for file in files:
    with open(file, 'r', encoding='utf-8') as f:
        content = f.read()
    
    if "gsap.min.js" not in content:
        content = content.replace('</body>', gsap_scripts)
        for _ in range(10):
            try:
                with open(file, 'w', encoding='utf-8') as f:
                    f.write(content)
                print(f'Updated {file}')
                break
            except Exception as e:
                time.sleep(1)
