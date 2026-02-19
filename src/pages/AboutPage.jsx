import {
    Box,
    Heading,
    Text,
    VStack,
    SimpleGrid,
    Icon,
    Button,
    Stack,
} from "@chakra-ui/react";
import { CalendarIcon, StarIcon, TimeIcon } from "@chakra-ui/icons";
import { useNavigate } from "react-router-dom";

const AboutPage = () => {
    const navigate = useNavigate();

    return (
        <Box maxW="1000px" mx="auto" px={6} py={10}>

            {/* HERO SECTION */}
            <VStack spacing={6} textAlign="center" mb={16}>
                <Heading size="2xl">EventHub</Heading>

                <Text fontSize="lg" color="gray.500" maxW="600px">
                    EventHub is a simple event management platform where you can create,
                    edit and discover events with your friends. Never forget a fun activity again.
                </Text>

                <Button colorScheme="blue" size="lg" onClick={() => navigate("/")}>
                    Browse Events
                </Button>
            </VStack>

            {/* FEATURES */}
            <SimpleGrid columns={{ base: 1, md: 3 }} spacing={10} mb={20}>

                <Feature
                    icon={CalendarIcon}
                    title="Plan Events"
                    text="Create your own events in seconds and share them with friends."
                />

                <Feature
                    icon={TimeIcon}
                    title="Stay Organized"
                    text="Clear date and time scheduling so nobody misses anything."
                />

                <Feature
                    icon={StarIcon}
                    title="Discover Activities"
                    text="Find fun activities like sports, games and relaxing meetups."
                />

            </SimpleGrid>

            {/* EXTRA SECTION */}
            <VStack spacing={4} textAlign="center">
                <Heading size="lg">Why this project?</Heading>

                <Text maxW="700px" color="gray.600">
                    This application was built as a React project using Context API,
                    React Router and Chakra UI. It demonstrates CRUD functionality,
                    responsive design and API communication with a JSON server.
                </Text>

                <Text fontSize="sm" color="gray.400">
                    Built using React + Chakra UI
                </Text>
            </VStack>

        </Box>
    );
};

const Feature = ({ icon, title, text }) => {
    return (
        <Stack
            align="center"
            textAlign="center"
            p={6}
            borderRadius="xl"
            boxShadow="md"
            bg="white"
            _hover={{ transform: "translateY(-5px)", boxShadow: "lg" }}
            transition="0.2s"
        >
            <Icon as={icon} boxSize={10} color="blue.500" />
            <Heading size="md">{title}</Heading>
            <Text color="gray.500">{text}</Text>
        </Stack>
    );
};

export default AboutPage;
