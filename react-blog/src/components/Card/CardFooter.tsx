import { Box, Button } from "@mui/material"
import { useCallback } from "react";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { dislikePostById, likePostById, selectCountDisLikesOfPost, selectCountLikesOfPost } from "../../store/postsSlice";
import { DeleteButton } from "./DeleteButton";
import { useAuthUsersMeRetrieveQuery, type PostRead } from "../../store/api/blogApi.generated";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router";
import { PATHS } from "../../paths";

interface CardFooterProps {
  post: PostRead,
  onShow: () => void
}

const useLikePost = (postId: number) => {
  const dispatch = useAppDispatch();
  const likes = useAppSelector(selectCountLikesOfPost(postId));

  const increment = useCallback(() => {
    dispatch(likePostById(postId));
  }, [dispatch, postId])

  return [likes, increment] as [number, () => void]
}

const useDislikePost = (postId: number): [number, () => void] => {
  const dispatch = useAppDispatch();
  const dislikes = useAppSelector(selectCountDisLikesOfPost(postId));

  const increment = useCallback(() => {
    dispatch(dislikePostById(postId));
  }, [dispatch, postId])

  return [dislikes, increment] as [number, () => void]
}

// statefull 
const CardFooter = ({ post, onShow }: CardFooterProps) => {
  const [likes, increment] = useLikePost(post.id)
  const [dislikes, decrement] = useDislikePost(post.id)
  const { isAuth } = useAuth()
  // гостю /me не запрашиваем: ответ всё равно будет 401
  const { data: me } = useAuthUsersMeRetrieveQuery(undefined, { skip: !isAuth })
  // редактировать и удалять можно только свой пост
  const isOwner = isAuth && me?.id === post.author

  const navigate = useNavigate();

  const onClickEdit = () => {
    navigate(PATHS.editPost(String(post.id)))
  }



  return (
    <Box sx={{'display': 'flex', justifyContent:'space-between'}}>
      <div>
        <Button onClick={increment}>Like {likes > 0 && likes}</Button>
        <Button onClick={decrement}>Dislike {dislikes > 0 && dislikes}</Button>
      </div>
      <div>
        {isOwner && <Button onClick={onClickEdit}>Edit</Button>}
        <Button>saved</Button>
        <Button onClick={onShow}>show</Button>
        {isOwner && <DeleteButton postId={post.id} />}
      </div>
    </Box>
  )
}

export default CardFooter;