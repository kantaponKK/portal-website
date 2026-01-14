import { redirect } from "next/navigation";

const ckanUrl = "https://cdd.gdcatalog.go.th/";

const Page: React.FC = () => {
    redirect(ckanUrl);
};
export default Page; 
