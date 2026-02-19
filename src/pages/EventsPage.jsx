import {
    Box,
    Heading,
    Text,
    Input,
    Image,
    Stack,
    Badge,
    Button,
    HStack,
    VStack,
    FormControl,
    FormLabel,
    Center,
    Spinner,
    SimpleGrid,
    Wrap,
    WrapItem,
    Tag,
    TagLabel
} from "@chakra-ui/react";
import { useState, useMemo } from "react";
import { useEvents } from "../context/EventsContext";
import EventCard from "../components/EventCard";

const EventsPage = () => {
    const { events, categories, loading } = useEvents();

    // ---------- STATE ----------
    const [search, setSearch] = useState("");
    const [selectedCategory, setSelectedCategory] = useState(null);

    // ---------- FILTER EVENTS ----------
    const filteredEvents = useMemo(() => {
        return events.filter((event) => {
            const matchesSearch =
                event.title.toLowerCase().includes(search.toLowerCase()) ||
                event.description.toLowerCase().includes(search.toLowerCase());

            const matchesCategory =
                !selectedCategory || event.categoryIds.includes(selectedCategory);

            return matchesSearch && matchesCategory;
        });
    }, [events, search, selectedCategory]);

    // ---------- UPCOMING EVENTS ----------
    const upcomingEvents = useMemo(() => {
        const now = new Date();

        return [...events]
            .filter((e) => new Date(e.startTime) > now)
            .sort((a, b) => new Date(a.startTime) - new Date(b.startTime))
            .slice(0, 3);
    }, [events]);

    // ---------- LOADING ----------
    if (loading) {
        return (
            <Center h="60vh">
                <Spinner size="xl" />
            </Center>
        );
    }

    return (
        <Box maxW="1200px" mx="auto" px={4} py={6}>

            {/* TITLE */}
            <Heading textAlign="center" mb={6}>
                All Events
            </Heading>

            {/* SEARCH + FILTERS */}
            <Box
                bg="white"
                p={5}
                borderRadius="xl"
                boxShadow="md"
                mb={10}
            >
                <VStack spacing={4}>

                    {/* SEARCH */}
                    <FormControl mb={6}>
                        <FormLabel htmlFor="searchEvents" srOnly>
                            Search events
                        </FormLabel>

                        <Input
                            id="searchEvents"
                            name="searchEvents"
                            placeholder="Search events..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            bg="white"
                        />
                    </FormControl>


                    {/* CATEGORY FILTER */}
                    <HStack wrap="wrap" justify="center">
                        <Tag
                            size="lg"
                            cursor="pointer"
                            colorScheme={!selectedCategory ? "blue" : "gray"}
                            onClick={() => setSelectedCategory(null)}
                        >
                            All
                        </Tag>

                        {categories.map((cat) => (
                            <Tag
                                key={cat.id}
                                size="lg"
                                cursor="pointer"
                                colorScheme={selectedCategory === cat.id ? "blue" : "gray"}
                                onClick={() => setSelectedCategory(cat.id)}
                            >
                                {cat.name}
                            </Tag>
                        ))}
                    </HStack>
                </VStack>
            </Box>

            {/* UPCOMING EVENTS */}
            {upcomingEvents.length > 0 && (
                <>
                    <Heading
                        size="md"
                        textAlign="center"
                        color="blue.500"
                        mb={5}
                    >
                        Upcoming Events
                    </Heading>

                    <SimpleGrid
                        columns={{ base: 1, sm: 2, md: 3 }}
                        spacing={6}
                        mb={12}
                        alignItems="stretch"
                    >
                        {upcomingEvents.map((event) => (
                            <EventCard
                                key={event.id}
                                event={event}
                                categories={categories}
                            />
                        ))}
                    </SimpleGrid>
                </>
            )}

            {/* ALL EVENTS GRID */}
            <SimpleGrid
                columns={{ base: 1, sm: 2, md: 2, lg: 3 }}
                spacing={6}
                alignItems="stretch"
            >
                {filteredEvents.length > 0 ? (
                    filteredEvents.map((event) => (
                        <EventCard
                            key={event.id}
                            event={event}
                            categories={categories}
                        />
                    ))
                ) : (
                    <Text>No events found.</Text>
                )}
            </SimpleGrid>
        </Box>
    );
};

export default EventsPage;
