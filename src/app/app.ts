import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WeatherService } from './weather.service';
import { ChangeDetectorRef } from '@angular/core';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent implements OnInit {

  temperature?: number;
  windspeed?: number;

  cities = [
  { name: 'Warszawa', lat: 52.23, lon: 21.01 },
  { name: 'Kraków', lat: 50.06, lon: 19.94 },
  { name: 'Gdańsk', lat: 54.35, lon: 18.65 },
  { name: 'Wrocław', lat: 51.11, lon: 17.03 },
  { name: 'Lublin', lat: 51.25, lon: 22.57 }
];

  selectedCity = this.cities[0];

  constructor(
  private weatherService: WeatherService,
  private cdr: ChangeDetectorRef
) {}

  ngOnInit(): void {
    this.loadWeather(this.selectedCity);
  }

  loadWeather(city: { name: string; lat: number; lon: number }): void {
    this.temperature = undefined; // pokazuje "Ładowanie danych..."

    this.weatherService
  .getWeather(city.lat, city.lon)
  .subscribe(data => {
    this.temperature = data.current_weather.temperature;
    this.windspeed = data.current_weather.windspeed;
    this.cdr.detectChanges();
  });
  }
}
