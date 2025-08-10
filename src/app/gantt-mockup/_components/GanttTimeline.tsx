import type { Task, ViewMode, Project } from "../_types/types";

interface GanttTimelineProps {
	tasks: Task[];
	viewMode: ViewMode;
	selectedTasks: string[];
	selectedProject: Project;
	onTaskSelect: (taskIds: string[]) => void;
}

export function GanttTimeline({ tasks, viewMode, selectedTasks, selectedProject, onTaskSelect }: GanttTimelineProps) {
	const timelineData = generateTimelineData(viewMode);
	const rowHeight = 60;
	const projectTasks = tasks.filter(task => task.projectId === selectedProject.id);

	return (
		<div className="flex-1 overflow-auto bg-gray-900">
			{/* Project Stats */}
			<div className="bg-gray-800 border-b border-gray-700 p-4">
				<div className="flex items-center justify-between">
					<h3 className="text-lg font-semibold text-white">Project Overview</h3>
					<div className="flex space-x-6 text-sm">
						<div className="flex items-center space-x-2">
							<span className="text-gray-400">Total Tasks:</span>
							<span className="text-white font-medium">{projectTasks.length}</span>
						</div>
						<div className="flex items-center space-x-2">
							<span className="text-gray-400">Completed:</span>
							<span className="text-green-400 font-medium">
								{projectTasks.filter(t => t.status === 'completed').length}
							</span>
						</div>
						<div className="flex items-center space-x-2">
							<span className="text-gray-400">In Progress:</span>
							<span className="text-blue-400 font-medium">
								{projectTasks.filter(t => t.status === 'in-progress').length}
							</span>
						</div>
						<div className="flex items-center space-x-2">
							<span className="text-gray-400">Delayed:</span>
							<span className="text-yellow-400 font-medium">
								{projectTasks.filter(t => t.status === 'delayed').length}
							</span>
						</div>
					</div>
				</div>
			</div>

			{/* Timeline Header */}
			<div className="sticky top-0 z-10 bg-gray-800 border-b border-gray-700">
				<div className="grid" style={{ gridTemplateColumns: `300px repeat(${timelineData.length}, 1fr)` }}>
					{/* Task name column header */}
					<div className="p-3 border-r border-gray-600">
						<div className="text-sm font-medium text-gray-300">Task</div>
					</div>
					
					{/* Timeline dates */}
					{timelineData.map((date, index) => (
						<div key={index} className="border-r border-gray-600 p-2 text-center">
							<div className="text-sm font-medium text-gray-300">
								{date.label}
							</div>
							<div className="text-xs text-gray-500">
								{date.subLabel}
							</div>
						</div>
					))}
				</div>
			</div>

			{/* Timeline Content */}
			<div className="relative">
				{/* Grid lines */}
				<div className="absolute inset-0">
					<div className="grid" style={{ gridTemplateColumns: `300px repeat(${timelineData.length}, 1fr)` }}>
						{timelineData.map((_, index) => (
							<div key={index} className="border-r border-gray-700"></div>
						))}
					</div>
				</div>

				{/* Task rows */}
				{projectTasks.map((task, taskIndex) => (
					<TaskRow
						key={task.id}
						task={task}
						timelineData={timelineData}
						rowHeight={rowHeight}
						rowIndex={taskIndex}
						isSelected={selectedTasks.includes(task.id)}
						onToggle={() => {
							const newSelection = selectedTasks.includes(task.id)
								? selectedTasks.filter(id => id !== task.id)
								: [...selectedTasks, task.id];
							onTaskSelect(newSelection);
						}}
					/>
				))}
			</div>
		</div>
	);
}

interface TaskRowProps {
	task: Task;
	timelineData: TimelineData[];
	rowHeight: number;
	rowIndex: number;
	isSelected: boolean;
	onToggle: () => void;
}

