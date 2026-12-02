import { Box, Skeleton, Typography } from "@mui/material"
import { PostForm } from "../../components/PostForm"
import { useBlogPostsPartialUpdateMutation, useBlogPostsRetrieveQuery, useBlogPostsUpdateMutation, type PostRead } from "../../store/api/blogApi.generated"
import { useParams } from "react-router"

export const EditPostPage = () => {
  const { id }  = useParams()
  const {data: post, isLoading} = useBlogPostsRetrieveQuery({ id: Number(id) })   
  const [mutation] = useBlogPostsPartialUpdateMutation()

  const onSubmit = async (post: PostRead) => {
     alert(JSON.stringify(post, null, 2));
    const { id, image, ...patchedPostRequest } = post;
    
     await mutation({id, patchedPostRequest })
  }

  return (
    <Box sx={{display: 'flex', flexDirection: 'column', gap: 2}} >
      <Typography variant="h3">Edit post</Typography>

      {isLoading && <Skeleton height={400} />}

      {post &&  <PostForm post={post} onSubmit={onSubmit} />}
    </Box>
  )
}