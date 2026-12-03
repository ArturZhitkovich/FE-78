import { Alert, AlertTitle, Box, Skeleton, Typography } from "@mui/material"
import { PostForm, type PostFormValues } from "../../components/PostForm"
import {  useAuthUsersMeRetrieveQuery, useBlogPostsRetrieveQuery, type PostRead } from "../../store/api/blogApi.generated"
import { useNavigate, useParams } from "react-router"
import { useUpdatePostMutation } from "../../store/api/postsApi"
import { PATHS } from "../../paths"

export const EditPostPage = () => {
  const { id }  = useParams()
  const { data: me } = useAuthUsersMeRetrieveQuery()


  const {data: post, isLoading, error: isLoadingError} = useBlogPostsRetrieveQuery({ id: Number(id) })   
  const [updatePost, { error: updateError, isLoading: isMutationLoading }] = useUpdatePostMutation()
  const navigate = useNavigate()

  const onSubmit = async (values: PostFormValues) => {
    if (!post) return;
    const { id } = post;
    const { image, ...patchedPostRequest } = values;

    const formData = new FormData()

    Object.entries(patchedPostRequest).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== post[key as keyof PostRead]) {
        formData.append(key, String(value))
      }
    })

    if (image instanceof File) {
      formData.append('image', image);
    }


    try {
      await updatePost({id, formData }).unwrap()
      navigate(PATHS.post(String(id)))
    } catch (error){
      console.error(error)
    }
  }

  const disabledSubmit = post?.author !== me?.id || isMutationLoading;

  return (
    <Box sx={{display: 'flex', flexDirection: 'column', gap: 2}} >
      <Typography variant="h3">Edit post</Typography>

      {isLoading && <Skeleton variant="rounded" height={400} />}
      {isLoadingError && <Alert severity="error">Не удалось загрузить пост</Alert>}
      {updateError && 
        <Alert severity="error">
         <AlertTitle>Не удалось обновить пост</AlertTitle>
          {"data" in updateError ? JSON.stringify((updateError.data as { detail?: unknown } | undefined)?.detail ?? updateError.data) : "Ошибка сети"}
        </Alert>}


      {post &&  <PostForm post={post} onSubmit={onSubmit} disabledSubmit={disabledSubmit}  />}
    </Box>
  )
}