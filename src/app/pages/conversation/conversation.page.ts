import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonLabel,
  // IonInput,
  // IonFooter,
  // IonButton,
  ToastController,
} from '@ionic/angular/standalone';
import { ChatService, WhatsappMessage } from '../../services/chat.service';

@Component({
  selector: 'app-conversation',
  templateUrl: './conversation.page.html',
  styleUrls: ['./conversation.page.scss'],
  standalone: true,
  imports: [
    // IonButton,
    // IonFooter,
    // IonInput,
    CommonModule,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonButtons,
    IonBackButton,
    IonTitle,
    IonContent,
    IonList,
    IonItem,
    IonLabel,
  ],
})
export class ConversationPage {
  // newMessage: string = '';
  telefono?: string;
  nombre?: string;
  mensajes: WhatsappMessage[] = [];

  constructor(
    private route: ActivatedRoute,
    private chatService: ChatService,
    private toastController: ToastController,
  ) {
    this.telefono = this.route.snapshot.paramMap.get('sender') || undefined;
  }

  // async sendMessage() {
  //   if (!this.newMessage.trim() || !this.telefono) return;

  //   try {
  //     const message: WhatsappMessage = {
  //       key: 'local-' + Date.now(),
  //       telefono: this.telefono,
  //       nombre: this.nombre || this.telefono,
  //       timestamp: new Date(),
  //       contenido: {
  //         texto: this.newMessage.trim(),
  //       },
  //     };

  //     // Enviar el mensaje a través del servicio
  //     this.chatService.sendMessageToApi(message).subscribe({
  //       next: (res) => {
  //         // Limpiar el campo de mensaje al enviarse exitosamente
  //         this.newMessage = '';
  //         this.mensajes.push(res);
  //       },
  //       error: async (error) => {
  //         console.error('Error al enviar mensaje:', error);
  //         const toast = await this.toastController.create({
  //           message: error?.message || 'Error al enviar el mensaje',
  //           duration: 3000,
  //           position: 'bottom',
  //           color: 'danger',
  //         });
  //         await toast.present();
  //       },
  //     });
  //   } catch (error) {
  //     console.error('Error inesperado:', error);
  //     const toast = await this.toastController.create({
  //       message: 'Error inesperado al enviar el mensaje',
  //       duration: 3000,
  //       position: 'bottom',
  //       color: 'danger',
  //     });
  //     await toast.present();
  //   }
  // }
}
