import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ImageService {
  private apiUrl = 'http://localhost:1111/image';

  constructor(private http: HttpClient) { }

  getImage(filename: string[],imagesDir:string): Observable<Blob> {
    return this.http.post(this.apiUrl, { filename,imagesDir }, { responseType: 'blob' });
  }
}
