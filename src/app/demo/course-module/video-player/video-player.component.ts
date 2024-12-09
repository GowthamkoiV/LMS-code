import { DOCUMENT } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  Inject,
  VERSION,
  ViewChild,
  Input,
  ChangeDetectorRef
} from '@angular/core';
import { ScreenshotService } from '../../../screenshot.service';
import * as markerjs2 from 'markerjs2';


import { DomSanitizer, SafeUrl } from '@angular/platform-browser';

interface Document extends HTMLDocument {
  mozCancelFullScreen: () => void;
  webkitExitFullscreen: () => void;
  mozFullScreenElement: () => void;
  webkitFullscreenElement: () => void;
}

@Component({
  selector: 'app-video-player',
  templateUrl: './video-player.component.html',
  styleUrls: ['./video-player.component.scss']
})
export class VideoPlayerComponent implements AfterViewInit {
  @Input() videoUrl;

  public displayControllsOpacity = 0;
  public isPlaying = false;
  public isFullVolume = true;
  public isFullScreen = false;
  public watchedProgress = 0;
  public loadPercentage = 0;
  public isLoadingContent = false;
  public durationRemaining = '00:00';
  public controlsTimeout: any;

  @ViewChild('video', { static: false }) video!: ElementRef;
  @ViewChild('videoContainer', { static: false }) videoContainer!: ElementRef;
  @ViewChild('progressBar', { static: false }) progressBar!: ElementRef;
  @ViewChild('canvas', { static: false }) canvas!: ElementRef;

  // @ViewChild('videoContainer') videoContainer: ElementRef;
  // @ViewChild('progressBar') progressBar: ElementRef;
  public videoElement!: HTMLVideoElement;
  videoUrlNew: SafeUrl;

