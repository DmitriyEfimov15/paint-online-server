import {
  MessageBody,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';

@WebSocketGateway({ cors: true })
export class PaintGateway {
  @WebSocketServer()
  server: Server;

  handleConnection(client: Socket) {
    const { roomId, name } = client.handshake.query;
    if (roomId && typeof roomId === 'string') {
      client.join(roomId);
      console.log(`Клиент ${name} присоединился к комнате ${roomId}`);
    }
  }

  handleDisconnect(client: Socket) {
    console.log(`Клиент ${client.id} отключился`);
  }

  @SubscribeMessage('paint')
  handlePaint(@MessageBody() message: any, @ConnectedSocket() client: Socket) {
    const rooms = Array.from(client.rooms).filter((r) => r !== client.id);
    rooms.forEach((roomId) => {
      this.server.to(roomId).emit('paint', message);
    });
  }

  @SubscribeMessage('canvas_action')
  handleCanvasAction(
    @MessageBody() message: any,
    @ConnectedSocket() client: Socket,
  ) {
    const rooms = Array.from(client.rooms).filter((r) => r !== client.id);
    rooms.forEach((roomId) => {
      this.server.to(roomId).emit('canvas_update', message);
    });
  }
}
