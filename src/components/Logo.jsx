import { Box, Text } from "@chakra-ui/react";
import { Link } from "react-router-dom";

const Logo = ({ size = 56 }) => {
    return (
        <Link to="/" style={{ textDecoration: "none" }}>
            <Box
                w={size + "px"}
                h={size + "px"}
                borderRadius="18px"
                bgGradient="linear(to-br, blue.500, cyan.400)"
                display="flex"
                alignItems="center"
                justifyContent="center"
                boxShadow="lg"
                transition="all 0.25s ease"
                _hover={{
                    transform: "scale(1.12)",
                    boxShadow: "xl",
                }}
            >
                <Text
                    fontWeight="bold"
                    fontSize={size * 0.42}
                    color="white"
                    letterSpacing="1px"
                >
                    EH
                </Text>
            </Box>
        </Link>
    );
};

export default Logo;
