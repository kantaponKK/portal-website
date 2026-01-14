import { TabProps, Tab } from "@mui/material";

interface TabItem {
  label: string,
  id: number,
  content: React.JSX.Element,
}

export interface TabDataInterface {
  th: TabItem[],
  en: TabItem[],
}

interface CustomTabProps extends TabProps {
  label: string;
}

export function CustomTab({ label, ...props }: CustomTabProps) {
  return (
    <Tab
      label={label}
      {...props}
      sx={{
        borderRadius: "20px", // Rounded corners
        "&.Mui-selected": {
          backgroundColor: "primary.main", // Highlight color when selected
          color: "custom.typography.white", // Text color when selected
        },
        ...props.sx, // Merge additional styles from props
      }}
    />
  );
}
