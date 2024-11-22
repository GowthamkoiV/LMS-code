import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ScreenshotService {
  private screenshotArray: string[] = [];

  addScreenshot(screenshot: any) {
    this.screenshotArray.push(screenshot);
  }

  getScreenshots(): string[] {
    return this.screenshotArray;
  }
}
