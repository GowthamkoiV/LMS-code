import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import * as globals from '../app/global'
@Injectable({
  providedIn: 'root'
})
export class PdfService {
  // private apiUrl = 'http://localhost:1111/get-pdf';
  constructor(private http: HttpClient) { }
  getPdf(filename: string,PdfDir:string): Observable<Blob> {
    return this.http.post(globals.SyllabusMaster.getPdf, { filename ,PdfDir}, { responseType: 'blob' });
  }
}