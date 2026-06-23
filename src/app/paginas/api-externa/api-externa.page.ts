import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel, IonButtons, IonBackButton, IonAvatar } from '@ionic/angular/standalone';

@Component({
  selector: 'app-api-externa',
  templateUrl: './api-externa.page.html',
  standalone: true,
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel, IonButtons, IonBackButton, IonAvatar, CommonModule]
})
export class ApiExternaPage implements OnInit {
  dados: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    // Buscando dados de uma API de testes
    this.http.get<any[]>('https://jsonplaceholder.typicode.com/users')
      .subscribe(res => {
        this.dados = res;
      });
  }
}