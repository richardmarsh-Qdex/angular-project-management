import { Component, OnInit } from '@angular/core';

interface Task {
  id: number;
  title: string;
  description: string;
  status: string;
  assignee: string;
}

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css']
})
export class TaskListComponent implements OnInit {
  tasks: Task[] = [];
  newTask: Task = {
    id: 0,
    title: '',
    description: '',
    status: 'Todo',
    assignee: ''
  };

  ngOnInit() {
    this.loadTasks();
  }

  loadTasks() {
    this.tasks = [
      { id: 1, title: 'Design mockups', description: 'Create UI mockups', status: 'In Progress', assignee: 'John' },
      { id: 2, title: 'Setup database', description: 'Configure database', status: 'Todo', assignee: 'Jane' }
    ];
  }

  addTask() {
    if (this.newTask.title) {
      this.newTask.id = this.tasks.length + 1;
      this.tasks.push({ ...this.newTask });
      this.newTask = { id: 0, title: '', description: '', status: 'Todo', assignee: '' };
    }
  }

  deleteTask(id: number) {
    this.tasks = this.tasks.filter(t => t.id !== id);
  }
}
