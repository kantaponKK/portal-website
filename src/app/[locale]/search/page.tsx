"use client";
import { SearchResults, useSearch } from '@/lib/hooks/use-search';
import FrameLayout from '@/ui/components/page-layout/frame-layout';
import SearchComponent from '@/ui/components/page-layout/search-component';
import ApiGroup from '@/ui/pages/landing-page/api-group';
import DashboardSearch from '@/ui/pages/search/dashboard-search';
import { Box, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

const SearchPage = () => {
    const searchParams = useSearchParams();
    const searchQuery = searchParams.get('search') || '';
    const [query, setQuery] = useState("");
    const [isSearchApiNotFound, setIsSearchApiNotFound] = useState(false);
    const [isSearchDashboardNotFound, setIsSearchDashboardNotFound] = useState(false);
    const t = useTranslations();
    const router = useRouter();
    const [apiLoading, setApiLoading] = useState(false);

    const handleSearch = (input: string) => {
        setQuery(input.toLowerCase());
        const searchValue = input.toLowerCase();
        setQuery(searchValue);
        router.push(`?search=${encodeURIComponent(searchValue)}`);
    };

    return (
        <Box sx={{
            px: { xs: 1, md: 2, lg: 4, xl: 8 },
            py: { xs: 12, lg: 16 },
        }}>
            <SearchComponent onClick={function (query: string): void {
                handleSearch(query);
            }} />
            {query !== "" && !isSearchApiNotFound && !apiLoading &&(
                <Box sx={{ textAlign: 'center', mt: 4, mb: 2 }}>
                    <Typography variant="h6">
                        {t('Search.apiService')}
                    </Typography>
                </Box>
            )}
            {query !== "" && <ApiGroup searchQuery={query} isNotFoundDisplay={false}
                isNotFound={(notFound) => {
                    setIsSearchApiNotFound(notFound); // or show an alert, etc.
                }}
                onLoadingChange={(loading) => {
                    setApiLoading(loading);
                }}
            />}
            {query !== "" && !isSearchDashboardNotFound && !apiLoading && (
                <Box sx={{ textAlign: 'center', mt: 4, mb: 2 }}>
                    <Typography variant="h6">
                        {t('Search.dashboard')}
                    </Typography>
                </Box>
            )}
            {query !== "" && <DashboardSearch searchQuery={query} isNotFound={
                setIsSearchDashboardNotFound
            } />}
            {isSearchApiNotFound && isSearchDashboardNotFound && query !== "" && (
                <Box sx={{ textAlign: 'center', mt: 1, mb: 16 }}>
                    <Typography variant="h6">
                        {t('Search.dataNotFound')}
                    </Typography>
                </Box>
            )}
        </Box>
    );
};

export default SearchPage;