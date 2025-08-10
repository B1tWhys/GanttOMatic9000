"use client";

import { useState } from "react";
import { GanttHeader } from "./GanttHeader";
import { GanttTimeline } from "./GanttTimeline";
import { mockProjects, mockTasks } from "../_data/mockData";

export function GanttChartMockup() {
	const [selectedProject, setSelectedProject] = useState(mockProjects[0]);
	const [viewMode, setViewMode] = useState<"day" | "week" | "month">("week");
	const [selectedTasks, setSelectedTasks] = useState<string[]>([]);

	return (
		<div className="flex flex-col h-screen bg-gray-900 text-white">
			<GanttHeader 
				project={selectedProject}
				viewMode={viewMode}
				onViewModeChange={setViewMode}
				projects={mockProjects}
				onProjectSelect={setSelectedProject}
			/>
			
			<div className="flex flex-1 overflow-hidden">
				<GanttTimeline 
					tasks={mockTasks}
					viewMode={viewMode}
					selectedTasks={selectedTasks}
					selectedProject={selectedProject}
					onTaskSelect={setSelectedTasks}
				/>
			</div>
		</div>
	);
}
