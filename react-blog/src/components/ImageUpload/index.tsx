import { useState } from 'react';
import ImageUploadingModule, { type ErrorsType, type ImageType } from 'react-images-uploading';
import { Box, Button, FormHelperText, Stack, Typography } from '@mui/material';
import AddPhotoAlternateIcon from '@mui/icons-material/AddPhotoAlternate';
import RotateRightIcon from '@mui/icons-material/RotateRight';
import SwapHorizIcon from '@mui/icons-material/SwapHoriz';
import DeleteIcon from '@mui/icons-material/Delete';
import { rotateImage } from '../../shared/rotateImage';

// Библиотека собрана как CommonJS, и Vite 8 отдаёт в default весь объект exports
// ({ default: Component }), а не сам компонент. Достаём компонент в обоих случаях
const ImageUploading =
  (ImageUploadingModule as unknown as { default?: typeof ImageUploadingModule }).default ?? ImageUploadingModule;

const MB = 1024 * 1024;

interface ImageUploadProps {
  value: File | string | null;              // новый файл или URL уже загруженной картинки — хранит родитель (форма)
  onChange: (file: File | null) => void;    // новый файл или null, если удалили
  error?: string;                           // ошибка снаружи: валидация формы или сервер
  helperText?: string;                      // подсказка, когда ошибки нет
  maxFileSize?: number;                     // в байтах
  acceptType?: string[];                    // расширения без точки
  minWidth?: number;                        // минимальный размер картинки, px
  minHeight?: number;
  disabled?: boolean;
}

export const ImageUpload = ({
  value,
  onChange,
  error,
  helperText,
  maxFileSize = 5 * MB,
  acceptType = ['jpg', 'jpeg', 'png', 'webp'],
  minWidth,
  minHeight,
  disabled,
}: ImageUploadProps) => {
  // файл + его dataURL для превью. dataURL готовит библиотека, нам остаётся сохранить
  const [image, setImage] = useState<ImageType | null>(null);
  const [isRotating, setIsRotating] = useState(false);
  const [rotateError, setRotateError] = useState<string | null>(null);

  // превью показываем, только если это тот же файл, что в форме.
  // Форма сбросила value (resetForm) — превью исчезнет само
  // Строка — это URL картинки с сервера (редактирование поста): показываем её как есть
  const imageList: ImageType[] =
    typeof value === 'string'
      ? value ? [{ dataURL: value }] : []
      : value && image?.file === value ? [image] : [];

  const handleChange = (list: ImageType[]) => {
    const next = list[0] ?? null; // multiple не включаем — картинка одна
    setImage(next);
    setRotateError(null);
    onChange(next?.file ?? null);
  };

  const handleRotate = async () => {
    if (!(value instanceof File)) return; // повернуть можно только локальный файл
    setIsRotating(true);
    try {
      const rotated = await rotateImage(value);
      setImage(rotated);
      onChange(rotated.file ?? null);
    } catch (e) {
      setRotateError(e instanceof Error ? e.message : 'Не удалось повернуть картинку');
    } finally {
      setIsRotating(false);
    }
  };

  // ошибки библиотеки — объект флагов, переводим в текст
  const getUploadError = (errors: ErrorsType) => {
    if (errors?.acceptType) return `Формат не подходит. Можно: ${acceptType.join(', ')}`;
    if (errors?.maxFileSize) return `Файл больше ${maxFileSize / MB} МБ`;
    if (errors?.resolution) return `Картинка меньше ${minWidth}×${minHeight} px`;
    return null;
  };

  return (
    <ImageUploading
      value={imageList}
      onChange={handleChange}
      acceptType={acceptType}
      maxFileSize={maxFileSize}
      // resolution* проверяются, только если заданы оба размера
      resolutionType="more"
      resolutionWidth={minWidth}
      resolutionHeight={minHeight}
    >
      {({ imageList, onImageUpload, onImageUpdate, onImageRemove, isDragging, dragProps, errors }) => {
        const message = getUploadError(errors) ?? rotateError ?? error;
        const preview = imageList[0];

        return (
          <Box sx={{ display: 'grid', gap: 1 }}>
            {preview ? (
              // есть картинка: превью + действия
              <Box sx={{ display: 'grid', gap: 1 }}>
                <Box
                  {...dragProps} // можно перетащить другой файл прямо на превью
                  sx={{
                    border: 1,
                    borderColor: isDragging ? 'primary.main' : 'divider',
                    borderRadius: 1,
                    p: 1,
                    textAlign: 'center',
                  }}
                >
                  <Box
                    component="img"
                    src={preview.dataURL}
                    alt="Превью"
                    sx={{ maxWidth: '100%', maxHeight: 320, objectFit: 'contain', display: 'block', mx: 'auto' }}
                  />
                  {preview.file && (
                    <Typography variant="caption" color="text.secondary">
                      {preview.file.name} · {(preview.file.size / MB).toFixed(2)} МБ
                    </Typography>
                  )}
                </Box>
                <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap' }}>
                  <Button size="small" startIcon={<SwapHorizIcon />} onClick={() => onImageUpdate(0)} disabled={disabled}>
                    Заменить
                  </Button>
                  <Button size="small" startIcon={<RotateRightIcon />} onClick={handleRotate} disabled={disabled || isRotating || !(value instanceof File)}>
                    Повернуть
                  </Button>
                  <Button size="small" color="error" startIcon={<DeleteIcon />} onClick={() => onImageRemove(0)} disabled={disabled}>
                    Удалить
                  </Button>
                </Stack>
              </Box>
            ) : (
              // картинки нет: зона «нажмите или перетащите»
              <Box
                component="button"
                type="button" // иначе клик отправит форму
                onClick={onImageUpload}
                disabled={disabled}
                {...dragProps}
                sx={{
                  display: 'grid',
                  justifyItems: 'center',
                  gap: 1,
                  p: 4,
                  width: '100%',
                  border: 2,
                  borderStyle: 'dashed',
                  borderColor: message ? 'error.main' : isDragging ? 'primary.main' : 'divider',
                  borderRadius: 1,
                  bgcolor: isDragging ? 'action.hover' : 'transparent',
                  color: 'text.secondary',
                  font: 'inherit',
                  cursor: 'pointer',
                }}
              >
                <AddPhotoAlternateIcon fontSize="large" />
                <Typography>{isDragging ? 'Отпустите файл' : 'Нажмите или перетащите картинку'}</Typography>
                <Typography variant="caption">
                  {acceptType.join(', ')} · до {maxFileSize / MB} МБ
                </Typography>
              </Box>
            )}

            <FormHelperText error={Boolean(message)}>{message ?? helperText}</FormHelperText>
          </Box>
        );
      }}
    </ImageUploading>
  );
};