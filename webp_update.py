import os
import re

def replacer(m):
    base = m.group(1)
    qs = m.group(2) or ''
    if 'fm=webp' not in qs:
        qs = qs + '&fm=webp' if qs else '?fm=webp'
    return base + qs

count = 0
for filename in os.listdir('.'):
    if filename.endswith('.html') or filename.endswith('.css'):
        with open(filename, 'r', encoding='utf-8') as f:
            content = f.read()

        new_content = content.replace('type="image/png"', 'type="image/webp"')
        
        # Match unsplash URLs up to the quote or parenthesis
        new_content = re.sub(r'(images\.unsplash\.com/[A-Za-z0-9\-\_]+)(\?[^\'\"\\)]*)?', replacer, new_content)

        if content != new_content:
            with open(filename, 'w', encoding='utf-8') as f:
                f.write(new_content)
            count += 1

print(f"Updated {count} files.")
