import os, glob, re

with open(r"c:\Users\patil\Downloads\nbook\New folder\index.html", "r", encoding="utf-8") as f:
    html = f.read()

print("Empty src:")
for m in re.finditer(r'src=\s*[\"\']\s*[\"\']', html, re.IGNORECASE):
    print(m.group(0))

print("Empty href:")
for m in re.finditer(r'href=\s*[\"\']\s*[\"\']', html, re.IGNORECASE):
    print(m.group(0))

print("Hash src:")
for m in re.finditer(r'src=\s*[\"\']#[\"\']', html, re.IGNORECASE):
    print(m.group(0))

print("Hash href:")
for m in re.finditer(r'href=\s*[\"\']#[\"\']', html, re.IGNORECASE):
    print(m.group(0))
