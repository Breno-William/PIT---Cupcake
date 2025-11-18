from config import db

class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    nome = db.Column(db.String(80), unique=False, nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    endereço = db.Column(db.String(120), unique=True)
    numero = db.Column(db.Integer)
    adm = db.Column(db.Boolean)

    def to_json(self):
        return {
            "id": self.id,
            "nome": self.nome,
            "email": self.email,
            "endereço": self.numero,
            "adm": self.adm
        }

class Cupcake(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    nome = db.Column(db.String(80), unique=True, nullable=False)
    sabor1 = db.Column(db.String(80), unique=False, nullable=False)
    sabor2 = db.Column(db.String(80), nullable=True)
    valor = db.Column(db.Float, nullable=False)
    peso = db.Column(db.Float, nullable=False)

    def to_json(self):
        return {
            "id": self.id,
            "nome": self.nome,
            "sabor1": self.sabor1,
            "sabor2": self.sabor2,
            "valor": self.valor,
            "peso": self.peso

        }