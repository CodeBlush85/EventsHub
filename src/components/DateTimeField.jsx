import { FormControl, FormLabel, Box } from "@chakra-ui/react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const DateTimeField = ({ label, value, onChange, id }) => {
    return (
        <FormControl isRequired mb={4}>
            <FormLabel htmlFor={id}>{label}</FormLabel>

            <Box
                sx={{
                    ".react-datepicker-wrapper": { width: "100%" },
                    ".react-datepicker__input-container input": {
                        width: "100%",
                        padding: "10px 12px",
                        border: "1px solid",
                        borderColor: "#CBD5E0",
                        borderRadius: "8px",
                        fontSize: "14px",
                    },
                }}
            >
                <DatePicker
                    id={id}
                    selected={value}
                    onChange={(date) => onChange(date)}
                    showTimeSelect
                    timeIntervals={15}
                    timeFormat="HH:mm"
                    dateFormat="MMMM d, yyyy h:mm aa"
                    placeholderText="Select date & time"
                />
            </Box>
        </FormControl>
    );
};

export default DateTimeField;
