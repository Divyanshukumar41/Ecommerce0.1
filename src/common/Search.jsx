import { Search } from '@mui/icons-material'
import { Box, InputBase } from '@mui/material'
import React, { useEffect, useRef, useState } from 'react'

const SearchBar = () => {
    const [search, setSearch] = useState("")
    const [debounce, setDebounce] = useState("")
    console.log(debounce)

    useEffect(() => {
        let timer = setTimeout(() => {
            setDebounce(search)
        }, 300)
        return () => {
            clearTimeout(timer)
        }
    }, [search])
    const lastCall = useRef(0)

    useEffect(() => {

        const handleScroll = () => {

            const now = Date.now()

            if (now - lastCall.current >= 1000) {

                console.log("Scroll Event Called")

                lastCall.current = now
            }
        }

        window.addEventListener("scroll", handleScroll)

        return () => {
            window.removeEventListener("scroll", handleScroll)
        }

    }, [])
    return (
        <Box
            sx={{
                display: "flex",
                alignItems: "center",
                bgcolor: "action.hover",
                borderRadius: 2,
                px: 2,
                width: 220,
            }}
        >
            <Search color="action" />

            <InputBase
                placeholder="Search products..."
                sx={{ ml: 1, width: "100%" }}
                onChange={(e) => setSearch(e.target.value)}
            />
            <div style={{ height: "200vh" }}>
                <h1>Throttling Example</h1>
                <p>Scroll karke check karo console.</p>
            </div>
        </Box>
    )
}

export default SearchBar