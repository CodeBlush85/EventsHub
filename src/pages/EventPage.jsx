import {
    Box,
    Image,
    Heading,
    Text,
    Badge,
    Stack,
    Button,
    HStack,
    Skeleton,
    SkeletonText,
    useDisclosure,
    useToast,
} from "@chakra-ui/react";
import { useParams, useNavigate } from "react-router-dom";
import { useEvents } from "../context/EventsContext";
import EditEventModal from "../modals/EditEventModal";

const EventPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const toast = useToast();

    const { events, categories, deleteEvent, loading } = useEvents();
    const { isOpen, onOpen, onClose } = useDisclosure();

    const event = events.find((e) => e.id === Number(id));

    // loading skeleton
    if (loading) {
        return (
            <Box bg="white" p={6} borderRadius="xl" boxShadow="md">
                <Skeleton height="350px" mb={6} borderRadius="lg" />
                <SkeletonText mt="4" noOfLines={6} spacing="4" />
            </Box>
        );
    }

    if (!event) {
        return <Text>Event not found</Text>;
    }

    const eventCategories = categories.filter((cat) =>
        event.categoryIds.includes(cat.id)
    );

    // -------- DELETE HANDLER --------
    const handleDelete = () => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this event?"
        );

        if (!confirmDelete) return;

        // delete
        deleteEvent(event.id);

        // toast
        toast({
            title: "Event deleted",
            description: `"${event.title}" has been removed`,
            status: "success",
            duration: 2500,
            isClosable: true,
            position: "top",
        });

        // small delay so user sees toast
        setTimeout(() => {
            navigate("/");
        }, 800);
    };

    return (
        <Box bg="white" p={6} borderRadius="xl" boxShadow="md">
            <Image
                src={event.image}
                alt={event.title}
                borderRadius="lg"
                mb={6}
                maxH="400px"
                w="100%"
                objectFit="cover"
            />

            <Stack spacing={4}>
                <Heading>{event.title}</Heading>

                {/* DATE + TIME */}
                <Text color="gray.500" fontSize="md">
                    {new Date(event.startTime).toLocaleDateString(undefined, {
                        weekday: "long",
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                    })}
                    {" • "}
                    {new Date(event.startTime).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                    })}
                    {" – "}
                    {new Date(event.endTime).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                    })}
                </Text>

                {/* CATEGORIES */}
                <HStack>
                    {eventCategories.map((cat) => (
                        <Badge key={cat.id} colorScheme="blue">
                            {cat.name}
                        </Badge>
                    ))}
                </HStack>

                <Text fontSize="lg">{event.description}</Text>

                {/* BUTTONS */}
                <HStack pt={6} spacing={4}>
                    <Button colorScheme="gray" onClick={() => navigate("/")}>
                        Back to Events
                    </Button>

                    <Button colorScheme="blue" onClick={onOpen}>
                        Edit Event
                    </Button>

                    <Button colorScheme="red" onClick={handleDelete}>
                        Delete Event
                    </Button>
                </HStack>
            </Stack>

            <EditEventModal isOpen={isOpen} onClose={onClose} event={event} />
        </Box>
    );
};

export default EventPage;
