import database
import models


def getProducts():
    products = models.Product.query.all()
    products = map(lambda p: p.to_dict(), products)
    return list(products)


def createProduct(body):
    product = models.Product.from_dict(**body)
    database.db.session.add(product)
    database.db.session.commit()
    return product.to_dict(), 201


def getProductById(id):
    product = models.Product.query.filter_by(id=id).first()
    if product is None:
        return ("Proizvod nije pronađen", 404)
    return product.to_dict()


def updateProduct(id, body):
    product = models.Product.query.filter_by(id=id).first()
    if product is None:
        return ("Proizvod nije pronađen", 404)

    if "name" in body:
        product.name = body["name"]
    if "price" in body:
        product.price = float(body["price"])
    if "category" in body:
        product.category = body["category"]
    if "description" in body:
        product.description = body["description"]
    if "image" in body:
        product.image = body["image"]
    if "badge" in body:
        product.badge = body["badge"]
    if "rating" in body:
        product.rating = float(body["rating"])

    database.db.session.commit()
    return product.to_dict(), 200


def deleteProduct(id):
    product = models.Product.query.filter_by(id=id).first()
    if product is None:
        return ("Proizvod nije pronađen", 404)

    database.db.session.delete(product)
    database.db.session.commit()
    return {"message": "Uspešno obrisano"}, 200