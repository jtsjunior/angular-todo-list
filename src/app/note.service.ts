import { Injectable } from '@angular/core';
import { BehaviorSubject, map, Observable } from 'rxjs';
import { Note } from './models/note';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class NoteService {
  private apiUrl = 'https://jsonplaceholder.typicode.com/todos'; // API de TODOs
  private notesSource = new BehaviorSubject<Note[]>([]);
  notes$ = this.notesSource.asObservable();

  constructor(private http: HttpClient) {}

  getNotesFromApi(): Observable<Note[]> {
    return this.http.get<Note[]>(this.apiUrl);
  }

  fetchNotes() {
    this.http.get<any[]>(`${this.apiUrl}?_limit=10`).pipe(
      map(todos => [{
        id: 1,
        title: 'Tarefas Importantes',
        isTodoList: true,
        items: todos.map(t => ({ id: t.id, text: t.title, completed: t.completed }))
      }])
    ).subscribe(data => this.notesSource.next(data));
  }

  addNote(note: Note) {
    this.notesSource.next([note, ...this.notesSource.value]);
  }

  toggleItem(noteId: number, itemId: number) {
    const notes = this.notesSource.value;
    const note = notes.find(n => n.id === noteId);
    const item = note?.items.find(i => i.id === itemId);
    if (item) item.completed = !item.completed;
    this.notesSource.next([...notes]);
  }

  deleteNote(id: number) {
    const updatedNotes = this.notesSource.value.filter(n => n.id !== id);
    this.notesSource.next(updatedNotes);
  }
}
