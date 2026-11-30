import { Box, Typography } from "@mui/material"
import { useAuthUsersMeRetrieveQuery } from "../../store/api/blogApi.generated"

export const UserProfile = () => {
  const { data } = useAuthUsersMeRetrieveQuery()

  return (
    <Box sx={{height: '40px', display: 'flex', alignItems: 'center', padding: 2}}>
      <Typography variant="h6" color="primary">
       {data?.username ?? 'Unauthorized'}
      </Typography>
    </Box>
  )
}
