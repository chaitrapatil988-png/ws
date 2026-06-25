import os
import re

pattern = re.compile(
    r'(<h4 class="footer-title">Customer Service</h4>\s*<ul class="footer-links">)(.*?)(</ul>)',
    re.DOTALL
)

new_inner = """
        <li><a href="404.html">Help Center</a></li>
        <li><a href="404.html">FAQs</a></li>
        <li><a href="404.html">Shipping Policy</a></li>
        <li><a href="404.html">Returns &amp; Refunds</a></li>
        <li><a href="404.html">Track Order</a></li>
        <li><a href="404.html">Live Chat Support</a></li>
      """

def replacer(match):
    return match.group(1) + new_inner + match.group(3)

count = 0
for f in os.listdir('.'):
    if f.endswith('.html'):
        with open(f, 'r', encoding='utf-8') as file:
            content = file.read()
        
        new_content, num_subs = pattern.subn(replacer, content)
        if num_subs > 0:
            with open(f, 'w', encoding='utf-8') as file:
                file.write(new_content)
            count += 1

print(f"Modified {count} files")
