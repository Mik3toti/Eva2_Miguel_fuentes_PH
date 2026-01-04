import { Component, OnInit, Input, Output, EventEmitter, } from '@angular/core';
import { CommonModule } from '@angular/common';
import {IonButton, IonIcon,IonItem, IonLabel, IonNote, IonButtons} from '@ionic/angular/standalone';
import { Frase } from 'src/app/Modelo/Modelo';


@Component({
  selector: 'app-cita-prueba',
  templateUrl: './cita-prueba.component.html',
  styleUrls: ['./cita-prueba.component.scss'],
  standalone: true,
  imports : [CommonModule, IonButton, IonIcon, IonItem, IonLabel, IonNote, IonButtons ],
 
})
export class CitaPruebaComponent  implements OnInit {

  @Input() frase!: Frase;
  @Input() mostrarEliminar: boolean = false;

  @Output() eliminar = new EventEmitter<void>();

  onEliminar(){
    this.eliminar.emit();
  }

  constructor() { }

  ngOnInit() {}

}
