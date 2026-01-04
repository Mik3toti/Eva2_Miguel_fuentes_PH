import { Component, OnInit } from '@angular/core';
import {IonHeader , IonToolbar,IonTitle, IonContent,IonButtons, IonBackButton, IonList,IonItem, IonToggle, IonButton, IonIcon } from '@ionic/angular/standalone'
import { Configuracion } from 'src/app/servicios/configuracion';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-configuracion',
  templateUrl: './configuracion.component.html',
  styleUrls: ['./configuracion.component.scss'],
  standalone: true,
  imports:[FormsModule, IonHeader , IonToolbar,IonTitle, IonContent,IonButtons, IonBackButton, IonItem, IonList, IonToggle ]
})
export class ConfiguracionComponent  implements OnInit {

  permitirEliminar: boolean = false;

  constructor(private configService: Configuracion) { }

  async ngOnInit() {
    this.permitirEliminar = this.configService.permitirEliminarInicio;
  }

  async cambioToggle(){
    this.configService.setPermitirEliminar(this.permitirEliminar);
  }

}
