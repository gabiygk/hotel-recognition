const rooms = [];

function saveRoom(room) {
  rooms.push(room);
}

function getRooms() {
  return rooms;
}

module.exports = { saveRoom, getRooms }; 