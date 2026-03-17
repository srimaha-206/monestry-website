from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import sqlite3
import csv
import os
import sqlite3

app = Flask(__name__, static_folder='.', static_url_path='')
CORS(app)

DB_NAME = 'monastery.db'

def get_db_connection():
    conn = sqlite3.connect(DB_NAME)
    conn.row_factory = sqlite3.Row
    return conn

@app.after_request
def add_header(response):
    """
    Add headers to both force latest IE rendering engine or Chrome Frame,
    and also to cache the rendered page for 10 minutes.
    """
    response.headers["Cache-Control"] = "no-cache, no-store, must-revalidate"
    response.headers["Pragma"] = "no-cache"
    response.headers["Expires"] = "0"
    return response

@app.route('/')
def home():
    return send_from_directory('.', 'index.html')

# Serve other static files
@app.route('/<path:path>')
def serve_static(path):
    return send_from_directory('.', path)

# --- API ENDPOINTS ---

@app.route('/api/register', methods=['POST'])
def register():
    data = request.json
    email = data.get('email')
    password = data.get('password') # In prod, hash this!
    name = data.get('name')

    conn = get_db_connection()
    try:
        conn.execute('INSERT INTO users (email, password, name) VALUES (?, ?, ?)',
                     (email, password, name))
        conn.commit()
        return jsonify({'success': True, 'message': 'Registration successful'})
    except sqlite3.IntegrityError:
        return jsonify({'success': False, 'message': 'Email already registered'}), 400
    except Exception as e:
        return jsonify({'success': False, 'message': str(e)}), 500
    finally:
        conn.close()

@app.route('/api/login', methods=['POST'])
def login():
    data = request.json
    email = data.get('email')
    password = data.get('password')

    conn = get_db_connection()
    user = conn.execute('SELECT * FROM users WHERE email = ? AND password = ?', (email, password)).fetchone()
    conn.close()

    if user:
        return jsonify({'success': True, 'user': {'id': user['id'], 'name': user['name'], 'email': user['email']}})
    else:
        return jsonify({'success': False, 'message': 'Invalid credentials'}), 401

@app.route('/api/monasteries', methods=['GET'])
def get_monasteries():
    conn = get_db_connection()
    monasteries = conn.execute('SELECT * FROM monasteries').fetchall()
    conn.close()
    return jsonify([dict(row) for row in monasteries])

@app.route('/api/bookings', methods=['POST'])
def add_booking():
    data = request.json
    user_id = data.get('userId')
    monastery_id = data.get('monasteryId') # Optional if name provided
    monastery_name = data.get('monasteryName') # New field
    date = data.get('date')
    
    conn = get_db_connection()
    
    # 1. Resolve Monastery ID if only name is provided
    if not monastery_id and monastery_name:
        row = conn.execute('SELECT id FROM monasteries WHERE name = ?', (monastery_name,)).fetchone()
        if row:
            monastery_id = row[0]
        else:
            # Fallback for custom destinations not in DB
            monastery_id = 0 

    # 2. Validation
    if not user_id or not date:
         return jsonify({'success': False, 'message': 'Missing user or date'}), 400

    # 3. Insert Booking
    conn.execute('INSERT INTO bookings (user_id, monastery_id, date, status) VALUES (?, ?, ?, ?)',
                 (user_id, monastery_id, date, 'Confirmed'))
    conn.commit()
    booking_id = conn.execute('SELECT last_insert_rowid()').fetchone()[0]
    
    # 4. Fetch Details for CSV (User Name + Monastery Name)
    user_name = conn.execute('SELECT name FROM users WHERE id = ?', (user_id,)).fetchone()[0]
    
    final_mon_name = monastery_name
    if not final_mon_name and monastery_id > 0:
        final_mon_name = conn.execute('SELECT name FROM monasteries WHERE id = ?', (monastery_id,)).fetchone()[0]
    elif not final_mon_name:
        final_mon_name = "Custom Destination"

    conn.close()

    # 5. CSV Export Logic (Human Readable)
    csv_file = 'bookings.csv'
    file_exists = os.path.isfile(csv_file)
    with open(csv_file, 'a', newline='') as f:
        writer = csv.writer(f)
        if not file_exists:
            writer.writerow(['Booking Ref', 'Customer Name', 'Hotel/Monastery', 'Travel Date', 'Status'])
        writer.writerow([f"BKG-{booking_id}", user_name, final_mon_name, date, 'Confirmed'])
    
    return jsonify({'success': True, 'message': 'Booking confirmed', 'id': booking_id})

@app.route('/api/bookings/<int:booking_id>', methods=['GET'])
def get_booking(booking_id):
    conn = get_db_connection()
    booking = conn.execute('''
        SELECT b.*, m.name as monastery_name 
        FROM bookings b 
        JOIN monasteries m ON b.monastery_id = m.id 
        WHERE b.id = ?
    ''', (booking_id,)).fetchone()
    conn.close()
    
    if booking:
        return jsonify(dict(booking))
    else:
        return jsonify({'success': False, 'message': 'Booking not found'}), 404

@app.route('/api/user-bookings', methods=['GET'])
def get_user_bookings():
    user_id = request.args.get('userId')
    conn = get_db_connection()
    bookings = conn.execute('''
        SELECT b.*, m.name as monastery_name 
        FROM bookings b 
        JOIN monasteries m ON b.monastery_id = m.id 
        WHERE b.user_id = ?
    ''', (user_id,)).fetchall()
    conn.close()
    return jsonify([dict(row) for row in bookings])

if __name__ == '__main__':
    print("Starting Flask Server on port 8080...")
    app.run(port=8080, debug=True)
