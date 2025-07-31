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
    console.log("VideoStreamService videoPath " + videoPath)
    //return this.http.post(globals.SyllabusMaster.getVideo, body, { headers, responseType: 'blob' });
    return this.http.get(`${globals.SyllabusMaster.getVideo}?path=${encodeURIComponent(videoPath)}`, {
      headers,
      responseType: 'blob',
    });

  }

  getVideoStreamUrl(videoPath: string ,folderName : string ,filePath: string): string {
    console.log("VideoStreamService videoPath " + videoPath +folderName  + filePath )
    //return `${globals.SyllabusMaster.getVideo}?path=${encodeURIComponent(videoPath)}`;
    return `${globals.SyllabusMaster.getVideo}?path=${encodeURIComponent(videoPath)}&folderName=${folderName}&filePath=${filePath}`;
  }
}
