import { Component, ElementRef, HostListener, inject } from '@angular/core';
import { ListItem } from '../../models/note';
import { NoteService } from '../../note.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-note-form',
  imports: [FormsModule, CommonModule],
  templateUrl: './note-form.component.html',
  styleUrl: './note-form.component.css'
})
export class NoteFormComponent {
  isExpanded = false;
  noteTitle = '';
  newItemText = '';
  tempItems: ListItem[] = [];

  private elementRef = inject(ElementRef);

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    const clickedInside = this.elementRef.nativeElement.contains(event.target);
    if (!clickedInside) {
      const isEmpty = this.noteTitle.trim() === '' &&
                      this.tempItems.length === 0 &&
                      this.newItemText.trim() === '';

      if (isEmpty) {
        this.isExpanded = false;
      }
    }
  }

  constructor(private noteService: NoteService) {}

  addItem() {
    if (this.newItemText.trim()) {
      this.tempItems.push({ id: Date.now(), text: this.newItemText, completed: false });
      this.newItemText = '';
    }
  }

  removeItem(index: number) {
    this.tempItems.splice(index, 1);
  }

  saveList() {
    this.noteService.addNote({
      id: Date.now(),
      title: this.noteTitle || 'Lista sem título',
      items: this.tempItems,
      isTodoList: true
    });
    this.reset();
  }

  private reset() {
    this.isExpanded = false;
    this.noteTitle = '';
    this.tempItems = [];
  }
}
