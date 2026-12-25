
import os
import json
import sqlite3
import requests

from pathlib import Path
from datetime import datetime
from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent
DB_NAME = BASE_DIR / "orders.db"

load_dotenv(BASE_DIR / ".env")

app = Flask(__name__)
app.config["SECRET_KEY"] = os.getenv(
    "SECRET_KEY", "change-this-secret"
)

CORS(app)

TELEGRAM_BOT_TOKEN = os.getenv(
    "TELEGRAM_BOT_TOKEN", ""
).strip()

TELEGRAM_CHAT_ID = os.getenv(
    "TELEGRAM_CHAT_ID", ""
).strip()

catalog_groups = [
    {
        "category": "Burger",
        "names": [
            "Classic Burger", "Cheese Burger", "Double Burger",
            "Chicken Burger", "Big Burger", "BBQ Burger",
            "Spicy Burger", "Mushroom Burger", "Royal Burger",
            "Crispy Burger", "Bacon Burger", "Mega Burger",
            "Mini Burger", "Egg Burger", "Mexican Burger",
            "Smash Burger", "Golden Burger", "Italian Burger",
            "Special Burger", "Deluxe Burger"
        ],
        "prices": [
            180, 200, 280, 190, 300, 240, 230, 250, 320, 220,
            270, 350, 120, 210, 260, 290, 300, 280, 330, 380
        ]
    },
    {
        "category": "Lavash",
        "names": [
            "Classic Lavash", "Cheese Lavash", "Chicken Lavash",
            "Beef Lavash", "Mini Lavash", "Big Lavash",
            "Spicy Lavash", "Double Lavash", "Crispy Lavash",
            "BBQ Lavash", "Mushroom Lavash", "Royal Lavash",
            "Mexican Lavash", "Golden Lavash", "Special Lavash",
            "Tandir Lavash", "Mix Lavash", "Egg Lavash",
            "Deluxe Lavash", "Mega Lavash"
        ],
        "prices": [
            180, 210, 190, 230, 120, 280, 220, 300, 230, 240,
            250, 320, 260, 290, 310, 220, 270, 200, 350, 390
        ]
    },
    {
        "category": "Fast food",
        "names": [
            "French Fries", "Chicken Nuggets", "Hot Dog",
            "Cheese Fries", "Onion Rings", "Chicken Wings",
            "Popcorn Chicken", "Club Sandwich", "Chicken Strips",
            "Cheese Balls", "Mini Pizza", "Doner", "Meatballs",
            "Garlic Bread", "Chicken Roll", "Taco", "Quesadilla",
            "Corn Dog", "Crispy Chicken", "Snack Box"
        ],
        "prices": [
            100, 160, 130, 150, 140, 220, 180, 230, 190, 170,
            200, 210, 180, 120, 190, 200, 220, 150, 250, 300
        ]
    },
    {
        "category": "Ichimlik",
        "names": [
            "Cola", "Fanta", "Sprite", "Pepsi", "Ice Tea",
            "Lemonade", "Orange Juice", "Apple Juice", "Mango Juice",
            "Cherry Juice", "Milkshake", "Chocolate Milkshake",
            "Vanilla Milkshake", "Strawberry Milkshake", "Coffee",
            "Iced Coffee", "Green Tea", "Black Tea",
            "Mineral Water", "Fresh Lemon"
        ],
        "prices": [
            60, 60, 60, 60, 90, 100, 120, 120, 140, 130,
            150, 170, 160, 170, 100, 130, 60, 60, 40, 110
        ]
    }
]

PRODUCTS = {}
product_id = 1

for group in catalog_groups:
    for index, name in enumerate(group["names"]):
        PRODUCTS[product_id] = {
            "id": product_id,
            "name": name,
            "category": group["category"],
            "price": group["prices"][index]
        }
        product_id += 1


def get_db():
    db = sqlite3.connect(DB_NAME)
    db.row_factory = sqlite3.Row
    return db


def init_db():
    db = get_db()

    try:
        db.execute("""
            CREATE TABLE IF NOT EXISTS orders (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                customer_name TEXT NOT NULL,
                customer_phone TEXT NOT NULL,
                customer_address TEXT NOT NULL,
                customer_note TEXT,
                payment TEXT NOT NULL,
                items TEXT NOT NULL,
                total INTEGER NOT NULL,
                status TEXT NOT NULL DEFAULT 'Yangi',
                created_at TEXT NOT NULL
            )
        """)

        db.commit()
    finally:
        db.close()


def send_telegram(message):
    if not TELEGRAM_BOT_TOKEN or not TELEGRAM_CHAT_ID:
        print("Telegram sozlanmagan.")
        return False

    url = (
        "https://api.telegram.org/bot"
        + TELEGRAM_BOT_TOKEN
        + "/sendMessage"
    )

    try:
        response = requests.post(
            url,
            json={
                "chat_id": TELEGRAM_CHAT_ID,
                "text": message
            },
            timeout=15
        )

        response.raise_for_status()
        result = response.json()

        return result.get("ok", False)

    except requests.RequestException as error:
        print("Telegram xatosi:", error)
        return False


