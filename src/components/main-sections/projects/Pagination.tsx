'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import ProjectsCard from "@/components/cards/projects-card";
import type { IProjectPreview } from "@/types/projects";

type PaginationProps = {
    projects: readonly IProjectPreview[];
};

const navigationButtonClasses = [
    "inline-flex h-10 w-10 items-center justify-center",
    "rounded-full border border-zinc-700/80",
    "bg-zinc-800/90 text-zinc-200",
    "shadow-md shadow-black/20",
    "transition-all duration-200",
    "enabled:hover:bg-zinc-700 enabled:active:bg-zinc-700",
    "enabled:hover:border-zinc-600 enabled:active:border-zinc-600",
    "disabled:opacity-55",
    "disabled:cursor-default",
    "cursor-pointer",
].join(" ");

export default function Pagination({ projects }: PaginationProps) {
    const [page, setPage] = useState(0);
    
    const totalPages = Math.ceil(projects.length / 3);
    if (totalPages === 0) return null;

    const currentPageIndex = Math.min(page, totalPages - 1);

    const startIndex = currentPageIndex * 3;
    const visibleProjects = projects.slice(startIndex, startIndex + 3);

    const handlePrevious = () => {
        setPage(Math.max(currentPageIndex -1, 0));
    };

    const handleNext = () => {
        setPage(Math.min(currentPageIndex + 1, totalPages - 1));
    }

    return (
        <>
            {/* Pagination Controls */}
            {totalPages > 1 && (
                <nav aria-label="Projects pagination" className="flex w-full justify-end gap-3 md:pe-6 pe-3 py-4">

                    <button type="button" onClick={handlePrevious} disabled={currentPageIndex === 0}  aria-label="Previous projects page" aria-controls="projects-list"  className={navigationButtonClasses}
                    >
                        <ChevronLeft size={28} aria-hidden="true" />
                    </button>

                    <button type="button" onClick={handleNext} disabled={currentPageIndex === totalPages - 1} aria-label="Next projects page" aria-controls="projects-list" className={navigationButtonClasses}
                    >
                        <ChevronRight size={28} aria-hidden="true" />
                    </button>
                </nav>
            )}
                    
            {/* Visible Projects */}
            <div key={currentPageIndex} id="projects-list" className="flex flex-col w-full min-h-144 transition-opacity duration-200 ease-out [@starting-style]:opacity-0">
                {visibleProjects.map((project) => (
                    <ProjectsCard
                        key={project.projectSlug}
                        {...project}
                    />
                ))}
            </div>

            {/* Page Indicators */}
            {totalPages > 1 && (
                <>
                    <div aria-hidden="true" className="mt-4 flex justify-center gap-2">
                        {Array.from({ length: totalPages  }, (_, index) => (
                            <span key={index} 
                                className={`h-1.5 rounded-full transition-[width] duration-200 ${index === currentPageIndex ? "bg-zinc-500 w-4.5" : "bg-zinc-700 w-1.5"}`}
                            />
                        ))}
                    </div>

                    <p className="sr-only" aria-live="polite" aria-atomic="true" >
                        Project page {currentPageIndex + 1} of {totalPages}
                    </p>
                </>
            )}
        </>
    );
};
