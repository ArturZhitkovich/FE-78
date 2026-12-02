import { Box, Button} from '@mui/material';
import type { PostRead } from '../../store/api/blogApi.generated';
import { FormikProvider, useFormik } from 'formik';
import * as Yup from 'yup'
import { FormikTextField } from '../../shared/FormikFields/FormikTextField';

interface PostForm {
  post: PostRead;
  onSubmit: (values: PostRead) => void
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
})



export const PostForm = ({ post, onSubmit, disabledSubmit = false }: PostForm) => {
  const formik = useFormik<PostRead>({
    initialValues: {
      id: post.id,
      title: post.title,
      image: '',
      text: post.text,
      lesson_num: post.lesson_num,
      description: post.description,
      author: post.author,
    },
    validationSchema,
    onSubmit: (values) => {
      onSubmit(values)
    },
  });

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
