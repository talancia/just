"use client";

import { useState } from "react";
import {
    IconSearch, IconPlus, IconTrash, IconBrandWhatsapp, IconMail, IconUserOff,
    IconUsers, IconStar, IconFolder, IconX, IconCheck
} from "@tabler/icons-react";

// Mock Data
const initialContacts = [
    { id: 1, name: "Mike Nielsen", role: "Admin", email: "admin@spike.com", phone: "+1 (555) 123-4567", avatar: "MN", color: "bg-blue-600", status: "Active", category: "Engineering", location: "New York, USA" },
    { id: 2, name: "Sarah Smith", role: "Designer", email: "sarah@design.com", phone: "+1 (555) 987-6543", avatar: "SS", color: "bg-purple-600", status: "Active", category: "Support", location: "London, UK" },
    { id: 3, name: "John Doe", role: "Developer", email: "john@dev.com", phone: "+1 (555) 456-7890", avatar: "JD", color: "bg-green-600", status: "Blocked", category: "Engineering", location: "Sydney, AU" },
    { id: 4, name: "Jane Doe", role: "Manager", email: "jane@manager.com", phone: "+1 (555) 654-3210", avatar: "JD", color: "bg-orange-600", status: "Active", category: "Sales", location: "Paris, FR" },
];

export default function ContactsPage() {
    const [contacts, setContacts] = useState(initialContacts);
    const [selectedContactId, setSelectedContactId] = useState<number | null>(null);
    const [selectedIds, setSelectedIds] = useState<number[]>([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [activeFilter, setActiveFilter] = useState("all");

    // New States
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [messageInput, setMessageInput] = useState("");
    const [newContact, setNewContact] = useState({ name: "", role: "", email: "", phone: "", category: "Engineering", location: "" });

    // Derived State
    const selectedContact = contacts.find(c => c.id === selectedContactId) || null;

    // Filtering Logic
    const filteredContacts = contacts.filter(c => {
        const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase()) || c.email.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = activeFilter === "all" ? true
            : activeFilter === "frequent" || activeFilter === "starred" ? true // Mock logic for these
                : c.category.toLowerCase() === activeFilter.toLowerCase();
        return matchesSearch && matchesCategory;
    });

    // Handlers
    const toggleSelect = (id: number) => {
        if (selectedIds.includes(id)) {
            setSelectedIds(selectedIds.filter(i => i !== id));
        } else {
            setSelectedIds([...selectedIds, id]);
        }
    };

    const handleBlock = (id: number) => {
        setContacts(contacts.map(c => c.id === id ? { ...c, status: c.status === "Blocked" ? "Active" : "Blocked" } : c));
    };

    const handleDelete = (id: number) => {
        setContacts(contacts.filter(c => c.id !== id));
        if (selectedContactId === id) setSelectedContactId(null);
    };

    const handleUpdateContact = (id: number, field: string, value: string) => {
        setContacts(contacts.map(c => c.id === id ? { ...c, [field]: value } : c));
    };

    const handleBulkAction = (action: string) => {
        if (!messageInput && (action === 'WhatsApp' || action === 'Email')) {
            alert("Please enter a message used the 'Compose Message' field first.");
            return;
        }
        alert(`${action} triggered for ${selectedIds.length} users with message: "${messageInput}"`);
    };

    const handleAddContact = (e: React.FormEvent) => {
        e.preventDefault();
        const contact = {
            id: Date.now(),
            ...newContact,
            location: newContact.location || "Unknown",
            avatar: newContact.name.substring(0, 2).toUpperCase(),
            color: "bg-blue-500", // Default color
            status: "Active"
        };
        setContacts([...contacts, contact]);
        setIsAddModalOpen(false);
        setNewContact({ name: "", role: "", email: "", phone: "", category: "Engineering", location: "" });
    };

    return (
        <div className="flex h-[calc(100vh-100px)] bg-[var(--color-card)] rounded-xl border border-[var(--color-bord)] overflow-hidden relative">

            {/* LEFT SIDEBAR FILTERS */}
            <div className="w-64 border-r border-[var(--color-bord)] p-6 hidden md:flex flex-col">
                <button onClick={() => setIsAddModalOpen(true)} className="bg-[var(--color-primary)] text-white py-2 px-4 rounded-md font-medium flex items-center justify-center gap-2 mb-6 hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20">
                    <IconPlus size={20} /> Add New Contact
                </button>

                <nav className="space-y-1">
                    {['all', 'frequent', 'starred'].map(filter => (
                        <button
                            key={filter}
                            onClick={() => setActiveFilter(filter)}
                            className={`w-full flex items-center gap-3 px-4 py-2 rounded-md text-sm font-medium capitalize ${activeFilter === filter ? 'text-[var(--color-primary)] bg-blue-50 dark:bg-blue-900/20' : 'text-[var(--color-text)] hover:bg-[var(--color-bg)]'}`}
                        >
                            {filter === 'all' && <IconUsers size={18} />}
                            {filter === 'frequent' && <IconCheck size={18} />}
                            {filter === 'starred' && <IconStar size={18} />}
                            {filter}
                        </button>
                    ))}
                </nav>

                <div className="mt-8">
                    <p className="text-xs font-bold text-[var(--color-muted)] uppercase tracking-wider mb-4">Categories</p>
                    <div className="space-y-1">
                        {['Engineering', 'Support', 'Sales'].map(cat => (
                            <button
                                key={cat}
                                onClick={() => setActiveFilter(cat)}
                                className={`w-full flex items-center gap-3 px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeFilter === cat ? 'bg-[var(--color-bg)] text-[var(--color-text)]' : 'text-[var(--color-muted)] hover:text-[var(--color-text)]'}`}
                            >
                                <IconFolder size={18} className={cat === 'Engineering' ? 'text-blue-500' : cat === 'Support' ? 'text-red-500' : 'text-green-500'} />
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* MID COLUMN - LIST */}
            <div className="w-80 border-r border-[var(--color-bord)] flex flex-col">
                <div className="p-4 border-b border-[var(--color-bord)]">
                    <div className="relative">
                        <IconSearch className="absolute left-3 top-2.5 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search Contacts..."
                            className="w-full pl-10 pr-4 py-2 bg-[var(--color-bg)] border border-[var(--color-bord)] rounded-md text-sm outline-none focus:border-[var(--color-primary)] text-[var(--color-text)]"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                <div className="overflow-y-auto flex-1 p-2 space-y-2">
                    {filteredContacts.map(contact => (
                        <div
                            key={contact.id}
                            onClick={() => setSelectedContactId(contact.id)}
                            className={`p-3 rounded-lg cursor-pointer flex items-center gap-3 transition-colors ${selectedContactId === contact.id ? 'bg-[var(--color-bg)]' : 'hover:bg-[var(--color-bg)]'}`}
                        >
                            <div className={`h-10 w-10 ${contact.color} rounded-full flex items-center justify-center text-white text-sm font-bold`}>
                                {contact.avatar}
                            </div>
                            <div className="flex-1 min-w-0">
                                <h4 className={`text-sm font-semibold truncate ${contact.status === 'Blocked' ? 'text-gray-400 line-through' : 'text-[var(--color-text)]'}`}>{contact.name}</h4>
                                <p className="text-xs text-[var(--color-muted)] truncate">{contact.role}</p>
                            </div>
                            <input
                                type="checkbox"
                                checked={selectedIds.includes(contact.id)}
                                onChange={(e) => { e.stopPropagation(); toggleSelect(contact.id); }}
                                onClick={(e) => e.stopPropagation()}
                                className="accent-[var(--color-primary)] h-4 w-4"
                            />
                        </div>
                    ))}
                </div>
            </div>

            {/* RIGHT COLUMN - DETAILS & EDITING */}
            <div className="flex-1 bg-[var(--color-card)] flex flex-col relative w-full">
                {selectedContact ? (
                    <div className="flex-1 flex flex-col">
                        {/* Header */}
                        <div className="p-6 border-b border-[var(--color-bord)] flex justify-between items-center bg-[var(--color-bg)]/30">
                            <div className="flex items-center gap-4">
                                <div className={`h-16 w-16 ${selectedContact.color} rounded-full flex items-center justify-center text-white text-2xl font-bold`}>
                                    {selectedContact.avatar}
                                </div>
                                <div>
                                    {/* Editable Name */}
                                    <input
                                        value={selectedContact.name}
                                        onChange={(e) => handleUpdateContact(selectedContact.id, 'name', e.target.value)}
                                        className="text-xl font-bold text-[var(--color-text)] bg-transparent border-b border-transparent hover:border-[var(--color-bord)] focus:border-[var(--color-primary)] outline-none w-full"
                                    />
                                    <input
                                        value={selectedContact.role}
                                        onChange={(e) => handleUpdateContact(selectedContact.id, 'role', e.target.value)}
                                        className="text-[var(--color-muted)] bg-transparent border-b border-transparent hover:border-[var(--color-bord)] focus:border-[var(--color-primary)] outline-none w-full text-sm mt-1"
                                    />
                                    <span className={`text-xs px-2 py-0.5 rounded-full mt-1 inline-block ${selectedContact.category === 'Engineering' ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'}`}>
                                        {selectedContact.category}
                                    </span>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <button onClick={() => handleBlock(selectedContact.id)} className={`px-3 py-1.5 text-sm font-medium rounded-md ${selectedContact.status === "Blocked" ? 'bg-gray-200 text-gray-700' : 'bg-red-50 text-red-600 hover:bg-red-100'}`}>
                                    {selectedContact.status === "Blocked" ? "Unblock" : "Block"}
                                </button>
                                <button onClick={() => handleDelete(selectedContact.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-md"><IconTrash size={20} /></button>
                            </div>
                        </div>

                        {/* Body Form */}
                        <div className="p-6 space-y-6 flex-1 overflow-y-auto">
                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <label className="text-xs font-bold text-[var(--color-muted)] uppercase">Phone Number</label>
                                    <input
                                        value={selectedContact.phone}
                                        onChange={(e) => handleUpdateContact(selectedContact.id, 'phone', e.target.value)}
                                        className="w-full mt-1 bg-[var(--color-bg)] border border-transparent focus:border-[var(--color-primary)] rounded px-3 py-2 text-[var(--color-text)] font-medium outline-none transition-colors"
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-bold text-[var(--color-muted)] uppercase">Email Address</label>
                                    <input
                                        value={selectedContact.email}
                                        onChange={(e) => handleUpdateContact(selectedContact.id, 'email', e.target.value)}
                                        className="w-full mt-1 bg-[var(--color-bg)] border border-transparent focus:border-[var(--color-primary)] rounded px-3 py-2 text-[var(--color-text)] font-medium outline-none transition-colors"
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-bold text-[var(--color-muted)] uppercase">Location</label>
                                    <input
                                        value={selectedContact.location}
                                        onChange={(e) => handleUpdateContact(selectedContact.id, 'location', e.target.value)}
                                        className="w-full mt-1 bg-[var(--color-bg)] border border-transparent focus:border-[var(--color-primary)] rounded px-3 py-2 text-[var(--color-text)] font-medium outline-none transition-colors"
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-bold text-[var(--color-muted)] uppercase">Job Title</label>
                                    <input
                                        value={selectedContact.role}
                                        onChange={(e) => handleUpdateContact(selectedContact.id, 'role', e.target.value)}
                                        className="w-full mt-1 bg-[var(--color-bg)] border border-transparent focus:border-[var(--color-primary)] rounded px-3 py-2 text-[var(--color-text)] font-medium outline-none transition-colors"
                                    />
                                </div>
                            </div>

                            {/* Message Composition Area */}
                            <div className="pt-4 border-t border-[var(--color-bord)]">
                                <label className="text-xs font-bold text-[var(--color-muted)] uppercase mb-2 block">Compose Message</label>
                                <textarea
                                    className="w-full p-3 bg-[var(--color-bg)] border border-[var(--color-bord)] rounded-md outline-none focus:border-[var(--color-primary)] min-h-[120px] text-[var(--color-text)] placeholder:text-gray-500"
                                    placeholder="Write your email or WhatsApp message here..."
                                    value={messageInput}
                                    onChange={(e) => setMessageInput(e.target.value)}
                                />
                            </div>

                            <div className="flex gap-4 pt-2">
                                <button className="flex-1 py-3 bg-green-600 hover:bg-green-700 text-white rounded-md flex items-center justify-center gap-2 font-medium transition-colors shadow-lg shadow-green-600/20">
                                    <IconBrandWhatsapp size={20} /> Send WhatsApp
                                </button>
                                <button className="flex-1 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-md flex items-center justify-center gap-2 font-medium transition-colors shadow-lg shadow-blue-600/20">
                                    <IconMail size={20} /> Send Email
                                </button>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-[var(--color-muted)]">
                        <div className="bg-[var(--color-bg)] p-6 rounded-full mb-4">
                            <IconUsers size={64} className="opacity-20" />
                        </div>
                        <h3 className="text-lg font-medium">Please Select a Contact</h3>
                        <p className="text-sm">Select a contact to view details or manage</p>
                    </div>
                )}
            </div>

            {/* ADD CONTACT MODAL */}
            {isAddModalOpen && (
                <div className="absolute inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
                    <form onSubmit={handleAddContact} className="bg-[var(--color-card)] w-full max-w-md rounded-xl shadow-2xl border border-[var(--color-bord)] overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                        <div className="px-6 py-4 bg-[var(--color-bg)] border-b border-[var(--color-bord)] flex justify-between items-center">
                            <h3 className="text-lg font-bold text-[var(--color-text)]">Add New Contact</h3>
                            <button type="button" onClick={() => setIsAddModalOpen(false)} className="text-[var(--color-muted)] hover:text-red-500"><IconX size={20} /></button>
                        </div>
                        <div className="p-6 space-y-4">
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-[var(--color-muted)] uppercase">Full Name</label>
                                <input required type="text" className="w-full bg-[var(--color-bg)] border border-[var(--color-bord)] rounded p-2 text-[var(--color-text)] outline-none focus:border-[var(--color-primary)]" value={newContact.name} onChange={e => setNewContact({ ...newContact, name: e.target.value })} />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-[var(--color-muted)] uppercase">Email</label>
                                <input required type="email" className="w-full bg-[var(--color-bg)] border border-[var(--color-bord)] rounded p-2 text-[var(--color-text)] outline-none focus:border-[var(--color-primary)]" value={newContact.email} onChange={e => setNewContact({ ...newContact, email: e.target.value })} />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-[var(--color-muted)] uppercase">Phone</label>
                                    <input required type="text" className="w-full bg-[var(--color-bg)] border border-[var(--color-bord)] rounded p-2 text-[var(--color-text)] outline-none focus:border-[var(--color-primary)]" value={newContact.phone} onChange={e => setNewContact({ ...newContact, phone: e.target.value })} />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-[var(--color-muted)] uppercase">Role</label>
                                    <input required type="text" className="w-full bg-[var(--color-bg)] border border-[var(--color-bord)] rounded p-2 text-[var(--color-text)] outline-none focus:border-[var(--color-primary)]" value={newContact.role} onChange={e => setNewContact({ ...newContact, role: e.target.value })} />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-[var(--color-muted)] uppercase">Location</label>
                                    <input required type="text" className="w-full bg-[var(--color-bg)] border border-[var(--color-bord)] rounded p-2 text-[var(--color-text)] outline-none focus:border-[var(--color-primary)]" value={newContact.location} onChange={e => setNewContact({ ...newContact, location: e.target.value })} />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-[var(--color-muted)] uppercase">Category</label>
                                    <select className="w-full bg-[var(--color-bg)] border border-[var(--color-bord)] rounded p-2 text-[var(--color-text)] outline-none focus:border-[var(--color-primary)]" value={newContact.category} onChange={e => setNewContact({ ...newContact, category: e.target.value })}>
                                        <option value="Engineering">Engineering</option>
                                        <option value="Support">Support</option>
                                        <option value="Sales">Sales</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                        <div className="px-6 py-4 border-t border-[var(--color-bord)] flex justify-end gap-2 bg-[var(--color-bg)]">
                            <button type="button" onClick={() => setIsAddModalOpen(false)} className="px-4 py-2 text-sm font-medium text-[var(--color-muted)] hover:text-[var(--color-text)]">Cancel</button>
                            <button type="submit" className="px-6 py-2 bg-[var(--color-primary)] hover:bg-blue-600 text-white rounded-md text-sm font-bold shadow-lg shadow-blue-500/20">Save Contact</button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
}
