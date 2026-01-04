import { Component, OnInit } from '@angular/core';
import { IonHeader, IonListHeader, IonLabel, IonList, IonItem, IonTitle, IonToolbar, IonIcon, IonButtons, IonButton, IonBackButton, IonInput, IonContent, IonNote, IonText } from "@ionic/angular/standalone";
import { FrasesGuardar } from 'src/app/servicios/frases-guardar';
import { Frase } from 'src/app/Modelo/Modelo';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { addIcons } from 'ionicons';
import { create, ellipsisHorizontal, ellipsisVertical, helpCircle, personCircle, search, star, trash } from 'ionicons/icons';
import { CitaPruebaComponent } from 'src/app/componente/cita-prueba/cita-prueba.component';

@Component({
  selector: 'app-gestion-de-citas',
  templateUrl: './gestion-de-citas.component.html',
  styleUrls: ['./gestion-de-citas.component.scss'],
  standalone: true,
  imports: [CitaPruebaComponent, CommonModule, FormsModule, IonContent, IonButton, IonButtons, IonIcon, IonToolbar, IonTitle, IonItem, IonList, IonLabel, IonListHeader, IonHeader, IonBackButton, IonInput, IonNote, IonText],
})
export class GestionDeCitasComponent  implements OnInit {

  
    frase:Frase[] = []; //iniciamos la frase como array

    cita: string = "";
    autor : string = "";


    constructor(

      private FraseService:FrasesGuardar //servicio para guardar las frases
    ) {
       addIcons({trash,create,ellipsisHorizontal,ellipsisVertical,helpCircle,personCircle,search,star}); //icono de eliminar
       }

    async ionViewWillEnter() {
      await this.FraseService.iniciarPlugin(); 
      this.frase = this.FraseService.getFrase();
    }

    ngOnInit(): void {
      //this.frase = this.FraseService.getFrase()
    }

    async agregar(){ //con esto agregamos la nueva frase

      if (this.cita.trim().length >= 5 && this.autor.trim().length >=2){ // iif para versi ambos campos de la frases se completan

        const nuevaCita = new Frase(this.cita, this.autor);

       await this.FraseService.agregarFrase(nuevaCita);

        this.FraseService.getFrase();

        

        this.cita = '';
        this.autor = '';
      } 
    }

    eliminar(index:number){ //para eliminar una frase
        this.FraseService.eliminarFrase(index).then(() => {
      this.frase = this.FraseService.getFrase();
    });
      //this.frase.splice(index,1);
    }
  }