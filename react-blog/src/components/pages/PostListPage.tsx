import { PostList } from "../PostList/PostList"
import { Box, FormControl, InputLabel, MenuItem, Pagination, Select, Skeleton } from "@mui/material"
import { useGetPostsQuery } from "../../store/api/postsApi";
import { useDebounce } from "../../hooks/useDebounce";
import { useUpdateSearchParams } from "../../hooks/useUpdateSearchParams";

const SORT_OPTIONS = [
  { value: '-date', label: 'Сначала новые' },
  { value: 'date', label: 'Сначала старые' },
  { value: 'title', label: 'По названию' },
  { value: '-lesson_num', label: 'По номеру урока' },
];

const LIMIT = 10;

export const PostListPage = () =>{
  // const [searchParams, setSearchParams] = useSearchParams();
  const { searchParams, updateParams } = useUpdateSearchParams();

  const search = searchParams.get('search') ?? '';
  const page = Number(searchParams.get('page') ?? 1);
  const ordering = searchParams.get('ordering') ?? '-date';

  const debounced = useDebounce(search);
  
  const {data, isLoading} = useGetPostsQuery({
    limit: LIMIT, 
    offset: LIMIT * (page - 1), 
    search: debounced, 
    ordering: ordering
  });
  const posts = data?.results ?? [];
  const pageCount = Math.ceil((data?.count ?? 0) / LIMIT);
  


    // любой фильтр меняет набор постов → возвращаемся на 1-ю страницу
  const changeFilter = (key: string, value: string) => updateParams({ [key]: value, page: '' });

  return (
    <>
    <Box sx={{ display: "flex", justifyContent: "flex-end"}}>
        <FormControl size="small" sx={{ minWidth: 180, ml: "auto" }}>
          <InputLabel id="sort-label">Сортировка</InputLabel>
          <Select
            labelId="sort-label"
            label="Сортировка"
            value={ordering}
            onChange={(e) => changeFilter('ordering', e.target.value)}
          >
            {SORT_OPTIONS.map((o) => (
              <MenuItem key={o.value} value={o.value}>{o.label}</MenuItem>
            ))}
          </Select>
        </FormControl>
    </Box>

      {isLoading ? (
        <Skeleton width={600} height={300}/>
      ) : (
        <>
        <PostList posts={posts} isSearchMode={Boolean(debounced.trim())}/>
        <Box sx={{ display: "flex", justifyContent: "center" }}>
            {pageCount > 0 &&
            <Pagination count={pageCount} onChange={(_, value) => {
                updateParams({ page: value === 1 ? '' : String(value) });
            }}/>}
        </Box>
        </>
      )}
    </>
    )
    
}