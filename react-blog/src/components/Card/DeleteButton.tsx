import { Button } from "@mui/material"
import { useBlogPostsDestroyMutation } from "../../store/api/blogApi.generated";

interface DeleteButtonProps {
  postId: number
}

export const DeleteButton = ({ postId }: DeleteButtonProps) => {
  const [deletePost, { isLoading }] = useBlogPostsDestroyMutation();

  const onDelete = async () => {
    if (!window.confirm('Удалить пост?')) return;
    try {
      await deletePost({ id: postId }).unwrap()
      // список постов обновится сам: deletePost сбросил тег 'blog'
    } catch {
      alert('Не получилось удалить пост');
    }
  }

  return (
    <Button onClick={onDelete} disabled={isLoading} color="error">Delete</Button>
  )
}
