import { Component, OnInit } from '@angular/core';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  // IonList,
  // IonItem,
  // IonLabel,
  ToastController,
  AlertController,
  // IonListHeader,
  IonIcon,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { checkmarkCircle, alertCircle } from 'ionicons/icons';
import { FormsModule } from '@angular/forms';
import { CommonModule, DatePipe } from '@angular/common';
import { MsgWatchPlugin } from 'msg-watch';

// import {
//   ChatItemComponent,
// } from '../../components/chat-item/chat-item.component';
import { ChatService } from '../../services/chat.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    IonIcon,
    // IonListHeader,
    CommonModule,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButton,
    // IonList,
    // IonItem,
    // IonLabel,
    // ChatItemComponent,
  ],
  providers: [DatePipe],
})
export class HomePage implements OnInit {
  isListenerEnabled = false;

  constructor(
    private toastController: ToastController,
    private alertController: AlertController,
    private chatService: ChatService,
  ) {
    addIcons({ checkmarkCircle, alertCircle });
  }

  async ngOnInit() {
    // Inicializar el servicio de chat
    await this.chatService.setupNotificationListeners();

    // Verificar el estado del permiso primero
    await this.checkPermissionStatus();

    if (!this.isListenerEnabled) await this.verificar();

    // Añadir listener para cuando la app vuelve a primer plano
    document.addEventListener('resume', async () => {
      await this.checkPermissionStatus();
      if (this.isListenerEnabled) {
        const toast = await this.toastController.create({
          message: 'Permisos de notificación activados correctamente',
          duration: 2000,
          position: 'bottom',
          color: 'success',
        });
        await toast.present();
      }
    });
  }

  async verificar() {
    try {
      const result = await MsgWatchPlugin.isListenerEnabled();
      this.isListenerEnabled = result.enabled;

      if (!result.enabled) {
        const alert = await this.alertController.create({
          header: 'Permiso Requerido',
          message:
            'Para recibir Mensajes de WhatsApp, necesitamos acceso a las notificaciones. ¿Deseas configurarlo ahora?',
          buttons: [
            {
              text: 'No',
              role: 'cancel',
            },
            {
              text: 'Sí',
              handler: () => {
                this.openSettings();
              },
            },
          ],
        });
        await alert.present();
      } else {
        const toast = await this.toastController.create({
          message: 'El servicio de notificaciones está activo',
          duration: 2000,
          position: 'bottom',
          color: 'success',
        });
        await toast.present();
      }
    } catch (error) {
      const toast = await this.toastController.create({
        message: 'Error al verificar los permisos',
        duration: 2000,
        position: 'bottom',
        color: 'danger',
      });
      await toast.present();
    }
  }

  private async checkPermissionStatus() {
    try {
      const result = await MsgWatchPlugin.isListenerEnabled();
      this.isListenerEnabled = result.enabled;
    } catch (error) {
      await this.showErrorToast('Error al verificar el estado del servicio');
    }
  }

  private async showToast(
    message: string,
    color: 'success' | 'warning' | 'danger' | 'info',
  ) {
    const toast = await this.toastController.create({
      message,
      duration: 3000,
      position: 'bottom',
      color,
    });
    await toast.present();
  }

  private async showErrorToast(message: string) {
    const toast = await this.toastController.create({
      message,
      duration: 3000,
      position: 'bottom',
      color: 'danger',
    });
    await toast.present();
  }

  async openSettings() {
    try {
      // Primero mostramos instrucciones al usuario
      const alert = await this.alertController.create({
        header: 'Configuración de Permisos',
        message:
          'Se abrirá la configuración de Android. Por favor:\n\n' +
          '1. Busca esta aplicación en la lista\n' +
          '2. Activa el permiso de "Acceso a notificaciones"\n' +
          '3. Vuelve a la aplicación y verifica nuevamente',
        buttons: [
          {
            text: 'Cancelar',
            role: 'cancel',
            handler: () => {
              this.showToast('Configuración cancelada', 'warning');
            },
          },
          {
            text: 'Abrir Configuración',
            role: 'confirm',
            handler: async () => {
              this.showToast('Abriendo configuración...', 'info');

              await MsgWatchPlugin.openListenerSettings();
            },
          },
        ],
      });
      await alert.present();
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Error desconocido';
      this.showToast(
        `Error al mostrar instrucciones: ${errorMessage}`,
        'danger',
      );
    }
  }
}
