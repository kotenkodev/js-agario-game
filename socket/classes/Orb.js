class Orb {
  constructor(settings) {
    this.color = this.getRandomColor();
    this.locX = Math.floor(settings.worldWidth * Math.random());
    this.locY = Math.floor(settings.worldHeight * Math.random());
    this.radius = settings.defaultGenericOrbSize;
  }

  getRandomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
  }
}

module.exports = Orb;
