import type { ImageType } from 'react-images-uploading';

// Поворачивает картинку на 90° по часовой стрелке.
// Возвращает новый File (его отправим на сервер) и dataURL (его покажем в превью).
export const rotateImage = (file: File): Promise<ImageType> =>
  new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file); // временная ссылка на файл в памяти
    const img = new Image();

    img.onload = () => {
      URL.revokeObjectURL(url); // картинка загружена — ссылка больше не нужна

      // после поворота ширина и высота меняются местами
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalHeight;
      canvas.height = img.naturalWidth;

      const ctx = canvas.getContext('2d');
      if (!ctx) return reject(new Error('Canvas не поддерживается'));

      // переносим начало координат в центр, поворачиваем, рисуем картинку вокруг центра
      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.rotate(Math.PI / 2);
      ctx.drawImage(img, -img.naturalWidth / 2, -img.naturalHeight / 2);

      // сохраняем в том же формате и с тем же именем
      canvas.toBlob(
        (blob) => {
          if (!blob) return reject(new Error('Не удалось сохранить картинку'));
          resolve({
            file: new File([blob], file.name, { type: file.type }),
            dataURL: canvas.toDataURL(file.type),
          });
        },
        file.type,
        0.92, // качество для jpeg/webp
      );
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Не удалось прочитать картинку'));
    };

    img.src = url;
  });