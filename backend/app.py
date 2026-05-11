import os
from flask import Flask, jsonify, request, send_from_directory
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

OPENAPI_PATH = os.path.join(os.getcwd(), 'openapi')

app.config['SQLALCHEMY_DATABASE_URI'] = os.getenv('DATABASE_URL', 'postgresql://postgres:petar123@db:5432/techshop_db')
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db = SQLAlchemy(app)

class Product(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(255), nullable=False)
    price = db.Column(db.Float, nullable=False)
    category = db.Column(db.String(100))
    badge = db.Column(db.String(50))
    rating = db.Column(db.Float, default=4.5)
    description = db.Column(db.Text)
    image = db.Column(db.Text) # Koristimo Text jer URL moze biti dugacak

    def to_dict(self):
        return {
            "id": self.id, "title": self.name, "price": self.price,
            "category": self.category, "badge": self.badge,
            "rating": self.rating, "description": self.description, "image": self.image
        }

with app.app_context():
    db.create_all()

@app.route('/openapi/<path:path>')
def send_openapi(path):
    return send_from_directory(OPENAPI_PATH, path)

@app.route('/api/products', methods=['GET', 'POST'])
def handle_products():
    if request.method == 'GET':
        return jsonify([p.to_dict() for p in Product.query.all()])
    
    data = request.json
    # DODAVANJE: Uzima URL slike iz requesta
    new_p = Product(
        name=data.get('title'), 
        price=float(data.get('price', 0)), 
        category=data.get('category'), 
        description=data.get('description'),
        image=data.get('image') # Direktno smesta URL
    )
    db.session.add(new_p)
    db.session.commit()
    return jsonify(new_p.to_dict()), 201

@app.route('/api/products/<int:id>', methods=['PUT', 'DELETE'])
def item_ops(id):
    product = Product.query.get_or_404(id)
    if request.method == 'DELETE':
        db.session.delete(product)
        db.session.commit()
        return jsonify({"msg": "Obrisan"}), 200
    
    data = request.json
    # IZMENA: Azurira URL slike ako je poslat
    product.name = data.get('title', product.name)
    product.price = float(data.get('price', product.price))
    product.category = data.get('category', product.category)
    product.image = data.get('image', product.image)
    
    db.session.commit()
    return jsonify(product.to_dict())

@app.route('/api/login', methods=['POST'])
def login():
    data = request.json
    if data.get('username') == "admin" and data.get('password') == "admin123":
        return jsonify({"status": "success", "token": "admin-secret"})
    return jsonify({"status": "error"}), 401

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)