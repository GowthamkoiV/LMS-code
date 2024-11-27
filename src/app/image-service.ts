import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import * as globals from '../app/global'
@Injectable({
  providedIn: 'root'
})
export class ImageService {
  // private apiUrl = 'http://localhost:1111/image';

  constructor(private http: HttpClient) { }

  getImage(filename: string[],imagesDir:string): Observable<Blob> {
    return this.http.post(globals.SyllabusMaster.getImage, { filename,imagesDir }, { responseType: 'blob' });
  }
}
