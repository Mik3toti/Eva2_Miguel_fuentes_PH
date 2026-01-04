import { Component, OnInit } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonFab, IonFabButton, IonIcon, IonFabList, IonButtons, IonButton, IonCardSubtitle, IonCardTitle, IonCardHeader, IonCard, IonCardContent } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { add, chevronForward, chevronUpCircle, document, colorPalette, globe } from 'ionicons/icons';
import { IonItem, IonTextarea } from '@ionic/angular/standalone';
import { settingsOutline } from 'ionicons/icons';
import { RouterModule } from '@angular/router';
import { ConfiguracionComponent } from '../Paginas/configuracion/configuracion.component';
import { FrasesGuardar } from '../servicios/frases-guardar';
import { Frase } from '../Modelo/Modelo';
import { CommonModule } from '@angular/common';
import { Configuracion } from '../servicios/configuracion';
import { CitaPruebaComponent } from '../componente/cita-prueba/cita-prueba.component';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [CitaPruebaComponent, IonCardContent, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle,  RouterModule, IonFabList, IonHeader, IonToolbar, IonTitle, IonContent, IonFab, IonFabButton, IonIcon, IonItem, IonTextarea, IonButtons, IonButton, CommonModule],
})
export class HomePage implements OnInit {

  fraseAleatoria?: Frase;
  permitirEliminar: boolean = false;
  //frase:Frase[] = []
  constructor(
    private FraseService:FrasesGuardar,
    private configService: Configuracion,

  ) {
      addIcons({chevronUpCircle,document,colorPalette,globe,chevronForward,add});
      addIcons({settingsOutline})}
  
  
  
   ngOnInit(){
    //this.frase = this.FraseService.getFrase()
   // this.mostrarFraseAleatoria();
  }

  mostrarFraseAleatoria(){
    const frases = this.FraseService.getFrase();
    if(frases.length > 0){
      const indice = Math.floor(Math.random()*frases.length);
      this.fraseAleatoria = frases [indice];
    }
  }

  async ionViewWillEnter(){
    //this.permitirEliminar = this.configService.getPermitirEliminar();
    //this.mostrarFraseAleatoria();
    //this.frase = this.FraseService.getFrase();
    await this.FraseService.iniciarPlugin();
    this.permitirEliminar = this.configService.getPermitirEliminar();
    this.mostrarFraseAleatoria();
  }

  

  eliminarCitaInicio(){
    if (!this.fraseAleatoria) return;
    const frases = this.FraseService.getFrase();
    const index = frases.indexOf(this.fraseAleatoria);

    if (index >= 0) {
      this.FraseService.eliminarFrase(index);

    }
  }

}
