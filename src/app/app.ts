import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { Footer } from './footer/footer';
import { Home } from './home/home';
import { About } from './about/about';
import { TaskClassic } from './task-classic/task-classic';
import { Task } from './task/task';
import { Librairie } from './librairie/librairie';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Header, Footer, Home, About, TaskClassic, Task, Librairie],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('5Gi - Cours Frontend Angular');

  activeTab = signal<'all' | 'seance1' | 'seance2' | 'seance3' | 'seance4'>('all');

  setActiveTab(tab: 'all' | 'seance1' | 'seance2' | 'seance3' | 'seance4'): void {
    this.activeTab.set(tab);
  }
}
