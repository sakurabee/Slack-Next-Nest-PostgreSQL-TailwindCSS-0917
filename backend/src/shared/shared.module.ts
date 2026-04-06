import { Global, Module } from '@nestjs/common';
import { SocketStateService } from './socket-state.service';

/**
 * Global module — SocketStateService is available everywhere
 * without needing to import SharedModule explicitly.
 */
@Global()
@Module({
    providers: [SocketStateService],
    exports: [SocketStateService],
})
export class SharedModule { }
