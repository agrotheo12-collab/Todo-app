import models
from database import engine

print("Création de la base de données en cours ...")
models.Base.metadata.create_all(bind=engine)

print("Fichier todos.db créé avec succès !")