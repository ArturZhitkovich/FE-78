import { Skeleton, Box, Alert } from "@mui/material";
import { Card } from "../../components/Card/Card";
import { useParams } from "react-router";
import { useBlogPostsRetrieveQuery } from "../../store/api/blogApi.generated";


export const PostPage = () => {
  const { id }  = useParams()
  const {data: post, isLoading, isError} = useBlogPostsRetrieveQuery({ id: Number(id) })

  if (isLoading) return <Skeleton height={300} width={600} />;

  // 404, нет сети и т. п. — post нет, рисовать карточку нечем
  if (isError || !post) return <Alert severity="error">Не удалось загрузить пост</Alert>;

  return (
    <Box sx={{display: 'flex', flexDirection: 'column', gap: 2}}>
      <Card key={post.id} postData={post} />
    </Box>
  )
}