function TaskRow({ task, timelineData, rowHeight, rowIndex, isSelected, onToggle }: TaskRowProps) {
	const startDate = new Date(task.startDate);
	const endDate = new Date(task.endDate);
	
	// Calculate position and width based on dates
	const startIndex = timelineData.findIndex(date => 
		new Date(date.date) >= startDate
	);
	const endIndex = timelineData.findIndex(date => 
		new Date(date.date) > endDate
	);
	
	// Calculate position relative to the timeline columns (excluding the task name column)
	const timelineColumns = timelineData.length;
	const left = startIndex >= 0 ? `${((startIndex + 1) / (timelineColumns + 1)) * 100}%` : '0%';
	const width = startIndex >= 0 && endIndex >= 0 
		? `${((endIndex - startIndex) / (timelineColumns + 1)) * 100}%`
		: '100%';

	const getTaskColor = (status: string) => {
		switch (status) {
			case 'completed': return 'from-green-500 to-green-600';
			case 'in-progress': return 'from-blue-500 to-blue-600';
			case 'delayed': return 'from-yellow-500 to-yellow-600';
			case 'overdue': return 'from-red-500 to-red-600';
			default: return 'from-purple-500 to-purple-600';
		}
	};

	return (
		<div 
			className="grid border-b border-gray-700"
			style={{ 
				height: rowHeight,
				gridTemplateColumns: `300px repeat(${timelineData.length}, 1fr)`
			}}
		>
			{/* Task name column */}
			<div 
				className={`p-3 border-r border-gray-700 flex items-center cursor-pointer transition-colors ${
					isSelected ? 'bg-purple-600/20' : 'hover:bg-gray-700'
				}`}
				onClick={onToggle}
			>
				<div className="flex items-center space-x-3">
					<div className={`w-3 h-3 rounded-full ${getTaskColor(task.status)}`}></div>
					<div>
						<div className="font-medium text-sm text-white">{task.name}</div>
						<div className="text-xs text-gray-400">{task.assignee}</div>
					</div>
				</div>
				{isSelected && (
					<div className="ml-auto">
						<div className="w-2 h-2 bg-purple-400 rounded-full"></div>
					</div>
				)}
			</div>

			{/* Timeline columns */}
			{timelineData.map((_, index) => (
				<div key={index} className="border-r border-gray-700 relative">
					{/* Task bar overlay */}
					{index >= startIndex && index < endIndex && (
						<div
							className={`absolute top-2 bottom-2 rounded-lg bg-gradient-to-r ${getTaskColor(task.status)} 
								${isSelected ? 'ring-2 ring-purple-400 ring-offset-2 ring-offset-gray-900' : ''}
								cursor-pointer transition-all hover:scale-y-110`}
							style={{
								left: '2px',
								right: '2px',
								zIndex: isSelected ? 10 : 1
							}}
							title={`${task.name} (${task.progress}%)`}
						>
							<div className="flex items-center justify-between px-2 py-1 h-full">
								<span className="text-white text-xs font-medium truncate">
									{task.name}
								</span>
								<span className="text-white text-xs bg-black/20 px-1 py-0.5 rounded">
									{task.progress}%
								</span>
							</div>
						</div>
					)}

					{/* Progress indicator */}
					{index >= startIndex && index < endIndex && task.progress > 0 && (
						<div
							className="absolute top-2 bottom-2 bg-white/30 rounded-l-lg"
							style={{
								left: '2px',
								width: `${(task.progress / 100) * 100}%`,
								zIndex: 2
							}}
						></div>
					)}
				</div>
			))}
		</div>
	);
}

interface TimelineData {
	date: string;
	label: string;
	subLabel: string;
}

function generateTimelineData(viewMode: ViewMode): TimelineData[] {
	const data: TimelineData[] = [];
	
	// Use a fixed start date that covers our mock data (January 2024)
	const startDate = new Date('2024-01-01');
	
	switch (viewMode) {
		case 'day':
			// Show 90 days starting from January 1, 2024
			for (let i = 0; i < 90; i++) {
				const date = new Date(startDate);
				date.setDate(startDate.getDate() + i);
				data.push({
					date: date.toISOString(),
					label: date.getDate().toString(),
					subLabel: date.toLocaleDateString('en-US', { weekday: 'short' })
				});
			}
			break;
			
		case 'week':
			// Show 20 weeks starting from January 1, 2024
			for (let i = 0; i < 20; i++) {
				const date = new Date(startDate);
				date.setDate(startDate.getDate() + (i * 7));
				const weekStart = new Date(date);
				weekStart.setDate(date.getDate() - date.getDay());
				
				data.push({
					date: weekStart.toISOString(),
					label: `Week ${i + 1}`,
					subLabel: `${weekStart.getMonth() + 1}/${weekStart.getDate()}`
				});
			}
			break;
			
		case 'month':
			// Show 12 months starting from January 2024
			for (let i = 0; i < 12; i++) {
				const date = new Date(startDate);
				date.setMonth(startDate.getMonth() + i);
				data.push({
					date: date.toISOString(),
					label: date.toLocaleDateString('en-US', { month: 'short' }),
					subLabel: date.getFullYear().toString()
				});
			}
			break;
	}
	
	return data;
}
