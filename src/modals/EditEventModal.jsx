import {
    Modal,
    ModalOverlay,
    ModalContent,
    ModalHeader,
    ModalBody,
    ModalFooter,
    Button,
    FormControl,
    FormLabel,
    Input,
    Textarea,
    Wrap,
    WrapItem,
    Tag,
    TagLabel,
    TagLeftIcon,
    useToast,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { useEvents } from "../context/EventsContext";
import { CheckIcon } from "@chakra-ui/icons";
import DateTimeField from "../components/DateTimeField";

const EditEventModal = ({ isOpen, onClose, event }) => {
    const { updateEvent, categories } = useEvents();
    const toast = useToast();

    // form state
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [image, setImage] = useState("");
    const [startTime, setStartTime] = useState(null);
    const [endTime, setEndTime] = useState(null);
    const [selectedCategories, setSelectedCategories] = useState([]);

    // -------- PREFILL WHEN OPEN --------
    useEffect(() => {
        if (event) {
            setTitle(event.title);
            setDescription(event.description);
            setImage(event.image);
            setStartTime(event.startTime ? new Date(event.startTime) : null);
            setEndTime(event.endTime ? new Date(event.endTime) : null);
            setSelectedCategories(event.categoryIds.map(String));
        }
    }, [event]);

    // -------- VALIDATION --------
    const validateForm = () => {
        if (!title.trim()) return toast({ title: "Title required", status: "error" }), false;
        if (!description.trim()) return toast({ title: "Description required", status: "error" }), false;
        if (!image.trim()) return toast({ title: "Image URL required", status: "error" }), false;
        if (!startTime || !endTime) return toast({ title: "Start & end time required", status: "error" }), false;
        if (new Date(endTime) <= new Date(startTime))
            return toast({ title: "End must be after start", status: "error" }), false;
        if (selectedCategories.length === 0)
            return toast({ title: "Select at least one category", status: "error" }), false;

        return true;
    };

    // -------- SAVE --------
    const handleSubmit = () => {
        if (!validateForm()) return;

        const updatedEvent = {
            id: event.id,
            title,
            description,
            image,
            startTime: new Date(startTime).toISOString(),
            endTime: new Date(endTime).toISOString(),
            categoryIds: selectedCategories.map(Number),
        };

        updateEvent(event.id, updatedEvent);

        toast({
            title: "Event updated!",
            status: "success",
            duration: 3000,
            isClosable: true,
        });

        onClose();
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} size="lg">
            <ModalOverlay />
            <ModalContent>
                <ModalHeader>Edit Event</ModalHeader>

                <ModalBody>

                    <FormControl isRequired mb={3}>
                        <FormLabel>Title</FormLabel>
                        <Input value={title} onChange={(e) => setTitle(e.target.value)} />
                    </FormControl>

                    <FormControl isRequired mb={3}>
                        <FormLabel>Description</FormLabel>
                        <Textarea value={description} onChange={(e) => setDescription(e.target.value)} />
                    </FormControl>

                    <FormControl isRequired mb={3}>
                        <FormLabel>Image URL</FormLabel>
                        <Input value={image} onChange={(e) => setImage(e.target.value)} />
                    </FormControl>

                    <DateTimeField label="Start Time" value={startTime} onChange={setStartTime} />
                    <DateTimeField label="End Time" value={endTime} onChange={setEndTime} />

                    <FormControl isRequired mt={4}>
                        <FormLabel>Categories</FormLabel>

                        <Wrap spacing={3}>
                            {categories.map((cat) => {
                                const isSelected = selectedCategories.includes(String(cat.id));

                                return (
                                    <WrapItem key={cat.id}>
                                        <Tag
                                            size="lg"
                                            borderRadius="full"
                                            cursor="pointer"
                                            variant={isSelected ? "solid" : "subtle"}
                                            colorScheme={isSelected ? "blue" : "gray"}
                                            onClick={() =>
                                                isSelected
                                                    ? setSelectedCategories(selectedCategories.filter((id) => id !== String(cat.id)))
                                                    : setSelectedCategories([...selectedCategories, String(cat.id)])
                                            }
                                        >
                                            {isSelected && <TagLeftIcon as={CheckIcon} />}
                                            <TagLabel>{cat.name}</TagLabel>
                                        </Tag>
                                    </WrapItem>
                                );
                            })}
                        </Wrap>
                    </FormControl>

                </ModalBody>

                <ModalFooter>
                    <Button mr={3} onClick={onClose}>Cancel</Button>
                    <Button colorScheme="blue" onClick={handleSubmit}>Save Changes</Button>
                </ModalFooter>
            </ModalContent>
        </Modal>
    );
};

export default EditEventModal;
