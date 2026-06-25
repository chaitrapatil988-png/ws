import os, glob, re

with open(r"c:\Users\patil\Downloads\nbook\New folder\styles.css", "r", encoding="utf-8") as f:
    css = f.read()

print("Empty url:")
for m in re.finditer(r'url\([\s\"\']*[\"\']?\)', css, re.IGNORECASE):
    print(m.group(0))

