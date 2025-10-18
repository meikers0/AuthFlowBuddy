const { Client, GatewayIntentBits, PermissionsBitField } = require('discord.js');
const { joinVoiceChannel, createAudioPlayer, createAudioResource, NoSubscriberBehavior, AudioPlayerStatus } = require('@discordjs/voice');
const ffmpeg = require('ffmpeg-static');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildVoiceStates,
    ]
});

const player = createAudioPlayer({
    behaviors: {
        noSubscriber: NoSubscriberBehavior.Pause,
    },
});

let connection = null;

client.once('ready', () => {
    console.log(`¡Bot de música listo! Logeado como ${client.user.tag}`);
});

client.on('messageCreate', async message => {
    if (message.author.bot) return;
    if (!message.content.startsWith('!')) return;

    const args = message.content.slice(1).trim().split(/ +/);
    const command = args.shift().toLowerCase();

    if (command === 'join') {
        if (!message.member.voice.channel) {
            return message.reply('¡Debes estar en un canal de voz para que pueda unirme!');
        }

        try {
            connection = joinVoiceChannel({
                channelId: message.member.voice.channel.id,
                guildId: message.guild.id,
                adapterCreator: message.guild.voiceAdapterCreator,
            });
            message.reply(`¡Me he unido al canal de voz: **${message.member.voice.channel.name}**!`);

            connection.subscribe(player);
            console.log('Bot conectado al canal de voz.');
        } catch (error) {
            console.error(error);
            message.reply('Hubo un error al intentar unirme al canal de voz.');
        }
    }

    if (command === 'play') {
        if (!connection) {
            return message.reply('¡Primero debes usar `!join` para que me una a un canal de voz!');
        }
        if (args.length === 0) {
            return message.reply('¡Por favor, proporciona la ruta o el nombre de archivo de la canción!');
        }

        const songPath = args.join(' ');

        try {
            const resource = createAudioResource(songPath, {
                inlineVolume: true,
            });
            player.play(resource);
            message.reply(`¡Reproduciendo: **${songPath}**!`);

            player.on(AudioPlayerStatus.Playing, () => {
                console.log('Reproductor de audio: Reproduciendo');
            });
            player.on(AudioPlayerStatus.Idle, () => {
                console.log('Reproductor de audio: Inactivo (canción terminada)');
            });
            player.on('error', error => {
                console.error(`Error del reproductor de audio: ${error.message}`);
                message.reply(`¡Hubo un error al reproducir la canción! Asegúrate de que la ruta del archivo sea correcta y que sea un archivo .wav.`);
            });

        } catch (error) {
            console.error(error);
            message.reply(`¡Hubo un error al reproducir la canción: **${songPath}**! Asegúrate de que el archivo exista y sea un .wav válido.`);
        }
    }

    if (command === 'himno') {
        if (!message.member.voice.channel) {
            return message.reply('¡Debes estar en un canal de voz para que pueda reproducir el himno!');
        }

        try {
            if (!connection) {
                connection = joinVoiceChannel({
                    channelId: message.member.voice.channel.id,
                    guildId: message.guild.id,
                    adapterCreator: message.guild.voiceAdapterCreator,
                });
                connection.subscribe(player);
                console.log('Bot conectado al canal de voz para reproducir himno.');
            }

            const resource = createAudioResource('music/himno.wav', {
                inlineVolume: true,
            });
            player.play(resource);
            message.reply('🎵 ¡Reproduciendo el himno!');
            console.log('Reproduciendo himno.wav');

        } catch (error) {
            console.error('Error reproduciendo himno:', error);
            message.reply('Hubo un error al reproducir el himno. Verifica que el archivo music/himno.wav exista.');
        }
    }

    if (command === 'pause') {
        if (player.state.status === AudioPlayerStatus.Playing) {
            player.pause();
            message.reply('Música pausada.');
        } else {
            message.reply('No hay música reproduciéndose o ya está pausada.');
        }
    }

    if (command === 'resume') {
        if (player.state.status === AudioPlayerStatus.Paused) {
            player.unpause();
            message.reply('Música reanudada.');
        } else {
            message.reply('No hay música pausada para reanudar.');
        }
    }

    if (command === 'stop') {
        if (player.state.status !== AudioPlayerStatus.Idle) {
            player.stop();
            message.reply('Música detenida.');
        } else {
            message.reply('No hay música reproduciéndose para detener.');
        }
    }

    if (command === 'leave') {
        if (connection) {
            connection.destroy();
            connection = null;
            player.stop();
            message.reply('¡He salido del canal de voz!');
            console.log('Bot desconectado del canal de voz.');
        } else {
            message.reply('¡No estoy en ningún canal de voz!');
        }
    }
});

client.login(process.env.DISCORD_TOKEN);

const express = require('express');
const app = express();
const port = process.env.PORT || 5000;

app.get('/', (req, res) => {
    res.send('¡Bot está online!');
});

app.listen(port, '0.0.0.0', () => {
    console.log(`Servidor web escuchando en el puerto ${port}`);
});
