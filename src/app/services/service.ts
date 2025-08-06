import { Injectable } from '@angular/core';

export interface ServiceInterface {
  id: number;
  name: string;
}

@Injectable({
  providedIn: 'root'
})
export class Service {
  
}
