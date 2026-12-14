import { Routes, Route } from "react-router-dom";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { seedBooks } from "./data/seedBooks";

import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Explore from "./pages/Explore";
import Detail from "./pages/Detail";
import Manage from "./pages/Manage";
import About from "./pages/About";
import NotFound from "./pages/NotFound";

export default function App() {
    const [items, setItems] = useLocalStorage("rak-buku-santri", seedBooks);

    const addItem = (newItem) => setItems((prev) => [...prev, newItem]);
    const updateItem = (updatedItem) => setItems((prev) => prev.map((i) => (i.id === updatedItem.id ? updatedItem : i)));
    const deleteItem = (id) => setItems((prev) => prev.filter((i) => i.id !== id));
    const toggleFavorite = (id) => setItems((prev) => prev.map((i) => (i.id === id ? { ...i, favorite: !i.favorite } : i)));

    return (
        <Routes>
            <Route element={<Layout />}>
                <Route path="/" element={<Dashboard items={items} />} />
                <Route path="/explore" element={<Explore items={items} toggleFavorite={toggleFavorite} />} />
                <Route path="/explore/:id" element={<Detail items={items} />} />
                <Route path="/manage" element={<Manage items={items} addItem={addItem} updateItem={updateItem} deleteItem={deleteItem} />} />
                <Route path="/about" element={<About />} />
                <Route path="*" element={<NotFound />} />
            </Route>
        </Routes>
    );
}