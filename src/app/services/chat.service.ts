import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { MsgWatchPlugin } from 'msg-watch';
import {
  ContactPayload,
  Contacts,
  NamePayload,
} from '@capacitor-community/contacts';

export interface WhatsappMessage {
  key: string;
  telefono: string;
  nombre?: string;
  timestamp: Date;
  contenido: {
    texto: string;
  };
}

@Injectable({
  providedIn: 'root',
})
export class ChatService {
  contactos!: ContactPayload[];
  constructor(private http: HttpClient) {}

  async searchContacts(): Promise<ContactPayload[]> {
    try {
      // Solicitamos el permiso
      const permission = await Contacts.requestPermissions();

      if (permission.contacts === 'granted') {
        try {
          const result = await Contacts.getContacts({
            projection: {
              name: true,
              phones: true,
            },
          });

          alert('Contactos obtenidos: ' + result.contacts.length);
          return result.contacts;
        } catch (contactError) {
          alert('Error al obtener contactos: ' + JSON.stringify(contactError));
          throw contactError;
        }
      } else {
        const errorMsg =
          `Permiso no otorgado. Estado actual: ${permission.contacts}. ` +
          'Por favor, otorga los permisos de contactos en la configuración de la aplicación.';
        alert(errorMsg);
        throw new Error(errorMsg);
      }
    } catch (error) {
      let errorDetails = 'Error en searchContacts:\n';
      if (error instanceof Error) {
        errorDetails += `Nombre: ${error.name}\n`;
        errorDetails += `Mensaje: ${error.message}\n`;
        errorDetails += `Stack: ${error.stack}\n`;
      } else if (typeof error === 'object') {
        errorDetails += Object.getOwnPropertyNames(error)
          .map((key) => `${key}: ${(error as any)[key]}`)
          .join('\n');
      } else {
        errorDetails += String(error);
      }
      alert(errorDetails);
      throw error;
    }
  }

  async setupNotificationListeners() {
    this.contactos = await this.searchContacts();

    window.addEventListener('notification', (notification: any) => {
      const normalizarTexto = (texto: any) =>
        texto
          ?.normalize('NFC') // uniforma representación interna de caracteres Unicode
          .trim() // elimina espacios invisibles o al final
          .toLowerCase(); // evita problemas de mayúsculas/minúsculas

      if (normalizarTexto(notification.title) == 'tú') return;

      let contactoEncontrado = null;

      if (!notification.title.includes('+57'))
        contactoEncontrado = this.contactos.find(
          ({ name }) =>
            normalizarTexto(name?.display) ===
            normalizarTexto(notification.title),
        );

      // alert('Contacto encontrado: ' + JSON.stringify(contactoEncontrado));
      // Crear el mensaje en el formato requerido
      const message: WhatsappMessage = {
        key: notification.key,
        telefono:
          contactoEncontrado && contactoEncontrado.phones
            ? contactoEncontrado.phones[0].number
            : notification.title,
        timestamp: new Date(notification.when),
        contenido: {
          texto: notification.text,
        },
      };

      if (
        contactoEncontrado &&
        contactoEncontrado.name &&
        contactoEncontrado.name.display
      )
        message.nombre = contactoEncontrado.name.display;

      // Enviar el mensaje a la API
      this.sendMessageToApi(message).subscribe({
        next: async (res: any) => {
          await MsgWatchPlugin.reply({
            text: res.respuesta,
            key: res.mensaje.key,
          });
          // alert('Respuesta enviada: ' + JSON.stringify(res));
        },
        error: (err) => {
          let errorMessage = 'Error al enviar el mensaje a la API:\n';

          if (err.error instanceof ErrorEvent) {
            // Error del cliente (red, etc)
            errorMessage += `Error del cliente: ${err.error.message}`;
          } else {
            // Error del servidor
            errorMessage += `Código de error: ${err.status}\n`;
            errorMessage += `Mensaje: ${err.error?.message || err.message || 'Desconocido'}\n`;
            if (err.error?.error) {
              errorMessage += `Detalle: ${JSON.stringify(err.error.error)}\n`;
            }
          }

          alert(errorMessage);
        },
        complete: () => {
          console.log('Proceso de envío completado.');
        },
      });
    });
  }

  sendMessageToApi(message: WhatsappMessage) {
    const headers = new HttpHeaders({ 'X-API-Key': environment.apikey });

    return this.http.post<WhatsappMessage>(
      `${environment.backend}messages`,
      message,
      { headers },
    );
  }
}
