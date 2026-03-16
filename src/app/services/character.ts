import { Injectable } from '@angular/core';
import { Character } from '../models/character';

@Injectable({
  providedIn: 'root'
})
export class CharacterService {

  private readonly STORAGE_KEY = 'rpg_characters';

  getAll(): Character[] {
    const data = localStorage.getItem(this.STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }

  create(character: Omit<Character, 'id'>): Character {
    const all = this.getAll();
    const newCharacter: Character = {
      ...character,
      id: crypto.randomUUID(),
    };
    all.push(newCharacter);
    this.saveToStorage(all);
    return newCharacter;
  }

  update(id: string, updated: Omit<Character, 'id'>): void {
    const all = this.getAll().map(c =>
      c.id === id ? { ...c, ...updated } : c
    );
    this.saveToStorage(all);
  }

  delete(id: string): void {
    const filtered = this.getAll().filter(c => c.id !== id);
    this.saveToStorage(filtered);
  }

  getById(id: string): Character | undefined {
    return this.getAll().find(c => c.id === id);
  }

  private saveToStorage(characters: Character[]): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(characters));
  }
}