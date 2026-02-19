import { Flex, Box } from "@chakra-ui/react";
import Sidebar from "../components/Sidebar";
import { Outlet } from "react-router-dom";

const DashboardLayout = () => {
    return (
        <Flex>
            <Sidebar />

            <Box
                flex="1"
                ml={{ base: 0, md: "260px" }}
                mt={{ base: "60px", md: 0 }}
                p={6}
                bg="gray.50"
                minH="100vh"
            >
                <Outlet />
            </Box>
        </Flex>
    );
};

export default DashboardLayout;
