import re

with open(r"c:\Users\patil\Downloads\nbook\New folder\kids.html", "r", encoding="utf-8") as f:
    html = f.read()

book_cards = html.count('class="book-card')
buttons = html.count('<button')

print(f"Book cards: {book_cards}")
print(f"Buttons: {buttons}")

import bs4
try:
    from bs4 import BeautifulSoup
    soup = BeautifulSoup(html, 'html.parser')
    books = soup.find_all(class_='book-card')
    for i, book in enumerate(books):
        btn = book.find('button')
        title = book.find('h3')
        title_text = title.text.strip() if title else "Unknown Title"
        print(f"Book {i+1} ('{title_text}'): Has button? {'Yes' if btn else 'No'}")
except ImportError:
    pass
