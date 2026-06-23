import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonIcon } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { globeOutline, cloudUploadOutline } from 'ionicons/icons';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  // AQUI: Precisamos de todos esses itens para os botões e navegação funcionarem
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonIcon, RouterLink],
})
export class HomePage {
  constructor() {
    // Aqui registramos os ícones que usamos no HTML
    addIcons({ globeOutline, cloudUploadOutline });
  }
}