import {
    Box,
    Image,
    Heading,
    Text,
    Badge,
    VStack,
    HStack,
    Flex,
} from "@chakra-ui/react";
import { Link } from "react-router-dom";

const EventCard = ({ event, categories }) => {
    const eventCategories = categories.filter((cat) =>
        event.categoryIds.includes(cat.id)
    );

    const start = new Date(event.startTime);

    return (
        <Link to={`/event/${event.id}`} style={{ width: "100%" }}>
            <Flex
                direction="column"
                h="100%"
                bg="white"
                borderRadius="xl"
                boxShadow="md"
                overflow="hidden"
                _hover={{ transform: "translateY(-4px)", boxShadow: "lg" }}
                transition="0.2s"
            >
                {/* IMAGE */}
                <Image
                    src={event.image}
                    alt={event.title}
                    h="160px"
                    w="100%"
                    objectFit="cover"
                    flexShrink={0}
                />

                {/* CONTENT */}
                <Flex direction="column" flex="1" p={4}>

                    {/* TOP CONTENT */}
                    <VStack align="start" spacing={1} mb={3}>
                        <Heading size="md" noOfLines={2}>
                            {event.title}
                        </Heading>

                        <Text fontSize="sm" color="gray.500">
                            {start.toLocaleDateString(undefined, {
                                weekday: "short",
                                day: "numeric",
                                month: "short",
                            })}
                        </Text>

                        <Text fontSize="sm" color="blue.500" fontWeight="600">
                            {start.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })} –{" "}
                            {new Date(event.endTime).toLocaleTimeString([], {
                                hour: "2-digit",
                                minute: "2-digit",
                            })}
                        </Text>
                    </VStack>

                    <Box flex="1" />

                    {/* CATEGORIES */}
                    <HStack wrap="wrap" spacing={2} mt={2}>
                        {eventCategories.map((cat) => (
                            <Badge key={cat.id} colorScheme="blue">
                                {cat.name}
                            </Badge>
                        ))}
                    </HStack>

                    {/* DESCRIPTION */}
                    <Text fontSize="sm" mt={2} color="gray.600" noOfLines={2}>
                        {event.description}
                    </Text>

                </Flex>
            </Flex>
        </Link>
    );
};

export default EventCard;