@app.route("/")
def home():
    return send_from_directory(BASE_DIR, "index.html")


@app.route("/style.css")
def style():
    return send_from_directory(BASE_DIR, "style.css")


@app.route("/script.js")
def script():
    return send_from_directory(BASE_DIR, "script.js")


@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({
        "success": True,
        "message": "GOLDEN FOOD backend ishlayapti",
        "products_count": len(PRODUCTS)
    })


@app.route("/api/orders", methods=["POST"])
def create_order():
    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({
            "success": False,
            "message": "Buyurtma ma'lumotlari noto‘g‘ri."
        }), 400

    name = str(data.get("name", "")).strip()
    phone = str(data.get("phone", "")).strip()
    address = str(data.get("address", "")).strip()
    note = str(data.get("note", "")).strip()
    payment = str(data.get("payment", "Naqd pul")).strip()
    items = data.get("items", [])

    if not name or not phone or not address:
        return jsonify({
            "success": False,
            "message": "Ism, telefon va manzilni kiriting."
        }), 400

    if len(name) > 100 or len(phone) > 30:
        return jsonify({
            "success": False,
            "message": "Ism yoki telefon juda uzun."
        }), 400

    if len(address) > 500 or len(note) > 1000:
        return jsonify({
            "success": False,
            "message": "Manzil yoki izoh juda uzun."
        }), 400

    if payment not in ["Naqd pul", "Bank kartasi"]:
        return jsonify({
            "success": False,
            "message": "To‘lov turini tekshiring."
        }), 400

    if not isinstance(items, list) or not items or len(items) > 50:
        return jsonify({
            "success": False,
            "message": "Savatcha bo‘sh yoki noto‘g‘ri."
        }), 400

    order_lines = []
    total = 0

    try:
        for item in items:
            if not isinstance(item, dict):
                raise ValueError("Mahsulot formati noto‘g‘ri.")

            raw_id = item.get("id")
            raw_quantity = item.get("quantity")

            if isinstance(raw_id, bool) or isinstance(raw_quantity, bool):
                raise ValueError("Noto‘g‘ri ID yoki miqdor.")

            product_id = int(raw_id)
            quantity = int(raw_quantity)

            if product_id not in PRODUCTS:
                raise ValueError("Mahsulot topilmadi.")

            if quantity < 1 or quantity > 50:
                raise ValueError("Mahsulot miqdori noto‘g‘ri.")

            product = PRODUCTS[product_id]
            subtotal = product["price"] * quantity

            total += subtotal

            order_lines.append({
                "id": product_id,
                "name": product["name"],
                "category": product["category"],
                "price": product["price"],
                "quantity": quantity,
                "subtotal": subtotal
            })

    except (ValueError, TypeError, KeyError):
        return jsonify({
            "success": False,
            "message": "Mahsulotlar ro‘yxatini tekshiring."
        }), 400

    created_at = datetime.now().astimezone().isoformat(
        timespec="seconds"
    )

    db = get_db()

    try:
        cursor = db.execute("""
            INSERT INTO orders (
                customer_name,
                customer_phone,
                customer_address,
                customer_note,
                payment,
                items,
                total,
                created_at
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            name,
            phone,
            address,
            note,
            payment,
            json.dumps(order_lines, ensure_ascii=False),
            total,
            created_at
        ))

        order_id = cursor.lastrowid
        db.commit()

    except sqlite3.Error as error:
        db.rollback()
        print("Database xatosi:", error)

        return jsonify({
            "success": False,
            "message": "Buyurtmani saqlashda xatolik yuz berdi."
        }), 500

    finally:
        db.close()

    message_lines = [
        "GOLDEN FOOD — YANGI BUYURTMA",
        f"Buyurtma: #{order_id}",
        f"Ism: {name}",
        f"Telefon: {phone}",
        f"Manzil: {address}",
        f"To‘lov: {payment}",
        "",
        "MAHSULOTLAR:"
    ]

    for item in order_lines:
        message_lines.append(
            f"{item['name']} x {item['quantity']} = "
            f"{item['subtotal']} som"
        )

    message_lines.extend([
        "",
        f"JAMI: {total} som",
        f"Izoh: {note or 'Yo‘q'}",
        f"Vaqt: {created_at}"
    ])

    telegram_sent = send_telegram(
        "\n".join(message_lines)
    )

    return jsonify({
        "success": True,
        "order_id": order_id,
        "total": total,
        "telegram_sent": telegram_sent,
        "message": "Buyurtma muvaffaqiyatli saqlandi."
    }), 201


@app.route("/api/orders", methods=["GET"])
def get_orders():
    return jsonify({
        "success": False,
        "message": "Bu bo‘lim administrator uchun."
    }), 403


if __name__ == "__main__":
    init_db()

    print("GOLDEN FOOD BACKEND ISHGA TUSHDI")
    print("Mahsulotlar:", len(PRODUCTS))
    print("Manzil: http://127.0.0.1:5000")

    app.run(
        host="0.0.0.0",
        port=int(os.getenv("PORT", "5000")),
        debug=False
    )
