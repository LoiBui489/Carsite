import {Component, inject, OnInit, signal} from '@angular/core';
import {MasterService} from '../../services/master.service';
import {CarResponse} from '../../models/responses/CarResponse';
import {NgOptimizedImage} from '@angular/common';
import {ActivatedRoute, RouterLink} from '@angular/router';
import {combineLatest} from 'rxjs';

@Component({
  selector: 'app-products',
  imports: [
    NgOptimizedImage,
    RouterLink
  ],
  templateUrl: './products.component.html',
  standalone: true,
  styleUrl: './products.component.css'
})
export class ProductsComponent implements OnInit{
  private route = inject(ActivatedRoute);
  masterService = inject(MasterService);
  carsList = signal<CarResponse[]>([]);
  carData = signal<CarResponse | null>(null);
  carId: string | null = null;
  carName: string | null = null;

  ngOnInit() {
    combineLatest([
      this.route.paramMap,
      this.route.queryParamMap
    ]).subscribe(([params, query]) => {
      this.carId = params.get('id');
      this.carName = query.get('name');

      if (this.carId) {
        this.loadById(Number(this.carId));
      } else {
        this.loadAllCars();
      }
    });
  }

  loadAllCars(){
    this.masterService.getAllCars().subscribe(response => {
      let cars = response.data as CarResponse[];
      if (this.carName) {
        cars = cars.filter(car => car.name.toLowerCase().includes(this.carName!.toLowerCase()));
      }
      this.carsList.set(cars);
      this.carData.set(null);
    });
  }

  loadById(carId: number){
    this.masterService.getCarById(carId).subscribe(response => {
      this.carData.set(response.data as CarResponse);
      this.carsList.set([]);
    });
  }
}
