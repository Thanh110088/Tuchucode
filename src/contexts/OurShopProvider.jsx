import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import React, { createContext, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { getProducts } from "../apis/productService";
import { toast } from "react-toastify";
export const OurShopContext = createContext();

function OurShopProvider({ children }) {
    const [searchParams, setSearchParams] = useSearchParams();
    const sortOptions = [
        { label: "Default sorting", value: "0" },
        { label: "Sort by popular", value: "1" },
        { label: "Sort by average rating", value: "2" },
        { label: "Sort by newest", value: "3" },
        { label: "Sort by price:low to high", value: "4" },
        { label: "Sort by price:high to low", value: "5" },
    ];
    const showOptions = [
        { label: "8", value: "8" },
        { label: "12", value: "12" },
        { label: "All", value: "all" },
    ];
    const sortId = searchParams.get("sortType") || "0";
    const showId = searchParams.get("limit") || "8";
    const page = Number(searchParams.get("page")) || 1;
    const handleFilterChange = (key, value) => {
        const nextParams = new URLSearchParams(searchParams);
        nextParams.set(key, value);
        setSearchParams(nextParams);
    };
    const { data, isLoading, isFetchingNextPage, fetchNextPage, hasNextPage } =
        useInfiniteQuery({
            queryKey: ["product", sortId, showId],
            initialPageParam: 1,
            queryFn: ({ pageParam }) =>
                getProducts({
                    sortType: sortId,
                    page: pageParam,
                    limit: showId == "all" ? undefined : showId,
                }),
            getNextPageParam: (lastPage, allPage) => {
                const loadedCount = allPage.reduce((sum, p) => {
                    return sum + (p.contents?.length || 0);
                }, 0);
                const total = lastPage?.total || 0;
                if (showId === "all" || loadedCount >= total) {
                    return undefined;
                }
                return allPage.length + 1;
            },
        });
    const products = data?.pages.flatMap((p) => p.contents || []) || [];
    const total = data?.pages?.[0]?.total || 0;
    const [isShowGrid, setIsShowGrid] = useState(true);
    const value = {
        isLoading,
        sortOptions,
        showOptions,
        sortId,
        showId,
        page,
        isShowGrid,
        handleFilterChange,
        products: products,
        total: total,
        setIsShowGrid,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
    };
    console.log(
        "products:",
        data?.contents,
        "total:",
        data?.total,
        "isLoading:",
        isLoading,
        total,
        products,
        data
    );
    return (
        <OurShopContext.Provider value={value}>
            {children}
        </OurShopContext.Provider>
    );
}

export default OurShopProvider;
