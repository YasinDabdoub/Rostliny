import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Plant {
  id: number;
  jmeno: string;
  barva: string;
  lokace: string;
  frekvenceZalevani: number;
  naposledyZalevano: string | null;
}

@Injectable({
  providedIn: 'root',
})
export class PlantService {
  private apiUrl = 'http://localhost:8080/rostliny';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Plant[]> {
    return this.http.get<Plant[]>(`${this.apiUrl}/index`);
  }

  create(plant: Omit<Plant, 'id' | 'naposledyZalevano'>): Observable<Plant> {
    return this.http.post<Plant>(`${this.apiUrl}/save`, plant);
  }

  update(plant: Plant): Observable<Plant> {
    return this.http.post<Plant>(`${this.apiUrl}/update?id=${plant.id}`, plant);
  }

  water(id: number): Observable<Plant> {
    return this.http.get<Plant>(`${this.apiUrl}/zalit?id=${id}`);
  }

  delete(id: number): Observable<void> {
    return this.http.get<void>(`${this.apiUrl}/upalit?id=${id}`);
  }
}
