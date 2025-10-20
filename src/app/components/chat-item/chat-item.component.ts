import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { IonItem, IonLabel, IonBadge } from '@ionic/angular/standalone';

export interface ChatMessage {
  key: string;
  package: string;
  sender: string;
  text: string;
  time: number;
}

export interface Chat {
  sender: string;
  messages: ChatMessage[];
  lastMessage?: ChatMessage;
  unreadCount: number;
}

@Component({
  selector: 'app-chat-item',
  templateUrl: './chat-item.component.html',
  styleUrls: ['./chat-item.component.scss'],
  standalone: true,
  imports: [CommonModule, IonItem, IonLabel, IonBadge],
})
export class ChatItemComponent {
  @Input() chat!: Chat;

  constructor(private router: Router) {}

  handleClick() {
    // Navegar a la página de conversación
    this.router.navigate(['/conversation', this.chat.sender], {
      state: { chat: this.chat },
    });
  }
}
