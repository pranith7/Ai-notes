from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel import Session, select
from backend.core.database import get_session
from backend.models import Note, NoteCreate, NoteRead, User
from backend.routes.auth import get_current_user
from backend.core.ai import get_embedding

router = APIRouter(prefix="/notes", tags=["notes"])

@router.post("/", response_model=NoteRead)
def create_note(note: NoteCreate, current_user: User = Depends(get_current_user), session: Session = Depends(get_session)):
    embedding = get_embedding(note.title + " " + note.content)
    new_note = Note(
        title=note.title,
        content=note.content,
        user_id=current_user.id,
        embedding=embedding
    )
    session.add(new_note)
    session.commit()
    session.refresh(new_note)
    return new_note

@router.get("/", response_model=List[NoteRead])
def read_notes(current_user: User = Depends(get_current_user), session: Session = Depends(get_session)):
    statement = select(Note).where(Note.user_id == current_user.id)
    results = session.exec(statement).all()
    return results

@router.get("/{note_id}", response_model=NoteRead)
def read_note(note_id: int, current_user: User = Depends(get_current_user), session: Session = Depends(get_session)):
    note = session.get(Note, note_id)
    if not note:
        raise HTTPException(status_code=404, detail="Note not found")
    if note.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized to access this note")
    return note

@router.put("/{note_id}", response_model=NoteRead)
def update_note(note_id: int, note_update: NoteCreate, current_user: User = Depends(get_current_user), session: Session = Depends(get_session)):
    note = session.get(Note, note_id)
    if not note:
        raise HTTPException(status_code=404, detail="Note not found")
    if note.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized to access this note")
    
    note.title = note_update.title
    note.content = note_update.content
    note.embedding = get_embedding(note.title + " " + note.content)
    
    session.add(note)
    session.commit()
    session.refresh(note)
    return note

@router.delete("/{note_id}")
def delete_note(note_id: int, current_user: User = Depends(get_current_user), session: Session = Depends(get_session)):
    note = session.get(Note, note_id)
    if not note:
        raise HTTPException(status_code=404, detail="Note not found")
    if note.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized to access this note")
    
    session.delete(note)
    session.commit()
    return {"ok": True}

@router.delete("/")
def delete_all_notes(current_user: User = Depends(get_current_user), session: Session = Depends(get_session)):
    statement = select(Note).where(Note.user_id == current_user.id)
    results = session.exec(statement).all()
    for note in results:
        session.delete(note)
    session.commit()
    return {"ok": True}

@router.get("/search/", response_model=List[NoteRead])
def search_notes(q: str, current_user: User = Depends(get_current_user), session: Session = Depends(get_session)):
    query_embedding = get_embedding(q)
    
    # Semantic search using cosine distance
    statement = select(Note).where(Note.user_id == current_user.id).order_by(Note.embedding.cosine_distance(query_embedding)).limit(2)
    results = session.exec(statement).all()
    return results
