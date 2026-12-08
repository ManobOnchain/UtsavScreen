import {toJpeg, toPng} from 'html-to-image';

export async function exportElementAsImage(
  node: HTMLElement,
  format: 'png' | 'jpg',
  fileBaseName: string,
): Promise<void> {
  const safeBase =
    fileBaseName
      .toLowerCase()
      .replace(/[^a-z0-9\u0980-\u09ff_-]+/gi, '-')
      .replace(/^-+|-+$/g, '') || 'utsavscreen-poster';

  const options = {
    pixelRatio: 3,
    cacheBust: true,
    quality: 0.95,
    skipFonts: false,
  };

  const dataUrl =
    format === 'png'
      ? await toPng(node, options)
      : await toJpeg(node, {...options, backgroundColor: '#0C111D'});

  const link = document.createElement('a');
  link.download = `${safeBase}.${format}`;
  link.href = dataUrl;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
