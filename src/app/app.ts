import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  pokemonName = '';
  pokemon: any = null;

  constructor(private http: HttpClient) {}

  buscarPokemon() {
    if (!this.pokemonName.trim()) return;

    this.http.get(
      `https://pokeapi.co/api/v2/pokemon/${this.pokemonName.toLowerCase()}`
    ).subscribe({
      next: (data) => {
        this.pokemon = data;
      },
      error: () => {
        alert('Pokémon no encontrado');
        this.pokemon = null;
      }
    });
  }
}