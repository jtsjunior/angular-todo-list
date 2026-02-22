import { Component, Input } from '@angular/core';
import { NoteService } from '../../note.service';
import { Note } from '../../models/note';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-note-card',
  imports: [CommonModule],
  templateUrl: './note-card.component.html',
  styleUrl: './note-card.component.css'
})
export class NoteCardComponent {
  @Input() note!: Note;

  constructor(private noteService: NoteService) {}

  onToggle(itemId: number) {
    this.noteService.toggleItem(this.note.id!, itemId);
  }

  composeId(noteId: number, itemId: number) {
    return `${noteId}-${itemId}`
  }
}
