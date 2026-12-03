import { Modal, Box } from "@mui/material";
import type { Post } from "../../types/post";
import { Card } from "./Card";

interface CardModalProps {
  postData: Post,
  onClose: () => void;
}


const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 800,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

const CardModal = (props: CardModalProps) => {
  const { postData, onClose } = props;

  return (
    <Modal open={true} onClose={onClose}>
      <Box sx={style}>
        <Card postData={postData} variant="search" />
      </Box>
    </Modal>
  )
}

export default CardModal