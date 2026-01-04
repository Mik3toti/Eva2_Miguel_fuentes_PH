import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';


@Injectable({
  providedIn: 'root',
})
export class Configuracion {

  permitirEliminarInicio: boolean = false;

  KEY_ELIMINAR_INICIO = 'permitirEliminarInicio';

  constructor(){
    this.cargarConfiguracion();
  }

  async cargarConfiguracion(){
    const {value} = await Preferences.get({key: this.KEY_ELIMINAR_INICIO});
    this.permitirEliminarInicio = value ==='true';
  }

  async setPermitirEliminar(valor:boolean){
    this.permitirEliminarInicio = valor;
    await Preferences.set({key: this.KEY_ELIMINAR_INICIO,
      value: String(valor)
    });
  }

  getPermitirEliminar(): boolean{
    return this.permitirEliminarInicio;
  }
  
}
