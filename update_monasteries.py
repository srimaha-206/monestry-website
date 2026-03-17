import sqlite3

def update_db():
    conn = sqlite3.connect('monastery.db')
    c = conn.cursor()

    monasteries_updates = [
        ("assets/images/hemis.png", "Ladakh", "Hemis Monastery", 150),
        ("assets/images/tawang.png", "Arunachal Pradesh", "Tawang Monastery", 120),
        ("assets/images/thiksey.png", "Ladakh", "Thiksey Monastery", 110),
        ("assets/images/rumtek.png", "Sikkim", "Rumtek Monastery", 95),
        ("assets/images/namdroling.png", "Karnataka", "Namdroling Monastery", 80),
        ("assets/images/home-bg.png", "Spiti Valley", "Key Monastery", 130)
    ]

    for img, loc, name, price in monasteries_updates:
        c.execute('UPDATE monasteries SET image = ?, location = ?, price = ? WHERE name = ?', (img, loc, price, name))
    
    conn.commit()
    conn.close()
    print("Database Updated with correct image paths and locations")

if __name__ == '__main__':
    update_db()
