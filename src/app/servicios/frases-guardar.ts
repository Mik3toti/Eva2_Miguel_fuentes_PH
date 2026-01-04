import { Injectable } from '@angular/core';
import { Frase } from '../Modelo/Modelo';
import { CapacitorSQLite,  SQLiteDBConnection, SQLiteConnection } from '@capacitor-community/sqlite';
import { Capacitor } from '@capacitor/core';

@Injectable({
  providedIn: 'root',
})
export class FrasesGuardar {
  
  private _Frase:Frase [] = [

    //new Frase("Debemos aceptar la decepción finita, pero a pesar de ello debemos mantener la esperanza infinita","Martin Luther King Jr.")
  //frease de prueba
  ]

  sqlite:SQLiteConnection = new SQLiteConnection(CapacitorSQLite)
  plataforma:String ="";
  DB_NAME: string = "gestion_citas";
  DB_ENCRIPTADA: boolean = false;
  DB_MODE: string ="no-encryption";
  DB_VERSION: number = 1 ;
  DB_READ_ONLY: boolean = false;
  DB_SQL_TABLAS: string = 'CREATE TABLE IF NOT EXISTS gestion_citas (id INTEGER PRIMARY KEY AUTOINCREMENT, cita TEXT NOT NULL, autor TEXT NOT NULL);';
  db!: SQLiteDBConnection;

  constructor() {}

  private async _iniciarPluginWeb() : Promise<void>{
    await customElements.whenDefined('jeep-sqlite')
    const jeepSqliteEl = document.querySelector("jeep-sqlite")
    if( jeepSqliteEl !=null){
      await this.sqlite.initWebStore()
    }
  }

  private inicializado = false;

  async iniciarPlugin(){
    if(this.inicializado) return;
    this.plataforma = Capacitor.getPlatform()
    if(this.plataforma =="web"){
      await this._iniciarPluginWeb()
    }
    await this.abrirConexion()
    await this.db.execute(this.DB_SQL_TABLAS)
    await this.cargarFrase();
    this.inicializado = true;
  }

  async abrirConexion() {                    
    const ret = await this.sqlite.checkConnectionsConsistency() 
    const isConn = (await this.sqlite.isConnection(this.DB_NAME, this.DB_READ_ONLY)).result
    if(ret.result && isConn) {
      this.db = await this.sqlite.retrieveConnection(this.DB_NAME, this.DB_READ_ONLY)      
    } else {
      this.db = await this.sqlite.createConnection(
        this.DB_NAME,
        this.DB_ENCRIPTADA,
        this.DB_MODE,
        this.DB_VERSION,
        this.DB_READ_ONLY
      )
    }
    await this.db.open()
}

  async cargarFrase(){
    const res = await this.db.query('SELECT * FROM gestion_citas');
    this._Frase = res.values?.map(
      (f: any) => new Frase(f.cita, f.autor)
    ) || [];

  }

  async agregarFrase(addCita:Frase){ //agrega la frase
    //this._Frase.push(addCita)
    const sql = ' INSERT INTO gestion_citas(cita,autor) VALUES(?,?)'
    await this.db.run(sql,[addCita.cita, addCita.autor]);
    await this.cargarFrase();
    
  }

  getFrase():Frase[] {

    
    return this._Frase
  }

  async eliminarFrase(index:number) {
    const frase = this._Frase[index];
    if (!frase) return;

    await this.db.run(
      'DELETE FROM gestion_citas WHERE cita = ? AND autor = ?',
      [frase.cita, frase.autor]
    );
    await this.cargarFrase();
    
  }
}
