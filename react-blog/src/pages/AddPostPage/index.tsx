import { Alert, AlertTitle, Box, Typography } from "@mui/material"
import { useNavigate } from "react-router"
import { PostForm, type PostFormValues } from "../../components/PostForm"
import { useCreatePostMutation } from "../../store/api/postsApi"
import { PATHS } from "../../paths"

export const AddPostPage = () => {
  const [createPost, { error, isLoading }] = useCreatePostMutation()
  const navigate = useNavigate()

  const onSubmit = async (values: PostFormValues) => {
    const { image, ...fields } = values

    // файл можно отправить только через FormData
    const formData = new FormData()
    Object.entries(fields).forEach(([key, value]) => formData.append(key, String(value)))
    if (image instanceof File) {
      formData.append('image', image)
    }

    try {
      const post = await createPost(formData).unwrap()
      navigate(PATHS.post(String(post.id)))
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <Typography variant="h3">Add new post</Typography>

      {error &&
        <Alert severity="error">
          <AlertTitle>Не удалось создать пост</AlertTitle>
          {"data" in error ? JSON.stringify((error.data as { detail?: unknown } | undefined)?.detail ?? error.data) : "Ошибка сети"}
        </Alert>}

      <PostForm onSubmit={onSubmit} disabledSubmit={isLoading} />
    </Box>
  )
}
