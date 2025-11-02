export async function exportCanvasToMp4(canvas: HTMLCanvasElement, seconds = 3, fps = 30, onProgress?: (p: number) => void): Promise<Blob> {
  const mod: any = await import('@ffmpeg/ffmpeg');
  const createFFmpeg = mod.createFFmpeg as (opts?: any) => any;
  const ffmpeg = createFFmpeg({ log: false });
  if (!ffmpeg.isLoaded()) {
    await ffmpeg.load();
  }
  const totalFrames = seconds * fps;

  for (let i = 0; i < totalFrames; i++) {
    const dataUrl = canvas.toDataURL('image/png');
    const binary = atob(dataUrl.split(',')[1]);
    const array = new Uint8Array(binary.length);
    for (let j = 0; j < binary.length; j++) array[j] = binary.charCodeAt(j);
    const fileName = `frame_${String(i).padStart(5, '0')}.png`;
    ffmpeg.FS('writeFile', fileName, array);
    onProgress?.(i / totalFrames);
  }

  await ffmpeg.run(
    '-framerate', String(fps),
    '-i', 'frame_%05d.png',
    '-c:v', 'libx264',
    '-pix_fmt', 'yuv420p',
    '-movflags', '+faststart',
    'out.mp4'
  );

  const data = ffmpeg.FS('readFile', 'out.mp4');
  const blob = new Blob([data.buffer], { type: 'video/mp4' });

  try {
    for (let i = 0; i < totalFrames; i++) ffmpeg.FS('unlink', `frame_${String(i).padStart(5, '0')}.png`);
    ffmpeg.FS('unlink', 'out.mp4');
  } catch {}

  return blob;
}
