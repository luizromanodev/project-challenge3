class hero {
  constructor(name, age, type) {
    this.name = name;
    this.age = age;
    this.type = type;
  }

  attack() {
    if (this.type === "guerreiro") {
      return `espada!`;
    } else if (this.type === "mago") {
      return `magia!`;
    } else if (this.type === "monge") {
      return `artes marciais!`;
    } else if (this.type === "ninja") {
      return `shuriken!`;
    } else {
      return `${this.type} nao é um tipo de herói válido!`;
    }
  }

  toWrite() {
    console.log(`o ${this.type} ${this.name} atacou usando ${this.attack()}`);
  }
}

let warrior = new hero("Aragorn", 87, "guerreiro");
let mage = new hero("Gandalf", 2019, "mago");
let monk = new hero("Aang", 112, "monge");
let ninja = new hero("Naruto", 17, "ninja");

warrior.toWrite();
mage.toWrite();
monk.toWrite();
ninja.toWrite();