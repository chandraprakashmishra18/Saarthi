import {EventEmitter} from 'node:events';
/** In-process domain event bus for decoupled backend modules. */
export const eventBus=new EventEmitter();
eventBus.setMaxListeners(50);
