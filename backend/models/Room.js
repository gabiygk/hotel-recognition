class Room {
  constructor({ hotelChain, address, city, roomNumber, images, hashes }) {
    this.hotelChain = hotelChain;
    this.address = address;
    this.city = city;
    this.roomNumber = roomNumber;
    this.images = images;
    this.hashes = hashes;
  }
}

module.exports = Room; 