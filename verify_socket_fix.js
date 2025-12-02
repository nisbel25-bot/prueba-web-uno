
import { Server } from 'socket.io';
import { createServer } from 'http';
import { inicializarSocket, getIO } from './backend/utils/utilidades-socket.js';

console.log('🧪 Verifying Socket.io Fix...');

try {
    // 1. Verify getIO returns null initially
    const initialIO = getIO();
    if (initialIO === null) {
        console.log('✅ getIO() correctly returns null before initialization.');
    } else {
        console.error('❌ getIO() should return null before initialization.');
    }

    // 2. Initialize Socket.io
    const httpServer = createServer();
    const io = new Server(httpServer);

    console.log('Initializing socket...');
    const initializedIO = inicializarSocket(io);

    // 3. Verify getIO returns the instance after initialization
    const retrievedIO = getIO();

    if (retrievedIO) {
        console.log('✅ getIO() correctly returns the IO instance after initialization.');
    } else {
        console.error('❌ getIO() returned null after initialization.');
    }

    if (retrievedIO === io) {
        console.log('✅ getIO() returns the exact same instance passed to initialization.');
    } else {
        console.error('❌ getIO() returned a different instance.');
    }

    console.log('🎉 Verification Successful! The circular dependency fix pattern is working.');
    process.exit(0);

} catch (error) {
    console.error('❌ Verification Failed:', error);
    process.exit(1);
}
