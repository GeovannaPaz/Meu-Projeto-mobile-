import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel, IonInput, IonButton, IonIcon, IonButtons, IonBackButton } from '@ionic/angular/standalone';
import { Firestore, collection, addDoc, collectionData, deleteDoc, doc } from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { addIcons } from 'ionicons';
import { trashOutline, addCircle } from 'ionicons/icons';

@Component({
  selector: 'app-firebase-crud',
  templateUrl: './firebase-crud.page.html',
  standalone: true,
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel, IonInput, IonButton, IonIcon, IonButtons, IonBackButton, CommonModule, FormsModule]
})
export class FirebaseCrudPage {
  novoItem: string = "";
  itens$: Observable<any[]>;

  constructor(private firestore: Firestore) {
    addIcons({ trashOutline, addCircle });
    // Conecta à coleção 'tarefas' no Firebase
    const dadosCollection = collection(this.firestore, 'tarefas');
    this.itens$ = collectionData(dadosCollection, { idField: 'id' }) as Observable<any[]>;
  }

  async adicionar() {
    if (this.novoItem.length > 0) {
      await addDoc(collection(this.firestore, 'tarefas'), { nome: this.novoItem });
      this.novoItem = ""; // Limpa o campo
    }
  }

  async remover(id: string) {
    const documento = doc(this.firestore, 'tarefas', id);
    await deleteDoc(documento);
  }
}