import { apiFetch } from './http';

const JSON_HEADERS = { 'Content-Type': 'application/json' };

export function createRoom(room) {
  return apiFetch('/api/rooms', {
    method: 'POST',
    headers: JSON_HEADERS,
    body: JSON.stringify(room),
  });
}

export function updateRoom(roomCode, room) {
  return apiFetch(`/api/rooms/${encodeURIComponent(roomCode)}`, {
    method: 'PUT',
    headers: JSON_HEADERS,
    body: JSON.stringify(room),
  });
}

export function getRoom(roomCode) {
  return apiFetch(`/api/rooms/${encodeURIComponent(roomCode)}`);
}

export function deleteRoom(roomCode) {
  return apiFetch(`/api/rooms/${encodeURIComponent(roomCode)}`, {
    method: 'DELETE',
  });
}

export function getAllRooms() {
  return apiFetch('/api/rooms');
}

export function joinRoom(roomCode, name) {
  return apiFetch('/api/rooms/join', {
    method: 'POST',
    headers: JSON_HEADERS,
    body: JSON.stringify({ roomCode, name }),
  });
}