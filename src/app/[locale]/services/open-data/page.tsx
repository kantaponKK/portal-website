'use client';
import { useEffect, useState } from "react";
import { redirect } from "next/navigation";
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";

const ckanUrl = "https://cdd.gdcatalog.go.th/";

const Page: React.FC = () => {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            redirect(ckanUrl);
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
