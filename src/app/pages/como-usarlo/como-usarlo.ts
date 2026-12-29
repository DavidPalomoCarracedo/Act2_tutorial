import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Tarea {
  id: number;
  texto: string;
  completada: boolean;
}

@Component({
  selector: 'app-como-usarlo',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './como-usarlo.html',
  styleUrl: './como-usarlo.css'
})
export class AplicacionEjemplo {
  nuevaTarea: string = '';
  siguienteId: number = 3;

  tareas: Tarea[] = [
    { id: 1, texto: 'Hacer la actividad 1 de la asignatura', completada: true },
    { id: 2, texto: 'Terminar y entregar la actividad 2', completada: false }
  ];

  agregarTarea(): void {
    const textoLimpio = this.nuevaTarea.trim();
    if (!textoLimpio) return;

    this.tareas.push({
      id: this.siguienteId++,
      texto: textoLimpio,
      completada: false
    });
    this.nuevaTarea = '';
  }

  alternarEstado(tarea: Tarea): void {
    tarea.completada = !tarea.completada;
  }

  eliminarTarea(id: number): void {
    this.tareas = this.tareas.filter(t => t.id !== id);
  }

  get tareasPendientes(): number {
    return this.tareas.filter(t => !t.completada).length;
  }
}