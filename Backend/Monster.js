export class Monster {
  constructor(name, classification, elements, dangerLevel, imageUrl) {
    this.name = name;
    this.classification = classification;
    this.elements = elements;
    this.dangerLevel = dangerLevel;
     this.imageUrl = imageUrl;
  }
}


export class FlyingWyvern extends Monster{
  constructor(name, elements, dangerLevel, imageUrl) {
    super(name, "Flying Wyvern", elements, dangerLevel, imageUrl)
  }
}

export class PiscineWyvern extends Monster {
  constructor(name, elements, dangerLevel, imageUrl) {
    super(name, "Piscine Wyvern", elements, dangerLevel, imageUrl);
  }
}

export class BirdWyvern extends Monster {
  constructor(name, elements, dangerLevel, imageUrl) {
    super(name, "Bird Wyvern", elements, dangerLevel, imageUrl);
  }
}

export class FangedWyvern extends Monster {
  constructor(name, elements, dangerLevel, imageUrl) {
    super(name, "Fanged Wyvern", elements, dangerLevel, imageUrl);
  }
}

export class BruteWyvern extends Monster {
  constructor(name, elements, dangerLevel, imageUrl) {
    super(name, "Brute Wyvern", elements, dangerLevel, imageUrl);
  }
}

export class FangedBeast extends Monster {
  constructor(name, elements, dangerLevel, imageUrl) {
    super(name, "Fanged Beast", elements, dangerLevel, imageUrl);
  }
}

export class Temnoceran extends Monster {
  constructor(name, elements, dangerLevel, imageUrl) {
    super(name, "Temnoceran", elements, dangerLevel, imageUrl);
  }
}

export class Amphibian extends Monster {
  constructor(name, elements, dangerLevel, imageUrl) {
    super(name, "Amphibian", elements, dangerLevel, imageUrl);
  }
}

export class Leviathan extends Monster {
  constructor(name, elements, dangerLevel, imageUrl) {
    super(name, "Leviathan", elements, dangerLevel, imageUrl);
  }
}

export class Neopteron extends Monster {
  constructor(name, elements, dangerLevel, imageUrl) {
    super(name, "Neopteron", elements, dangerLevel, imageUrl);
  }
}

export class ElderDragon extends Monster {
  constructor(name, elements, dangerLevel, imageUrl) {
    super(name, "Elder Dragon", elements, dangerLevel, imageUrl);
  }
}
