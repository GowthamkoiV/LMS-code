import { Injectable } from '@angular/core';
import * as markerjs2 from 'markerjs2';


@Injectable({
  providedIn: 'root',
})
export class MarkerService {
  showMarkerArea(target): void {
    const markerArea = new markerjs2.MarkerArea(target);

    // add all marker types
    markerArea.availableMarkerTypes = markerArea.ALL_MARKER_TYPES;

    // enable redo, notes, zoom, and clear buttons (hidden by default)
    markerArea.uiStyleSettings.redoButtonVisible = true;
    markerArea.uiStyleSettings.notesButtonVisible = true;
    markerArea.uiStyleSettings.zoomButtonVisible = true;
    markerArea.uiStyleSettings.zoomOutButtonVisible = true;
    markerArea.uiStyleSettings.clearButtonVisible = true;

    markerArea.addEventListener('render', (event) => (target.src = event.dataUrl));
    markerArea.show();
  }
}