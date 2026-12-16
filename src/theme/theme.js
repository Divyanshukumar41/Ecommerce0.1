
import { createTheme } from "@mui/material/styles";

const theme = createTheme({
    palette: {
        mode: "light",

        primary: {
            main: "#2563eb",
            light: "#60a5fa",
            dark: "#1e40af",
            contrastText: "#ffffff",
        },

        secondary: {
            main: "#9333ea",
            light: "#c084fc",
            dark: "#6b21a8",
            contrastText: "#ffffff",
        },

        success: {
            main: "#16a34a",
            light: "#dcfce7",
            dark: "#15803d",
        },

        error: {
            main: "#dc2626",
            light: "#fee2e2",
            dark: "#b91c1c",
        },

        warning: {
            main: "#f59e0b",
            light: "#fef3c7",
            dark: "#b45309",
        },

        info: {
            main: "#0891b2",
            light: "#cffafe",
            dark: "#0e7490",
        },

        background: {
            default: "#f8fafc",
            paper: "#ffffff",
        },

        text: {
            primary: "#171717",
            secondary: "#64748b",
            disabled: "#94a3b8",
        },

        divider: "#e2e8f0",
    },

    typography: {
        fontFamily: "Poppins, sans-serif",

        h1: {
            fontWeight: 700,
            letterSpacing: "-1.5px",
        },

        h2: {
            fontWeight: 700,
            letterSpacing: "-1px",
        },

        h3: {
            fontWeight: 600,
        },

        h4: {
            fontWeight: 600,
        },

        h5: {
            fontWeight: 600,
        },

        h6: {
            fontWeight: 600,
        },

        button: {
            textTransform: "none",
            fontWeight: 600,
        },
    },

    shape: {
        borderRadius: 12,
    },

    shadows: [
        "none",
        "0 1px 2px rgba(15,23,42,0.05)",
        "0 2px 6px rgba(15,23,42,0.05)",
        "0 4px 12px rgba(15,23,42,0.06)",
        "0 6px 16px rgba(15,23,42,0.07)",
        "0 8px 24px rgba(15,23,42,0.08)",
        "0 12px 28px rgba(15,23,42,0.09)",
        ...Array(18).fill("0 12px 30px rgba(15,23,42,0.08)"),
    ],

    components: {
        MuiCssBaseline: {
            styleOverrides: {
                body: {
                    backgroundColor: "#f8fafc",
                    backgroundImage: `
                        radial-gradient(at 0% 0%, rgba(37,99,235,0.06) 0px, transparent 50%),
                        radial-gradient(at 100% 0%, rgba(147,51,234,0.05) 0px, transparent 50%)
                    `,
                    backgroundAttachment: "fixed",
                },

                "*": {
                    boxSizing: "border-box",
                },

                "::selection": {
                    backgroundColor: "#bfdbfe",
                    color: "#1e40af",
                },
            },
        },

        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 10,
                    boxShadow: "none",
                    padding: "9px 20px",
                    transition: "all 0.25s ease",

                    "&:hover": {
                        transform: "translateY(-1px)",
                        boxShadow: "0 5px 15px rgba(37,99,235,0.15)",
                    },
                },

                containedPrimary: {
                    background: "linear-gradient(135deg, #2563eb, #1d4ed8)",

                    "&:hover": {
                        background: "linear-gradient(135deg, #1d4ed8, #1e40af)",
                    },
                },
            },
        },

        MuiCard: {
            styleOverrides: {
                root: {
                    borderRadius: 16,
                    border: "1px solid #f1f5f9",
                    boxShadow: "0 4px 20px rgba(15,23,42,0.04)",
                    transition: "all 0.3s ease",

                    "&:hover": {
                        boxShadow: "0 12px 30px rgba(15,23,42,0.09)",
                    },
                },
            },
        },

        MuiPaper: {
            styleOverrides: {
                root: {
                    backgroundImage: "none",
                },
            },
        },

        MuiTextField: {
            defaultProps: {
                size: "small",
            },
        },

        MuiOutlinedInput: {
            styleOverrides: {
                root: {
                    borderRadius: 10,
                    backgroundColor: "#ffffff",

                    "&:hover .MuiOutlinedInput-notchedOutline": {
                        borderColor: "#93c5fd",
                    },

                    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                        borderWidth: 1.5,
                        borderColor: "#2563eb",
                    },
                },
            },
        },

        MuiChip: {
            styleOverrides: {
                root: {
                    borderRadius: 8,
                    fontWeight: 600,
                },
            },
        },
    },
});

export default theme;
