import connexion
from flask_cors import CORS
import database

app = connexion.FlaskApp(__name__, specification_dir=".")

CORS(app.app, resources={r"/api/*": {"origins": "*"}})

app.app.config["SQLALCHEMY_DATABASE_URI"] = "postgresql://postgres:postgres@postgres_db:5432/postgres"
app.app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

database.db.init_app(app.app)

with app.app.app_context():
    database.db.create_all()

app.add_api("techshop.yaml", arguments={"title": "TechShop API"}, strict_validation=True)

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)