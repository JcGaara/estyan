import { ElementRef, Injectable } from '@angular/core';
import * as htmlToImage from 'html-to-image';

@Injectable({
  providedIn: 'root',
})
export class HtmlExportService {
  async getJpg(element: ElementRef) {
    const aux = await htmlToImage.toJpeg(element.nativeElement, { quality: 0.95, pixelRatio: 2, backgroundColor: '#fff' });
    return aux;
  }

  async getJpgBlob(element: ElementRef) {
    const aux = await this.getJpg(element);
    const resp = await fetch(aux);
    const blob = await resp.blob();
    return blob;
  }

  async getJpgAndExport(element: ElementRef, nameFile: string) {
    try {
      const aux = await this.getJpg(element);
      await this.donwloadHtmlImg(aux, nameFile);
    } finally { }
  }

  async getJpgAndShared(element: ElementRef, nameFile: string) {
    const aux = await this.getJpg(element);
    await this.shareHtmlImg(aux, nameFile);
  }

  private async donwloadHtmlImg(dataUrl: string, nameFile: string) {
    try {
      const resp = await fetch(dataUrl);
      const blob = await resp.blob();
      this.donwloadFile(blob, nameFile);
    } finally { }
  }

  private async shareHtmlImg(dataUrl: string, nameFile: string) {
    try {
      const blob = await (await fetch(dataUrl)).blob();

      if (navigator.canShare?.({ files: [new File([blob], `${nameFile}`, { type: blob.type })] })) {
        await navigator.share({
          files: [new File([blob], `${nameFile}`, { type: blob.type })],
          title: 'Imagen',
        });
      }
    } finally { }
  }

  async donwloadFile(blob: Blob, nameFile: string) {
    try {
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${nameFile}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } finally { }
  }
}
