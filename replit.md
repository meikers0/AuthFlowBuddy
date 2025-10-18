# Bot de Música para Discord

## Descripción
Bot de Discord diseñado para reproducir música en canales de voz. Soporta comandos básicos de reproducción y control de audio.

## Comandos Disponibles
- `!join` - El bot se une al canal de voz donde estás
- `!play <archivo>` - Reproduce un archivo de audio (ejemplo: `!play song.wav`)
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

## Notas Técnicas
- Los archivos de audio deben estar en formato WAV o compatible con FFmpeg
- El bot se mantiene ejecutándose continuamente cuando está desplegado
- Los archivos de audio deben estar en la misma carpeta que index.js o proporcionar la ruta completa

## Última Actualización
18 de octubre de 2025 - Configuración inicial del bot
