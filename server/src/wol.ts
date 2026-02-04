import dgram from 'dgram';
import {Socket} from "node:dgram";

// Create UDP client
const socket = dgram.createSocket('udp4');

socket.once('listening', () => {
    socket.setBroadcast(true);
});

export default function wol(mac: string) {
    // Create a magic packet to wake up the device
    const macBuffer = Buffer.from(mac.replace(/[:-]/g, ''), 'hex');

    const mpHeader = Buffer.alloc(6, 0xff);

    const mpPayload = Buffer.alloc(96); // 6 bytes * 16 times
    for (let i = 0; i < mpPayload.length; i += 6)
        macBuffer.copy(mpPayload, i);

    const magicPacket = Buffer.concat([mpHeader, mpPayload]);

    // Send a magic packet to both UDP port 7 and 9
    return Promise.all([sendMagicPacket(socket, magicPacket, 7), sendMagicPacket(socket, magicPacket, 9)]);
}

function sendMagicPacket(socket: Socket, magicPacket: Buffer, port: 7 | 9): Promise<void> {
    return new Promise((resolve, reject) => {
        socket.send(magicPacket, 0, magicPacket.length, port, '255.255.255.255', (e => {
            if (e) reject(e);
            else resolve();
        }));
    });
}