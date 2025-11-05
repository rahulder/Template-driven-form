import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LoginService {

  constructor(private http: HttpClient) { }

  createMethod(data: any) {
    this.http.post('https://http--client-default-rtdb.firebaseio.com/login.json', data).subscribe((res) => {
      console.log(res);
    })
  }
}
