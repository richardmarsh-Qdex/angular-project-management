import { Component, OnInit } from '@angular/core';

interface Project {
  id: number;
  name: string;
  description: string;
  status: string;
  startDate: Date;
  endDate: Date;
}

@Component({
  selector: 'app-project-list',
  templateUrl: './project-list.component.html',
  styleUrls: ['./project-list.component.css']
})
export class ProjectListComponent implements OnInit {
  projects: Project[] = [];
  newProject: Project = {
    id: 0,
    name: '',
    description: '',
    status: 'Planning',
    startDate: new Date(),
    endDate: new Date()
  };

  ngOnInit() {
    this.loadProjects();
  }

  loadProjects() {
    this.projects = [
      { id: 1, name: 'Website Redesign', description: 'Redesign company website', status: 'In Progress', startDate: new Date(), endDate: new Date() },
      { id: 2, name: 'Mobile App', description: 'Develop mobile application', status: 'Planning', startDate: new Date(), endDate: new Date() }
    ];
  }

  addProject() {
    if (this.newProject.name) {
      this.newProject.id = this.projects.length + 1;
      this.projects.push({ ...this.newProject });
      this.newProject = {
        id: 0,
        name: '',
        description: '',
        status: 'Planning',
        startDate: new Date(),
        endDate: new Date()
      };
    }
  }

  deleteProject(id: number) {
    this.projects = this.projects.filter(p => p.id !== id);
  }
}
