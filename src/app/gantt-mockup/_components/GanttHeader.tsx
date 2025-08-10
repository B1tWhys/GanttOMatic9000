import type { Project, ViewMode } from "../_types/types";

interface GanttHeaderProps {
	project: Project;
	viewMode: ViewMode;
	onViewModeChange: (mode: ViewMode) => void;
	projects: Project[];
	onProjectSelect: (project: Project) => void;
}

export function GanttHeader({ project, viewMode, onViewModeChange, projects, onProjectSelect }: GanttHeaderProps) {
	return (
		<header className="bg-gray-800 border-b border-gray-700 px-6 py-4">
			<div className="flex items-center justify-between">
				<div className="flex items-center space-x-6">
					<div>
						<h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
							GanttOMatic9000
						</h1>
						<p className="text-gray-400 text-sm">Project Management Dashboard</p>
					</div>
					
					<div className="border-l border-gray-600 pl-6">
						<label className="block text-sm font-medium text-gray-300 mb-1">
							Project
						</label>
						<select
							value={project.id}
							onChange={(e) => {
								const selectedProject = projects.find(p => p.id === e.target.value);
								if (selectedProject) onProjectSelect(selectedProject);
							}}
							className="bg-transparent text-xl font-semibold border-none focus:ring-0 focus:outline-none text-white"
						>
							{projects.map((p) => (
								<option key={p.id} value={p.id} className="bg-gray-800 text-white">
									{p.name}
								</option>
							))}
						</select>
						<p className="text-gray-400 text-sm">
							{project.startDate} - {project.endDate}
						</p>
					</div>
				</div>

				<div className="flex items-center space-x-4">
					{/* View Mode Controls */}
					<div className="flex bg-gray-700 rounded-lg p-1">
						{(["day", "week", "month"] as const).map((mode) => (
							<button
								key={mode}
								onClick={() => onViewModeChange(mode)}
								className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
									viewMode === mode
										? "bg-purple-600 text-white"
										: "text-gray-300 hover:text-white hover:bg-gray-600"
								}`}
							>
								{mode.charAt(0).toUpperCase() + mode.slice(1)}
							</button>
						))}
					</div>

					{/* Action Buttons */}
					<button className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg font-medium transition-colors">
						<i className="fas fa-plus mr-2"></i>
						Add Task
					</button>
					<button className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-lg font-medium transition-colors">
						<i className="fas fa-download mr-2"></i>
						Export
					</button>
					<button className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-lg font-medium transition-colors">
						<i className="fas fa-cog mr-2"></i>
						Settings
					</button>
				</div>
			</div>
		</header>
	);
}
