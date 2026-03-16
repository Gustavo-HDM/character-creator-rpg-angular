import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Character, CharacterAttributes, Alignment } from './models/character';
import { CharacterService } from './services/character';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class AppComponent {

  races = ['Humano', 'Elfo', 'Anão', 'Halfling', 'Meio-Elfo', 'Tiefling', 'Draconato', 'Gnomo', 'Orc', 'Goblin'];
  classes = ['Guerreiro', 'Mago', 'Ladino', 'Clérigo', 'Bardo', 'Druida', 'Paladino', 'Ranger', 'Feiticeiro', 'Monge', 'Bruxo', 'Barbaro', 'Artífice'];
  weapons = ['Espada Longa', 'Arco Longo', 'Cajado Arcano', 'Adaga', 'Martelo de Guerra', 'Machado', 'Lança', 'Bestas', 'Florete', 'Clava', 'Tridente', 'Foice'];
  armors = ['Couro', 'Cota de Malha', 'Armadura de Placas', 'Manto Arcano', 'Sem Armadura', 'Armadura de Couro Batido', 'Armadura de Escamas', 'Armadura de Anéis', 'Armadura de Gelo', 'Armadura de Fogo', 'Armadura de Sombra', 'Armadura de Luz'];
  alignments: Alignment[] = [
    'Leal-Bom', 'Neutro-Bom', 'Caótico-Bom',
    'Leal-Neutro', 'Neutro-Neutro', 'Caótico-Neutro',
    'Leal-Mau', 'Neutro-Mau', 'Caótico-Mau'
  ];

  editingId: string | null = null;
  showDeleteConfirm: string | null = null;

  readonly TOTAL_POINTS = 27;
  get usedPoints(): number {
    return Object.values(this.form.attributes).reduce((sum, val) => sum + (val - 8), 0);
  }
  get remainingPoints(): number {
    return this.TOTAL_POINTS - this.usedPoints;
  }

  form = this.emptyForm();

  constructor(private characterService: CharacterService) { }

  get characters(): Character[] {
    return this.characterService.getAll();
  }

  onSubmit(): void {
    if (this.editingId) {
      this.characterService.update(this.editingId, this.form);
    } else {
      this.characterService.create(this.form);
    }
    this.resetForm();
  }

  onEdit(character: Character): void {
    this.editingId = character.id;
    this.form = {
      name: character.name,
      race: character.race,
      level: character.level,
      class: character.class,
      weapon: character.weapon,
      armor: character.armor,
      alignment: character.alignment,
      attributes: { ...character.attributes }
    };
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  onDelete(id: string): void {
    this.characterService.delete(id);
    this.showDeleteConfirm = null;
  }

  incrementAttr(attr: keyof CharacterAttributes): void {
    if (this.form.attributes[attr] < 15 && this.remainingPoints > 0) {
      this.form.attributes[attr]++;
    }
  }

  decrementAttr(attr: keyof CharacterAttributes): void {
    if (this.form.attributes[attr] > 8) {
      this.form.attributes[attr]--;
    }
  }

  resetForm(): void {
    this.editingId = null;
    this.form = this.emptyForm();
  }

  isFormValid(): boolean {
    return !!(this.form.name && this.form.race &&
      this.form.class && this.form.weapon &&
      this.form.armor && this.form.alignment);
  }

  getAlignmentBadgeClass(alignment: string): string {
    if (alignment.includes('Bom')) return 'bg-primary';
    if (alignment.includes('Mau')) return 'bg-danger';
    return 'bg-secondary';
  }

  private emptyForm(): Omit<Character, 'id'> {
    return {
      name: '',
      race: '',
      level: 1,
      class: '',
      weapon: '',
      armor: '',
      alignment: 'Neutro-Neutro',
      attributes: {
        strength: 8, dexterity: 8, constitution: 8,
        intelligence: 8, wisdom: 8, charisma: 8
      }
    };
  }

  attrLabels: Record<keyof CharacterAttributes, string> = {
    strength: 'Força', dexterity: 'Destreza', constitution: 'Constituição',
    intelligence: 'Inteligência', wisdom: 'Sabedoria', charisma: 'Carisma'
  };

  attrKeys = Object.keys(this.attrLabels) as (keyof CharacterAttributes)[];

  getModifier(value: number): string {
    const mod = Math.floor((value - 10) / 2);
    return mod >= 0 ? `+${mod}` : `${mod}`;
  }
}
