import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-to-do-list',
  imports: [CommonModule, FormsModule],
  templateUrl: './to-do-list.component.html',
  styleUrl: './to-do-list.component.scss',
})
export class ToDoListComponent {
  tasks: string[] = [];
  newTask: string = '';
  addTask() {
    if (this.newTask.trim() != '') this.tasks.push(this.newTask);
  }

  removeTask(index: number) {
    this.tasks.splice(index, 1);
  }
}
