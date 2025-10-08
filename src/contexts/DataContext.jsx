import React, { createContext, useContext, useState, useEffect } from 'react';
    import { differenceInYears } from 'date-fns';

    const DataContext = createContext();

    export const useData = () => useContext(DataContext);

    const initialData = {
      clients: [
        { id: 1, full_name: "John Doe", parent: true, remark: "VIP Guest", phone: "123-456-7890" },
        { id: 2, full_name: "Jane Smith", parent: true, remark: "", phone: "098-765-4321" },
      ],
      children: [
        { id: 1, full_name: "Junior Doe", birth_date: "2018-05-20", allergy: "Peanuts", special_need: "None", remark: "Loves drawing", diet: "Vegetarian", main_lang: "en" },
        { id: 2, full_name: "Lily Smith", birth_date: "2020-10-15", allergy: "None", special_need: "None", remark: "", diet: "None", main_lang: "fr" },
        { id: 3, full_name: "Tom Doe", birth_date: "2022-02-10", allergy: "None", special_need: "None", remark: "", diet: "None", main_lang: "en" },
      ],
      stays: [
        { id: 1, reservation: true, club: "kidz", remark: "First time", child_id: 1, client_id: 1 },
        { id: 2, reservation: false, club: "mini", remark: "", child_id: 2, client_id: 2 },
        { id: 3, reservation: true, club: "mini", remark: "", child_id: 3, client_id: 1 },
      ],
      rooms: [
        { id: 1, room_number: 101, arrived_date: "2025-09-28", departure_date: "2025-10-05", stay_id: 1 },
        { id: 2, room_number: 202, arrived_date: "2025-09-30", departure_date: "2025-10-02", stay_id: 3 },
      ],
    };

    function useLocalStorage(key, initialValue) {
      const [storedValue, setStoredValue] = useState(() => {
        try {
          const item = window.localStorage.getItem(key);
          return item ? JSON.parse(item) : initialValue;
        } catch (error) {
          console.log(error);
          return initialValue;
        }
      });

      const setValue = (value) => {
        try {
          const valueToStore = value instanceof Function ? value(storedValue) : value;
          setStoredValue(valueToStore);
          window.localStorage.setItem(key, JSON.stringify(valueToStore));
        } catch (error) {
          console.log(error);
        }
      };
      return [storedValue, setValue];
    }

    export const DataProvider = ({ children }) => {
      const [clients, setClients] = useLocalStorage('kids-club-clients', initialData.clients);
      const [childrenData, setChildrenData] = useLocalStorage('kids-club-children', initialData.children);
      const [stays, setStays] = useLocalStorage('kids-club-stays', initialData.stays);
      const [rooms, setRooms] = useLocalStorage('kids-club-rooms', initialData.rooms);

      const getInHouseChildren = () => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const inHouseStays = stays.filter(stay => {
            const room = rooms.find(r => r.stay_id === stay.id);
            if (!room) return false;
            const departureDate = new Date(room.departure_date);
            departureDate.setHours(0, 0, 0, 0);
            return departureDate >= today;
        });

        return inHouseStays.map(stay => {
            const child = childrenData.find(c => c.id === stay.child_id);
            if (!child) return null;
            
            const age = differenceInYears(new Date(), new Date(child.birth_date));
            
            return {
                ...child,
                age,
                club: stay.club,
            };
        }).filter(Boolean);
      };

      const value = {
        clients,
        children: childrenData,
        stays,
        rooms,
        getInHouseChildren,
      };

      return (
        <DataContext.Provider value={value}>
          {children}
        </DataContext.Provider>
      );
    };