class Transformer {
    #power;

    constructor(name, faction, form, weapon, power, color, phrase) {
        this.name = name;
        this.faction = faction;
        this.form = form;
        this.weapon = weapon;
        this.#power = power;
        this.color = color;
        this.phraseString = phrase;
    }

    phrase() {
        console.log(`${this.name} говорит: "${this.phraseString}"`);
    }

    transform() {
        console.log(`${this.name} трансформируется в ${this.form}!`);
    }

    attack() {
        console.log(`${this.name} атакует с помощью ${this.weapon}!`);
    }

    charge() {
        this.#power++;
        console.log(`Вы усилили ${this.name}. Его сила теперь: ${this.#power}`);
    }
}


class Autobot extends Transformer {
    constructor(name, faction, form, weapon, power, color, phrase) {
        super(name, faction, form, weapon, power, color, phrase);
    }

    attack() {
        console.log(`${this.name} атакует во имя добра! Оружие: ${this.weapon}`);
    }
}

class Decepticon extends Transformer {
    attack() {
        console.log(`${this.name} наносит разрушительный удар! Оружие: ${this.weapon}`);
    }
}

const optimus = new Autobot(
    "Optimus Prime",
    "Autobot",
    "грузовик",
    "энергонный меч",
    900,
    "красно-синий",
    "Autobots, One shall stand!"
);

const bumblebee = new Autobot(
    "Bumblebee",
    "Autobot",
    "спорткар",
    "плазменная пушка",
    700,
    "желтый",
);

const megatron = new Decepticon(
    "Megatron",
    "Decepticon",
    "космический корабль",
    "фьюжн-канон",
    1000,
    "серебристый",
    "And one shall fall"
);

console.log(optimus);
console.log(bumblebee);
console.log(megatron);

optimus.transform();
optimus.attack();
optimus.phrase();
optimus.charge();

console.log();

megatron.transform();
megatron.attack();
megatron.phrase();
megatron.charge();
