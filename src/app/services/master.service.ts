import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {ResponseModel} from '../models/ResponseModel';
import {CarResponse} from '../models/responses/CarResponse';

@Injectable({
  providedIn: 'root'
})
export class MasterService {
  apiUrl: string = "http://localhost:8080/api/v1/";
  constructor(private http: HttpClient) { }

  getAllCars(): Observable<ResponseModel<CarResponse>> {
    return this.http.get<ResponseModel<CarResponse>>(this.apiUrl + "car/");
  }

  getCarById(carId: number): Observable<ResponseModel<CarResponse>> {
    return this.http.get<ResponseModel<CarResponse>>(this.apiUrl + "car/" + carId + "/");
  }
}
