import { ChakraProvider, Box } from "@chakra-ui/react";
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import { EventsProvider } from "./context/EventsContext";
import "react-datepicker/dist/react-datepicker.css";

ReactDOM.createRoot(document.getElementById("root")).render(
    <React.StrictMode>
        <ChakraProvider>
            <BrowserRouter>
                <EventsProvider>
                    <Box maxW="100vw" overflowX="hidden">
                        <App />
                    </Box>
                </EventsProvider>
            </BrowserRouter>
        </ChakraProvider>
    </React.StrictMode>
);
