'use client';
import { useEffect, useState } from "react";
import { redirect } from "next/navigation";
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";
import { publicationDocuments } from "@/lib/constants/news";

const url = publicationDocuments.infographic.url;

const Page: React.FC = () => {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            redirect(url);
        }, 1000); // Optional delay for loading effect
        return () => clearTimeout(timer);
    }, []);

    if (isLoading) {
        return (
            <Box
                display="flex"
                justifyContent="center"
                alignItems="center"
                height="100vh"
            >
                <CircularProgress />
            </Box>
        );
    }

    return null;
};

export default Page;