  constructor(@Inject(DOCUMENT) private document: Document, private sanitizer: DomSanitizer, private cdr: ChangeDetectorRef, private screenshotService: ScreenshotService) { }
  ngAfterViewInit(): void {
    this.videoUrlNew = this.sanitizer.bypassSecurityTrustUrl(this.videoUrl);
    this.videoElement = this.video.nativeElement;
    this.cdr.detectChanges(); // Explicitly trigger change detection

    this.videoElement.addEventListener('loadedmetadata', () => {
      this.generateThumbnails();
    });

    this.videoContainer.nativeElement.addEventListener('mousemove', () => {
      this.displayControls();
    });
    this.document.addEventListener('fullscreenchange', () => {
      if (!document.fullscreenElement) {
        this.isFullScreen = false;
      } else {
        this.isFullScreen = true;
      }
    });

    this.document.addEventListener('keyup', (event) => {
      if (event.code === 'Space') {
        this.playPause();
      }
      if (event.code === 'KeyM') {
        this.toggleMute();
      }
      if (event.code === 'KeyF') {
        this.toggleFullScreen();
      }
      this.displayControls();
    });

    this.videoElement.addEventListener('timeupdate', () => {
      this.watchedProgress =
        (this.videoElement.currentTime / this.videoElement.duration) * 100;

      const totalSecondsRemaining =
        this.videoElement.duration - this.videoElement.currentTime;
      // const time = new Date(Date());
      // time.setSeconds(totalSecondsRemaining);
      // let hours = null;

      // if (totalSecondsRemaining >= 3600) {
      //   hours = time.getHours().toString().padStart(2, '0');
      // }

      // Calculate hours, minutes, and seconds
      const hours = Math.floor(totalSecondsRemaining / 3600);
      const minutes = Math.floor((totalSecondsRemaining % 3600) / 60);
      const seconds = Math.floor(totalSecondsRemaining % 60);

      this.durationRemaining = `${hours > 0 ? hours.toString().padStart(2, '0') + ':' : ''}${minutes
        .toString()
        .padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    });

    this.progressBar.nativeElement.addEventListener('click', (event: { pageX: number; }) => {
      const progressBarEle = this.progressBar.nativeElement as HTMLElement;
      const pos =
        (event.pageX -
          (progressBarEle.offsetLeft + progressBarEle.offsetLeft)) /
        progressBarEle.offsetWidth;
      this.videoElement.currentTime = pos * this.videoElement.duration;
    });

    this.videoElement.addEventListener('progress', () => {
      var range = 0;
      var bf = this.videoElement.buffered;
      var time = this.videoElement.currentTime;
      while (!(bf.start(range) <= time && time <= bf.end(range))) {
        range += 1;
      }
      var loadStartPercentage = bf.start(range) / this.videoElement.duration;
      var loadEndPercentage = bf.end(range) / this.videoElement.duration;
      this.loadPercentage = loadEndPercentage * 100;
    });

    this.videoElement.addEventListener('waiting', (data) => {
      this.isLoadingContent = true;
      this.isPlaying = false;
    });
    this.videoElement.addEventListener('playing', (data) => {
      this.isLoadingContent = false;
      this.isPlaying = true;
    });

    this.videoElement.addEventListener('ended', (data) => {
      this.isPlaying = false;
    });

    const progressBar = this.progressBar.nativeElement;
    // Show thumbnail on hover
    progressBar.addEventListener('mousemove', (event: MouseEvent) => {
      this.showThumbnail(event);
    });

    // Hide thumbnail when mouse leaves
    progressBar.addEventListener('mouseleave', () => {
      this.hideThumbnail();
    });
    progressBar.addEventListener('mouseleave', () => this.hideThumbnail());
    this.videoElement.addEventListener('play', () => console.log('Video started playing.'));
    this.videoElement.addEventListener('pause', () => console.log('Video paused.'));
    this.videoElement.addEventListener('ratechange', () => console.log('Playback rate:', this.videoElement.playbackRate));
    this.videoElement.addEventListener('timeupdate', () => console.log('Current time:', this.videoElement.currentTime));
    this.videoElement.addEventListener('ended', () => console.log('Video ended.'));


  }

  public showingThumbnail = false;
  public thumbnailPosition = 0;
  public currentThumbnail: string | null = null;

  // Array to store pre-generated thumbnails
  public thumbnails: { time: number; url: string }[] = [];

  // Generate thumbnails at specific intervals
  async generateThumbnails() {
    const interval = 10; // Interval in seconds
    const canvas = this.canvas.nativeElement;
    const context = canvas.getContext('2d');

    for (let time = 0; time < this.videoElement.duration; time += interval) {
      this.videoElement.currentTime = time;

      await new Promise((resolve) => {
        this.videoElement.addEventListener(
          'seeked',
          () => {
            if (context) {
              canvas.width = this.videoElement.videoWidth;
              canvas.height = this.videoElement.videoHeight;
              context.drawImage(
                this.videoElement,
                0,
                0,
                canvas.width,
                canvas.height
              );
              const thumbnailUrl = canvas.toDataURL('image/png');
              this.thumbnails.push({ time, url: thumbnailUrl });
            }
            resolve(true);
          },
          { once: true }
        );
      });
    }
  }


  // Show thumbnail on hover
  showThumbnail(event: MouseEvent) {
    const progressBar = this.progressBar.nativeElement as HTMLElement;
    const rect = progressBar.getBoundingClientRect();
    const hoverX = event.clientX - rect.left;
    const progressBarWidth = rect.width;

    // Calculate hovered time
    const hoverTime = (hoverX / progressBarWidth) * this.videoElement.duration;

    // Find the closest thumbnail
    const closestThumbnail = this.thumbnails.reduce((prev, curr) =>
      Math.abs(curr.time - hoverTime) < Math.abs(prev.time - hoverTime) ? curr : prev
    );


    if (closestThumbnail) {
      this.currentThumbnail = closestThumbnail.url;
      this.showingThumbnail = true;
      this.thumbnailPosition = Math.max(0, Math.min(hoverX - 60, progressBarWidth - 120));
      this.cdr.detectChanges(); // Ensure view updates
    }
  }

  // Hide thumbnail on mouse leave
  hideThumbnail() {
    this.showingThumbnail = false;
  }
  seekToTime(timeInSeconds: number) {
    if (this.videoElement) {
      this.videoElement.currentTime = timeInSeconds;
    }
  }

  displayControls() {
    this.displayControllsOpacity = 1;
    document.body.style.cursor = 'initial';
    if (this.controlsTimeout) {
      clearTimeout(this.controlsTimeout);
    }
    this.controlsTimeout = setTimeout(() => {
      if (this.isPlaying) {
        this.displayControllsOpacity = 0;
      } else {
        this.displayControllsOpacity = 1;
      }
      document.body.style.cursor = 'none';
    }, 5000);
  }

  playPause() {
    if (this.videoElement.paused) {
      this.videoElement.play();
      this.isPlaying = true;
    } else {
      this.videoElement.pause();
      this.isPlaying = false;
    }
  }

  toggleMute() {
    this.videoElement.muted = !this.videoElement.muted;
    if (this.videoElement.muted) {
      this.isFullVolume = false;
    } else {
      this.isFullVolume = true;
    }
  }

  toggleFullScreen() {
    if (
      !document.fullscreenElement &&
      !(document as Document).webkitFullscreenElement
    ) {
      this.openFullscreen();
    } else {
      this.closeFullscreen();
    }
  }

  openFullscreen() {
    if (this.videoContainer.nativeElement.requestFullscreen) {
      this.videoContainer.nativeElement.requestFullscreen();
    } else if (this.videoContainer.nativeElement.webkitRequestFullscreen) {
      /* Safari */
      this.videoContainer.nativeElement.webkitRequestFullscreen();
    }
  }

  /* Close fullscreen */
  closeFullscreen() {
    if ((document as Document).exitFullscreen) {
      (document as Document).exitFullscreen();
    } else if ((document as Document).webkitExitFullscreen) {
      /* Safari */
      (document as Document).webkitExitFullscreen();
    }
  }

  screenshotUrl: any;

  addTime(seconds: number = 10) {
    this.videoElement.currentTime += seconds;
  }

  screenshotArray: any = [];
  captureScreenshot() {
    const video = this.video.nativeElement;
    const canvas = this.canvas.nativeElement;
    const context = canvas.getContext('2d');

    if (context) {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      context.drawImage(video, 0, 0, canvas.width, canvas.height);

      this.screenshotUrl = canvas.toDataURL('image/png');
      
      // this.screenshotService.addScreenshot(this.screenshotUrl);
      if (this.screenshotUrl) {
        const imageInput = document.getElementById('myImageElementId');
        // Trigger click event on the file input
        imageInput.click();
      }
      this.closeFullscreen()
      // this.downloadImage(this.screenshotUrl, 'screenshot.png');
    }
  }

  onClickImage(target) {
    // this.spinner.show()
    if (target) {
      const markerArea = new markerjs2.MarkerArea(target);
      // add all marker types
      markerArea.availableMarkerTypes = markerArea.ALL_MARKER_TYPES;

      // enable redo, notes, zoom, and clear buttons (hidden by default)
      markerArea.uiStyleSettings.redoButtonVisible = true;
      markerArea.uiStyleSettings.notesButtonVisible = true;
      markerArea.uiStyleSettings.zoomButtonVisible = true;
      markerArea.uiStyleSettings.zoomOutButtonVisible = true;
      markerArea.uiStyleSettings.clearButtonVisible = true;
      markerArea.settings.displayMode = 'popup';
      markerArea.settings.popupMargin = 75
      markerArea.addEventListener("beforeclose", (event) => {
        this.screenshotUrl = ''
        // if (!confirm("Do you want to discard changes?")) {
        //   event.preventDefault();
        // }
      });
      markerArea.show();
      markerArea.addEventListener("render", (event) => {
        target.src = event.dataUrl;
        let temp = {
          image: event.dataUrl
        }
        this.screenshotService.addScreenshot(temp);

        this.screenshotUrl='';
      });
      
    } else {
      console.error("Target element is undefined.");
    }
    // this.spinner.hide()
    // const target = this.el.nativeElement.querySelector('#myImageElementId');
    // this.markerService.showMarkerArea(target);
  }
}
