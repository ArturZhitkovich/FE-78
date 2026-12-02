import { Box, Button} from '@mui/material';
import type { PostRead } from '../../store/api/blogApi.generated';
import { FormikProvider, useFormik } from 'formik';
import * as Yup from 'yup'
import { FormikTextField } from '../../shared/FormikFields/FormikTextField';
import { ImageUpload } from '../ImageUpload';

// id и author форма не редактирует: их знает страница (из поста или с сервера)
export type PostFormValues = Pick<PostRead, 'title' | 'text' | 'description'> & {
  lesson_num: number | ''; // '' — поле ещё пустое (новый пост)
  image: string | File | null; // string — URL с сервера, File — новый файл, null — удалили
}

const random = () => Math.round(Math.random() * 20)


interface PostForm {
  post?: PostRead; // нет поста — форма создания, поля пустые
  onSubmit: (values: PostFormValues) => void
  disabledSubmit?: boolean
}

const validationSchema = Yup.object({
  title: Yup.string()
    .max(250, 'Заголовок должен быть не длинее 250 символов')
    .required("Обязательное поле"),
  lesson_num: Yup.number()
    .typeError('Должно быть числом')
    .integer('Только целое число')
    .required('Обязательное поле'),
  description: Yup.string()
    .min(50, 'Описание должно быть не короче 50 символов')
    .required('Обязательное поле'),
  text: Yup.string()
    .min(200, 'Текст должен быть не короче 200 символов')
    .required('Обязательное поле'),
  image: Yup.mixed().required('Добавьте обложку'),
})



export const PostForm = ({ post, onSubmit, disabledSubmit = false }: PostForm) => {
  const formik = useFormik<PostFormValues>({
    initialValues: {
      title: post?.title ?? '',
      image: `https://static.photos/640x360/${random()}`,
      text: post?.text ?? '',
      lesson_num: post?.lesson_num ?? '',
      description: post?.description ?? '',
    },
    validationSchema,
    onSubmit: (values) => {
      onSubmit(values)
    },
  });

  // ошибку поля показываем, только когда пользователь его уже трогал
  const errorText = (field: keyof PostFormValues) => {
    const error = formik.errors[field];
    return formik.touched[field] && typeof error === 'string' ? error : undefined;
  };

  return (
    <FormikProvider value={formik}>
      <form onSubmit={formik.handleSubmit}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <FormikTextField
            name="title"
            label="Title"
            placeholder="Введите заголовок поста" 
          />
          <FormikTextField
            name="lesson_num"
            label="Lesson number"
            type="number"
            placeholder="Только целое число" 
          />
          <FormikTextField
            name="description"
            label="Description"
            placeholder="Введите описание поста"
            multiline
            rows={5}
              
          />
          <FormikTextField
            name="text"
            label="Text"
            multiline
            rows={10}
            placeholder="Введите текст поста"
          />

          <ImageUpload
            value={formik.values.image}
            onChange={(file) => {
              formik.setFieldTouched('image', true, false);
              formik.setFieldValue('image', file);
            }}
            error={errorText('image')}
            helperText="Обязательно. Обложка поста"
            minWidth={300}
            minHeight={200}
            disabled={formik.isSubmitting}
          />


          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
            <Button type='reset' onClick={formik.handleReset} >Сбросить</Button>
            <Button variant="contained" type="submit" disabled={disabledSubmit}>
              Сохранить
            </Button>
          </Box>
        </Box>
      </form>
    </FormikProvider>

  );
};

