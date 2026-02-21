import { HeaderComponent } from './components/header/header.component';
import { Component, OnInit } from '@angular/core';
import { NoteFormComponent } from './components/note-form/note-form.component';
import { NoteCardComponent } from './components/note-card/note-card.component';
import { AsyncPipe, CommonModule } from '@angular/common';
import { NoteService } from './note.service';

@Component({
  selector: 'app-root',
  imports: [CommonModule, HeaderComponent, NoteFormComponent, NoteCardComponent, AsyncPipe],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {

  constructor(public noteService: NoteService) {}

  ngOnInit() {
    this.noteService.fetchNotes();
  }
}
