"use client";

import React, { useState } from 'react';
import { Search, Filter, Plus, Trash2, Edit2, ChevronLeft, ChevronRight, ChevronDown, ChevronUp } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

// Material Symbol 'open_in_new' icon
function OpenInNewIcon({ className }: { className?: string }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
            <path d="M19 19H5V5h7V3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z" />
        </svg>
    );
}

type Trainee = {
    id: string;
    name: string;
    email: string;
    phone: string;
    status: "Active" | "Inactive";
    avatar: string;
};

const TRAINEES_DATA: Trainee[] = [
    {
        id: "1",
        name: "Darlene Robertson",
        email: "alma.lawson@example.com",
        phone: "(252) 555-0126",
        status: "Active",
        avatar: "https://i.pravatar.cc/150?u=1",
    },
    {
        id: "2",
        name: "Annette Black",
        email: "bill.sanders@example.com",
        phone: "(252) 555-0126",
        status: "Inactive",
        avatar: "https://i.pravatar.cc/150?u=2",
    },
    {
        id: "3",
        name: "Ronald Richards",
        email: "weaver@example.com",
        phone: "(252) 555-0126",
        status: "Active",
        avatar: "https://i.pravatar.cc/150?u=3",
    },
    {
        id: "4",
        name: "Ralph Edwards",
        email: "simmons@example.com",
        phone: "(252) 555-0126",
        status: "Active",
        avatar: "https://i.pravatar.cc/150?u=4",
    },
    {
        id: "5",
        name: "Edward John",
        email: "lawson@example.com",
        phone: "(252) 555-0126",
        status: "Active",
        avatar: "https://i.pravatar.cc/150?u=5",
    },
    {
        id: "6",
        name: "Esther Howard",
        email: "roberts@example.com",
        phone: "(252) 555-0126",
        status: "Active",
        avatar: "https://i.pravatar.cc/150?u=6",
    },
    {
        id: "7",
        name: "Devon Lane",
        email: "tim.jennings@example.com",
        phone: "(252) 555-0126",
        status: "Inactive",
        avatar: "https://i.pravatar.cc/150?u=7",
    },
    {
        id: "8",
        name: "Albert Flores",
        email: "debra.holt@example.com",
        phone: "(252) 555-0126",
        status: "Active",
        avatar: "https://i.pravatar.cc/150?u=8",
    },
    {
        id: "9",
        name: "Courtney Henry",
        email: "felicia.reid@example.com",
        phone: "(252) 555-0126",
        status: "Inactive",
        avatar: "https://i.pravatar.cc/150?u=9",
    },
];

const ITEMS_PER_PAGE = 5;

