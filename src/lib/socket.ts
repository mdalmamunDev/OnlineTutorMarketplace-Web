import { io, type Socket } from "socket.io-client";
import { publicEnv } from "@/config/env";

let socket: Socket | null = null;

/**
 * Returns a singleton Socket.IO client connected to the backend.
 *
 * The connection is created lazily on first access so it only runs on the
 * client (never during server-side rendering). The root URL comes from
 * `NEXT_PUBLIC_SOCKET_URL` / `VITE_SOCKET_URL` (default `http://localhost:8080`).
 */
export const getSocket = (): Socket => {
  if (socket) return socket;

  socket = io(publicEnv.socketUrl, {
    transports: ["websocket", "polling"],
    autoConnect: true,
  });

  return socket;
};

/** Disconnects the singleton socket (useful on logout / unmount). */
export const disconnectSocket = (): void => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};

export type { Socket };
