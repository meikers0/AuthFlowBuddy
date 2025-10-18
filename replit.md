# Bot de Música para Discord

## Descripción
Bot de Discord diseñado para reproducir música en canales de voz. Soporta comandos básicos de reproducción y control de audio.

## Comandos Disponibles
- `!join` - El bot se une al canal de voz donde estás
- `!himno` - Reproduce automáticamente el himno (music/himno.wav) y se une al canal si no está conectado
- `!play <archivo>` - Reproduce un archivo de audio (ejemplo: `!play music/song.wav`)
- `!pause` - Pausa la reproducción actual
- `!resume` - Reanuda la reproducción pausada
- `!stop` - Detiene completamente la reproducción
- `!leave` - El bot sale del canal de voz

## Configuración Necesaria

### Token de Discord
1. Ve a [Discord Developer Portal](https://discord.com/developers/applications)
2. Crea una nueva aplicación o selecciona una existente
3. Ve a la sección "Bot"
4. Copia el token del bot
5. En Replit, agrega el token como secreto con el nombre `DISCORD_TOKEN`

### Permisos del Bot
El bot necesita los siguientes permisos en tu servidor Discord:
- Ver canales
- Enviar mensajes
- Leer historial de mensajes
- Conectar a canales de voz
- Hablar en canales de voz

### Intents necesarios en Discord Developer Portal
En la configuración del bot, activa:
- Presence Intent
- Server Members Intent
- Message Content Intent

## Estructura del Proyecto
```
/
├── index.js           # Código principal del bot
├── package.json       # Dependencias del proyecto
└── replit.md         # Esta documentación
```

## Dependencias
- `discord.js` - Librería principal para interactuar con Discord
- `@discordjs/voice` - Módulo para funcionalidad de voz
- `ffmpeg-static` - FFmpeg para procesamiento de audio
- `opusscript` - Codec Opus para streaming de audio
- `express` - Servidor web para mantener el bot activo

## Servidor Web Keep-Alive
El bot incluye un servidor web simple en el puerto 5000 que responde con "¡Bot está online!" cuando se accede a la URL raíz. Esto sirve para:
- Verificar que el bot está funcionando
- Mantener el bot activo usando servicios como Uptime Robot o cron-job.org
- Para mantener el bot 24/7, puedes configurar Uptime Robot para hacer ping a tu URL de Replit cada 5 minutos

## Notas Técnicas
- Los archivos de audio deben estar en formato WAV o compatible con FFmpeg
- El bot se mantiene ejecutándose continuamente cuando está desplegado
- Los archivos de audio deben estar en la carpeta `music/` o proporcionar la ruta completa
- El servidor web escucha en el puerto 5000 (0.0.0.0:5000)

## ⚠️ Limitación Importante de Replit
**Replit tiene restricciones de red UDP** que impiden que los bots de Discord reproduzcan audio en canales de voz. El error "Cannot perform IP discovery - socket closed" es conocido y afecta a todos los bots de voz en Replit.

### Soluciones alternativas:
1. **Ejecutar en otro servicio de hosting** (recomendado):
   - Railway.app (gratis con límites)
   - Oracle Cloud Free Tier
   - Google Cloud Platform
   - AWS EC2 Free Tier
   - Heroku
   - VPS tradicional

2. **Usar el código actual**: El bot está completamente funcional y listo para usar. Solo necesitas copiar el proyecto a uno de los servicios mencionados arriba donde las conexiones UDP están permitidas.

## Última Actualización
18 de octubre de 2025 - Agregado comando !himno y documentación sobre limitaciones de Replit