export default function TraineesPage() {
    const { dict } = useLanguage();
    const [expandedRow, setExpandedRow] = useState<string | null>("5");
    const [selectedRows, setSelectedRows] = useState<string[]>(["3", "5"]);
    const [currentPage, setCurrentPage] = useState(1);

    const toggleRow = (id: string) => {
        if (expandedRow === id) {
            setExpandedRow(null);
        } else {
            setExpandedRow(id);
        }
    };

    const toggleSelection = (id: string) => {
        if (selectedRows.includes(id)) {
            setSelectedRows(selectedRows.filter((rowId) => rowId !== id));
        } else {
            setSelectedRows([...selectedRows, id]);
        }
    };

    // Pagination Logic
    const totalPages = Math.ceil(TRAINEES_DATA.length / ITEMS_PER_PAGE);
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const currentTrainees = TRAINEES_DATA.slice(startIndex, startIndex + ITEMS_PER_PAGE);

    const goToNextPage = () => {
        if (currentPage < totalPages) setCurrentPage(prev => prev + 1);
    };

    const goToPrevPage = () => {
        if (currentPage > 1) setCurrentPage(prev => prev - 1);
    };

    return (
        <div className="p-8">
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">ERNAM</h1>
                    <div className="text-sm text-gray-500 mt-1">
                        <span className="text-blue-500">{dict.header.title}</span>
                        <span className="mx-2">&gt;</span>
                        <span>{dict.trainee_list.title}</span>
                    </div>
                </div>
            </div>

            {/* Controls */}
            <div className="bg-white p-4 rounded-t-xl border-b border-gray-100 flex justify-between items-center">
                <div className="flex items-center gap-4 flex-1">
                    <div className="relative w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                            type="text"
                            placeholder={dict.trainee_list.search_placeholder}
                            className="w-full pl-10 pr-4 py-2 bg-gray-50 border-none rounded-lg text-sm focus:ring-1 focus:ring-blue-500 outline-none"
                        />
                    </div>
                    <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-400">
                        <Filter className="w-4 h-4" />
                    </button>
                    {selectedRows.length > 0 && (
                        <div className="flex items-center gap-2 text-sm text-blue-600 bg-blue-50 px-3 py-1.5 rounded-lg">
                            <div className="bg-blue-600 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-sm">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <span className="font-medium">{selectedRows.length} {dict.trainee_list.selected}</span>
                        </div>
                    )}
                </div>

            </div>

            {/* Table */}
            <div className="bg-white rounded-b-xl shadow-sm overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="border-b border-gray-100 text-xs font-semibold text-gray-500 uppercase">
                            <th className="p-4 w-12">
                                <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                            </th>
                            <th className="p-4">{dict.trainee_list.headers.name}</th>
                            <th className="p-4">{dict.trainee_list.headers.status}</th>
                            <th className="p-4">{dict.trainee_list.headers.email}</th>
                            <th className="p-4">{dict.trainee_list.headers.phone}</th>
                            <th className="p-4 text-center">{dict.trainee_list.headers.edit}</th>
                        </tr>
                    </thead>
                    <tbody className="text-sm">
                        {currentTrainees.map((trainee) => (
                            <React.Fragment key={trainee.id}>
                                <tr
                                    className={`border-b border-gray-50 hover:bg-gray-50/50 transition-colors ${expandedRow === trainee.id ? 'bg-blue-50/10 border-blue-100' : ''} ${selectedRows.includes(trainee.id) ? 'bg-blue-50/30' : ''}`}
                                >
                                    <td className="p-4">
                                        <input
                                            type="checkbox"
                                            checked={selectedRows.includes(trainee.id)}
                                            onChange={() => toggleSelection(trainee.id)}
                                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                        />
                                    </td>
                                    <td className="p-4">
                                        <div className="flex items-center gap-3 cursor-pointer" onClick={() => toggleRow(trainee.id)}>
                                            <img src={trainee.avatar} alt="" className="w-8 h-8 rounded-full object-cover" />
                                            <span className="font-medium text-gray-900">{trainee.name}</span>
                                            {expandedRow === trainee.id ? (
                                                <div className="ml-auto text-gray-400">
                                                    <ChevronUp className="h-4 w-4" />
                                                </div>
                                            ) : (
                                                <div className="ml-auto text-gray-400 opacity-0 group-hover:opacity-100">
                                                    <ChevronDown className="h-4 w-4" />
                                                </div>
                                            )}
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${trainee.status === 'Active'
                                            ? 'bg-emerald-100 text-emerald-600'
                                            : 'bg-gray-100 text-gray-500'
                                            }`}>
                                            {trainee.status === 'Active' ? dict.common.active : dict.common.inactive}
                                        </span>
                                    </td>
                                    <td className="p-4 text-gray-600">{trainee.email}</td>
                                    <td className="p-4 text-gray-600">{trainee.phone}</td>
                                    <td className="p-4">
                                        <div className="flex items-center justify-center gap-2">
                                            <button className="p-1.5 hover:bg-gray-100 rounded text-gray-400 hover:text-blue-600">
                                                <Edit2 className="w-4 h-4" />
                                            </button>
                                            <button className="p-1.5 hover:bg-gray-100 rounded text-gray-400 hover:text-red-500">
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                                {expandedRow === trainee.id && (
                                    <tr className="bg-white border-b-2 border-blue-500">
                                        <td colSpan={6} className="p-0">
                                            <div className="px-10 py-6 bg-gray-50/50 flex gap-8 items-center">
                                                {/* Performance */}
                                                <button className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors group">
                                                    <span className="font-medium text-sm">{dict.trainee_list.actions.performance}</span>
                                                    <OpenInNewIcon className="w-4 h-4 text-gray-400 group-hover:text-blue-600" />
                                                </button>

                                                {/* Messages */}
                                                <button className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors group">
                                                    <span className="font-medium text-sm">{dict.trainee_list.actions.messages}</span>
                                                    <OpenInNewIcon className="w-4 h-4 text-gray-400 group-hover:text-blue-600" />
                                                </button>

                                                {/* Grades */}
                                                <button className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors group">
                                                    <span className="font-medium text-sm">{dict.trainee_list.actions.grades}</span>
                                                    <OpenInNewIcon className="w-4 h-4 text-gray-400 group-hover:text-blue-600" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </React.Fragment>
                        ))}
                    </tbody>
                </table>

                {/* Pagination */}
                <div className="p-4 border-t border-gray-100 flex justify-end items-center gap-4 text-xs text-gray-500">
                    <span>{startIndex + 1} - {Math.min(startIndex + ITEMS_PER_PAGE, TRAINEES_DATA.length)} of {TRAINEES_DATA.length}</span>
                    <div className="flex gap-1">
                        <button
                            onClick={goToPrevPage}
                            disabled={currentPage === 1}
                            className="p-1 hover:bg-gray-100 rounded text-gray-400 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                            onClick={goToNextPage}
                            disabled={currentPage === totalPages}
                            className="p-1 hover:bg-gray-100 rounded text-gray-400 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <ChevronRight className="w-4 h-4" />
                        </button>
                    </div>
                    <button className="w-8 h-8 flex items-center justify-center bg-white rounded-full shadow-md text-emerald-500 hover:bg-gray-50">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    );
}
