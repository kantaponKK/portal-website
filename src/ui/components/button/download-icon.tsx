import { IconButton } from "@mui/material";
interface Props {
  params: any;
}

export default function DownloadButton(props: Props) {

  const editUsermange = async () => {
  };


  const handleActionButtonClick = (id: string) => {
    editUsermange()
  };

  return (
    <IconButton
      aria-label="edit"
      onClick={(e) => {
        e.stopPropagation(); // Prevent event propagation
        handleActionButtonClick(props.params.row.id)
      }}
    >
      <img src="/icons/data-import-export/download-data.svg" alt="edit" style={{ width: '32px', height: '32px' }} />
    </IconButton>
  )
}