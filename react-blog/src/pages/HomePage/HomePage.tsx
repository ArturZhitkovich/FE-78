import { Skeleton } from "@mui/material";
import { useBlogPostsListQuery, useBlogPostsMyPostsListQuery } from "../../store/api/blogApi.generated";
import { PostsGrid } from "../../components/PostsGrid";
import { useAuth } from "../../context/AuthContext";
import { Tabs } from "../../components/Tabs";

const AllPosts = () => {
  const { data, isLoading } = useBlogPostsListQuery({ limit: 10, offset: 0 });

  const posts = data?.results ?? []

  return (
    <>
      {isLoading ? (
        <Skeleton height={300} width={600} />
      ) : (
        <PostsGrid posts={posts} />
      )}
    </>
  );
}

const MyPosts = () => {
  const { data, isLoading } = useBlogPostsMyPostsListQuery({ limit: 10, offset: 0 });

  const posts = data?.results ?? []

  return (
    <>
      {isLoading ? (
        <Skeleton height={300} width={600} />
      ) : (
        <PostsGrid posts={posts} />
      )}
    </>
  );
}


const tabs = {
  'all': { id: 'all', title: 'Все посты', content: <AllPosts /> },
  'my_posts': { id: 'my_posts', title: 'Мои посты', content: <MyPosts /> },
}

export const HomePage = () => {
  const { isAuth } = useAuth()

  return isAuth ?  <Tabs tabs={tabs} defaultActiveTabId={"my_posts"} /> : <AllPosts />
};
