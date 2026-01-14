import { IconButton } from "@mui/material";
import Image from "next/image";
interface Props {
  params: any;
}

export default function EditButton(props: Props) {
  const editUsermange = async () => {};

  const handleActionButtonClick = (id: string) => {
    console.log(id);
    editUsermange();
  };

  return (
    <IconButton
      aria-label="edit"
      onClick={(e) => {
        e.stopPropagation(); // Prevent event propagation
        handleActionButtonClick(props.params.row.id);
      }}
    >
      <Image src="/icons/PencilSimple.svg" alt="edit" width={32} height={32} />
    </IconButton>
  );
}
