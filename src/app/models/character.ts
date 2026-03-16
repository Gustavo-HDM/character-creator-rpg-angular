export type Alignment =   | 'Leal-Bom' | 'Neutro-Bom' | 'Caótico-Bom'
  | 'Leal-Neutro' | 'Neutro-Neutro' | 'Caótico-Neutro'
  | 'Leal-Mau' | 'Neutro-Mau' | 'Caótico-Mau';

export interface CharacterAttributes {
    strength: number;
    dexterity: number;
    constitution: number;
    intelligence: number;
    wisdom: number;
    charisma: number;
}

export interface Character {
    id: string;
    name: string;
    race: string;
    level: number;
    class: string;    
    weapon: string;
    armor: string;
    attributes: CharacterAttributes;
    alignment: Alignment ;
}