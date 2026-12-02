import { baseApi } from './baseApi';
import type { Post, PostRead } from './blogApi.generated';

interface UpdatePostArgs {
  id: number | string
  formData: FormData
}

// Только то, что генератор не умеет: отправка файла через FormData
export const postsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    createPost: build.mutation<PostRead, FormData>({
      query: (formData) => ({ url: '/blog/posts/', method: 'POST', body: formData }),
      invalidatesTags: ['blog'],
    }),

    updatePost: build.mutation<Post, UpdatePostArgs>({
      query: ({ id, formData }) => ({ 
        url: `/blog/posts/${id}/`,
        method: 'PATCH',
        body: formData 
      }),
      invalidatesTags: ['blog'],
    }),
  }),
});

export const { useCreatePostMutation, useUpdatePostMutation } = postsApi;