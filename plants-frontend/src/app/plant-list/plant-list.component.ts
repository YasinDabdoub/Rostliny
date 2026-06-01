import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PlantService, Plant } from '../plant.service';

@Component({
  selector: 'app-plant-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './plant-list.component.html',
  styleUrl: './plant-list.component.css',
})
export class PlantListComponent implements OnInit {
  plants: Plant[] = [];
  editingPlant: Plant | null = null;

  newPlant = {
    jmeno: '',
    barva: '',
    lokace: '',
    frekvenceZalevani: 0,
  };

  constructor(
    private plantService: PlantService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.loadPlants();
  }

  loadPlants(): void {
    this.plantService.getAll().subscribe((data) => {
      this.plants = data;
      this.cdr.detectChanges();
    });
  }

  addPlant(): void {
    this.plantService.create(this.newPlant).subscribe(() => {
      this.loadPlants();
      this.newPlant = { jmeno: '', barva: '', lokace: '', frekvenceZalevani: 0 };
    });
  }

  startEdit(plant: Plant): void {
    this.editingPlant = { ...plant };
  }

  saveEdit(): void {
    if (!this.editingPlant) return;
    this.plantService.update(this.editingPlant).subscribe(() => {
      this.editingPlant = null;
      this.loadPlants();
    });
  }

  cancelEdit(): void {
    this.editingPlant = null;
  }

  waterPlant(id: number): void {
    this.plantService.water(id).subscribe(() => {
      this.loadPlants();
    });
  }

  deletePlant(id: number): void {
    this.plantService.delete(id).subscribe(() => {
      this.loadPlants();
    });
  }

  formatDate(dateStr: string | null): string {
    if (!dateStr) return 'Nikdy';
    const date = new Date(dateStr);
    const days = ['Neděle', 'Pondělí', 'Úterý', 'Středa', 'Čtvrtek', 'Pátek', 'Sobota'];
    const day = days[date.getDay()];
    const d = date.getDate();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const y = date.getFullYear();
    return `${day} ${d}. ${m}. ${y}`;
  }

  nextWatering(plant: Plant): string {
    if (!plant.naposledyZalevano) return 'Zálevat co nejdříve!';
    const last = new Date(plant.naposledyZalevano);
    const next = new Date(last);
    next.setDate(last.getDate() + plant.frekvenceZalevani);
    return this.formatDate(next.toISOString());
  }
}
