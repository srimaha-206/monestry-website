import sqlite3

def init_db():
    conn = sqlite3.connect('monastery.db')
    c = conn.cursor()

    # Users Table
    c.execute('''CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        name TEXT NOT NULL
    )''')

    # Monasteries Table
    c.execute('''CREATE TABLE IF NOT EXISTS monasteries (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        location TEXT NOT NULL,
        description TEXT,
        image TEXT,
        price REAL,
        rating INTEGER,
        accommodation TEXT
    )''')
    
    # Bookings Table
    c.execute('''CREATE TABLE IF NOT EXISTS bookings (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER,
        monastery_id INTEGER,
        date TEXT,
        status TEXT,
        FOREIGN KEY (user_id) REFERENCES users(id)
    )''')

    # Seed Monasteries if empty
    c.execute('SELECT count(*) FROM monasteries')
    if c.fetchone()[0] == 0:
        monasteries_data = [
            ("Hemis Monastery", "Ladakh", "Hemis Monastery is a Himalayan Buddhist monastery...", "assets/images/hemis.jpg", 150, 5, "Traditional guest rooms available..."),
            ("Tawang Monastery", "Arunachal Pradesh", "Tawang Monastery is the largest monastery in India...", "assets/images/tawang.jpg", 120, 5, "Simple but comfortable dormitory..."),
            ("Thiksey Monastery", "Ladakh", "Thiksey Gompa is a gompa affiliated with the Gelug sect...", "assets/images/thiksey.jpg", 110, 4, "Guest house with panoramic views..."),
            ("Rumtek Monastery", "Sikkim", "Rumtek Monastery is the seat of the Karmapa Lama...", "assets/images/rumtek.jpg", 95, 4, "Pilgrim guest house located..."),
            ("Namdroling Monastery", "Karnataka", "The Golden Temple. Largest teaching center...", "assets/images/namdroling.jpg", 80, 5, "Multiple guest houses in the settlement..."),
            ("Key Monastery", "Spiti Valley", "Key Gompa is a Tibetan Buddhist monastery...", "assets/images/key.jpg", 130, 5, "Community halls for sleeping...")
        ]
        c.executemany('INSERT INTO monasteries (name, location, description, image, price, rating, accommodation) VALUES (?, ?, ?, ?, ?, ?, ?)', monasteries_data)
        print("Seeded Monasteries Data")

    conn.commit()
    conn.close()
    print("Database Initialized Successfully")

if __name__ == '__main__':
    init_db()
