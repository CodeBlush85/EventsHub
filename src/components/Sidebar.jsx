import {
    Flex,
    VStack,
    HStack,
    Text,
    Box,
    IconButton,
    Drawer,
    DrawerOverlay,
    DrawerContent,
    DrawerCloseButton,
    DrawerHeader,
    DrawerBody,
    useDisclosure,
    Show,
    Hide,
} from "@chakra-ui/react";

import { NavLink } from "react-router-dom";
import AddEventModal from "../modals/AddEventModal";
import { CalendarIcon, AddIcon, InfoOutlineIcon, HamburgerIcon } from "@chakra-ui/icons";
import Logo from "./Logo";

const Sidebar = () => {
    const { isOpen, onOpen, onClose } = useDisclosure();
    const addEventModal = useDisclosure();

    const linkStyle = {
        width: "100%",
        padding: "12px 16px",
        borderRadius: "12px",
        display: "flex",
        alignItems: "center",
        gap: "12px",
        fontWeight: "500",
        textDecoration: "none",
    };

    const activeStyle = {
        background: "#3182CE",
        color: "white",
    };

    // Shared navigation component 
    const NavLinks = () => (
        <VStack align="stretch" spacing={2}>

            <NavLink
                to="/"
                onClick={onClose}
                style={({ isActive }) => ({
                    ...linkStyle,
                    ...(isActive ? activeStyle : { color: "#2D3748" }),
                })}
            >
                <CalendarIcon />
                <Text>Events</Text>
            </NavLink>

            <HStack
                onClick={() => {
                    addEventModal.onOpen();
                    onClose();
                }}
                cursor="pointer"
                {...linkStyle}
                _hover={{ bg: "gray.100" }}
            >
                <AddIcon />
                <Text>Add Event</Text>
            </HStack>

            <NavLink
                to="/about"
                onClick={onClose}
                style={({ isActive }) => ({
                    ...linkStyle,
                    ...(isActive ? activeStyle : { color: "#2D3748" }),
                })}
            >
                <InfoOutlineIcon />
                <Text>About</Text>
            </NavLink>

        </VStack>
    );

    return (
        <>
            {/* ---------------- MOBILE TOP BAR ---------------- */}
            <Show below="md">
                <Flex
                    position="fixed"
                    top="0"
                    left="0"
                    right="0"
                    h="60px"
                    bg="white"
                    borderBottom="1px solid #E2E8F0"
                    align="center"
                    justify="space-between"
                    px={4}
                    zIndex="1100"
                >
                    <Logo size={44} />

                    <IconButton
                        icon={<HamburgerIcon />}
                        onClick={onOpen}
                        variant="ghost"
                        aria-label="Open menu"
                        size="lg"
                    />
                </Flex>
            </Show>

            {/* ---------------- MOBILE DRAWER ---------------- */}
            <Drawer isOpen={isOpen} placement="left" onClose={onClose}>
                <DrawerOverlay />
                <DrawerContent>
                    <DrawerCloseButton />
                    <DrawerHeader>
                        <Flex justify="center">
                            <Logo size={60} />
                        </Flex>
                    </DrawerHeader>

                    <DrawerBody>
                        <NavLinks />

                        <Box mt={12}>
                            <Text textAlign="center" fontSize="sm" color="gray.400">
                                © EventHub 2026
                            </Text>
                        </Box>
                    </DrawerBody>
                </DrawerContent>
            </Drawer>

            {/* ---------------- DESKTOP SIDEBAR ---------------- */}
            <Hide below="md">
                <Flex
                    direction="column"
                    bg="white"
                    w="260px"
                    h="100vh"
                    px={5}
                    py={6}
                    borderRight="1px solid #E2E8F0"
                    position="fixed"
                    top="0"
                    left="0"
                >
                    <Box mb={10} display="flex" justifyContent="center">
                        <Logo size={70} />
                    </Box>

                    <NavLinks />

                    <Box mt="auto" pt={10}>
                        <Text textAlign="center" fontSize="sm" color="gray.400">
                            © EventHub 2026
                        </Text>
                    </Box>
                </Flex>
            </Hide>

            <AddEventModal isOpen={addEventModal.isOpen} onClose={addEventModal.onClose} />
        </>
    );
};

export default Sidebar;
