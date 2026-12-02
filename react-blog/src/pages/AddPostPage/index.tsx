import { Box, Typography } from "@mui/material"
import { PostForm } from "../../components/PostForm"

export const AddPostPage = () => {
  return (
    <Box>
      <Typography variant="h3">Add new post</Typography>

      <PostForm />
    </Box>
  )
}