from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List
import models, schemas
from database import get_db

app = FastAPI(title="API To-Do")

# Configuration CORS pour autoriser le frontend Next.js (port 3000)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/todos", response_model=List[schemas.TodoResponse])
def get_todos(db: Session = Depends(get_db)):
    """Lister toutes les tâches"""
    return db.query(models.Todo).all()

# --- NOUVEAU : Obtenir une seule tâche ---
@app.get("/todos/{id}", response_model=schemas.TodoResponse)
def get_todo(id: int, db: Session = Depends(get_db)):
    """Voir une tâche spécifique"""
    t = db.query(models.Todo).filter(models.Todo.id == id).first()
    if not t:
        raise HTTPException(status_code=404, detail="Tâche non trouvée")
    return t
# ------------------------------------------

@app.post("/todos", response_model=schemas.TodoResponse)
def create_todo(todo: schemas.TodoCreate, db: Session = Depends(get_db)):
    """Créer une tâche"""
    new = models.Todo(title=todo.title, description=todo.description)
    db.add(new)
    db.commit()
    db.refresh(new)
    return new

@app.put("/todos/{id}", response_model=schemas.TodoResponse)
def update_todo(id: int, todo: schemas.TodoCreate, db: Session = Depends(get_db)):
    """Modifier une tâche"""
    t = db.query(models.Todo).filter(models.Todo.id == id).first()
    if not t: 
        raise HTTPException(status_code=404, detail="Tâche non trouvée")
    t.title = todo.title
    t.description = todo.description
    db.commit()
    db.refresh(t)
    return t

@app.patch("/todos/{id}/toggle", response_model=schemas.TodoResponse)
def toggle_todo(id: int, db: Session = Depends(get_db)):
    """Inverser l'état terminé"""
    t = db.query(models.Todo).filter(models.Todo.id == id).first()
    if not t: 
        raise HTTPException(status_code=404, detail="Tâche non trouvée")
    t.completed = not t.completed
    db.commit()
    db.refresh(t)
    return t

@app.delete("/todos/{id}")
def delete_todo(id: int, db: Session = Depends(get_db)):
    """Supprimer une tâche"""
    t = db.query(models.Todo).filter(models.Todo.id == id).first()
    if not t: 
        raise HTTPException(status_code=404, detail="Tâche non trouvée")
    db.delete(t)
    db.commit()
    return {"message": "Tâche supprimée avec succès"}