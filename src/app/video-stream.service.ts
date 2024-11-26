// video-stream.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import * as globals from '../app/global'
import { NgxSpinnerService } from 'ngx-spinner';

@Injectable({
  providedIn: 'root'
})
export class VideoStreamService {

  // private streamUrl = 'http://localhost:1111/video';  // Adjust this to your server's URL

  constructor(private http: HttpClient,
    private spinner: NgxSpinnerService,
  ) { }

  getVideoStream(videoPath: string): Observable<Blob> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    const body = JSON.stringify({ videoPathStream: videoPath });

    return this.http.post(globals.SyllabusMaster.getVideo, body, { headers, responseType: 'blob' });
  }
}
