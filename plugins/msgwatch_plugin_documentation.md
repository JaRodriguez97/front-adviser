# Documentación Plugin MsgWatch para Capacitor

## 1️⃣ Estructura del proyecto

```
adviser/                      <-- raíz de tu proyecto Capacitor
│
├─ package.json               <-- package.json principal del proyecto
├─ capacitor.config.ts        <-- configuración de Capacitor
├─ plugins/                   <-- carpeta donde se guardan plugins locales
│   └─ msg-watch/             <-- plugin MsgWatch
│       ├─ android/           <-- código Android del plugin
│       │   ├─ src/main/java/com/mycompany/msgwatch/
│       │   │   ├─ MsgWatchPlugin.java
│       │   │   └─ MsgWatchService.java
│       │   └─ src/main/AndroidManifest.xml
│       └─ package.json       <-- package.json del plugin
│
├─ src/                       <-- frontend de tu proyecto (Angular, React, etc.)
│   └─ main.ts                <-- donde inicializas app y escuchas eventos del plugin
└─ android/                   <-- proyecto Android generado por Capacitor
```

## 2️⃣ Rutas importantes

| Archivo / Carpeta                                    | Función                                                                 |
|------------------------------------------------------|------------------------------------------------------------------------|
| `plugins/msg-watch/android/src/main/java/...`       | Contiene el código Java del plugin y el servicio de notificaciones      |
| `MsgWatchPlugin.java`                                | Plugin principal que expone métodos a JS y envía eventos                |
| `MsgWatchService.java`                               | Servicio que escucha notificaciones y llama a los métodos del plugin    |
| `AndroidManifest.xml`                                | Registra el servicio y permisos necesarios para escuchar notificaciones|
| `plugins/msg-watch/package.json`                     | Configuración del plugin para npm / Capacitor                          |
| `src/main.ts`                                       | Código JS/TS para escuchar los eventos `notification` y `notificationRemoved` |
| `adviser/plugins`                                   | Carpeta donde se guardan los plugins locales                           |
| `npx cap sync android`                               | Copia los plugins al proyecto Android y sincroniza dependencias        |

## 3️⃣ Contenido del AndroidManifest.xml

```xml
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    package="com.mycompany.msgwatch">

    <!-- Permiso necesario para escuchar notificaciones -->
    <uses-permission android:name="android.permission.BIND_NOTIFICATION_LISTENER_SERVICE"/>

    <application
        android:allowBackup="true"
        android:label="MsgWatch"
        android:supportsRtl="true">

        <!-- Servicio que escucha las notificaciones -->
        <service
            android:name=".MsgWatchService"
            android:label="MsgWatchService"
            android:permission="android.permission.BIND_NOTIFICATION_LISTENER_SERVICE">
            <intent-filter>
                <action android:name="android.service.notification.NotificationListenerService" />
            </intent-filter>
        </service>

    </application>

</manifest>
```

## 4️⃣ Uso del plugin en JS/TS

```typescript
import { MsgWatch } from 'msg-watch';

// Verificar si el listener está activo
async function checkListener() {
  const result = await MsgWatch.isListenerEnabled();
  console.log('Listener habilitado:', result.enabled);
}

// Abrir ajustes del listener
function openSettings() {
  MsgWatch.openListenerSettings();
}

// Escuchar notificaciones entrantes
window.addEventListener('notification', (event: any) => {
  console.log('Notificación recibida:', event.detail);
});

// Escuchar notificaciones removidas
window.addEventListener('notificationRemoved', (event: any) => {
  console.log('Notificación eliminada:', event.detail);
});

// Llamadas de ejemplo
checkListener();
```

## 5️⃣ Flujo de trabajo completo

1. Escribir el plugin en `plugins/msg-watch/android/...`.
2. Asegurarse de tener `package.json` en `msg-watch` para que npm pueda instalarlo.
3. Instalar plugin localmente desde la raíz del proyecto:

```bash
npm install ./plugins/msg-watch
```

4. Sincronizar Android:

```bash
npx cap sync android
```

5. Escuchar eventos en JS/TS (`notification` y `notificationRemoved`).
6. Abrir ajustes y verificar permisos desde JS.

---

Con esto tienes **toda la información organizada y lista** para usar tu plugin `MsgWatch` en tu proyecto Capacitor y para futuras referencias.

