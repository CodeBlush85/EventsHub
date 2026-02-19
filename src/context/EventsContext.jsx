import { createContext, useContext, useEffect, useState } from "react";

const EventsContext = createContext();

export const EventsProvider = ({ children }) => {
    const [events, setEvents] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    const API = "http://localhost:3000";

    // ---------- FETCH EVENTS ----------
    const fetchEvents = async () => {
        try {
            const res = await fetch(`${API}/events`);
            const data = await res.json();
            setEvents(data);
        } catch (err) {
            console.error("Failed loading events", err);
        }
    };

    // ---------- FETCH CATEGORIES ----------
    const fetchCategories = async () => {
        try {
            const res = await fetch(`${API}/categories`);
            const data = await res.json();
            setCategories(data);
        } catch (err) {
            console.error("Failed loading categories", err);
        }
    };

    // ---------- INITIAL LOAD ----------
    useEffect(() => {
        const loadData = async () => {
            await fetchEvents();
            await fetchCategories();
            setLoading(false);
        };

        loadData();
    }, []);

    // ---------- ADD EVENT ----------
    const addEvent = async (newEvent) => {
        await fetch(`${API}/events`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(newEvent),
        });

        fetchEvents();
    };

    // ---------- UPDATE EVENT ----------
    const updateEvent = async (id, updatedEvent) => {
        await fetch(`${API}/events/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updatedEvent),
        });

        fetchEvents();
    };

    // ---------- DELETE EVENT ----------
    const deleteEvent = async (id) => {
        await fetch(`${API}/events/${id}`, {
            method: "DELETE",
        });

        fetchEvents();
    };

    return (
        <EventsContext.Provider
            value={{
                events,
                categories,
                loading,
                addEvent,
                updateEvent,
                deleteEvent,
            }}
        >
            {children}
        </EventsContext.Provider>
    );
};

export const useEvents = () => useContext(EventsContext);
