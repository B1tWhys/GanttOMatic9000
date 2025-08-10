import type { Project, Task } from "../_types/types";

export const mockProjects: Project[] = [
	{
		id: "proj-1",
		name: "Website Redesign",
		startDate: "2024-01-15",
		endDate: "2024-04-30",
		description: "Complete redesign of company website with modern UI/UX",
		status: "active"
	},
	{
		id: "proj-2",
		name: "Mobile App Development",
		startDate: "2024-02-01",
		endDate: "2024-07-31",
		description: "Native mobile app for iOS and Android platforms",
		status: "active"
	},
	{
		id: "proj-3",
		name: "Database Migration",
		startDate: "2024-01-01",
		endDate: "2024-03-31",
		description: "Migrate legacy database to modern cloud infrastructure",
		status: "completed"
	}
];

export const mockTasks: Task[] = [
	// Website Redesign Tasks
	{
		id: "task-1",
		name: "Design System Creation",
		projectId: "proj-1",
		assignee: "Sarah Chen",
		startDate: "2024-01-15",
		endDate: "2024-02-15",
		status: "completed",
		progress: 100,
		priority: "high"
	},
	{
		id: "task-2",
		name: "Homepage Wireframes",
		projectId: "proj-1",
		assignee: "Mike Johnson",
		startDate: "2024-01-20",
		endDate: "2024-02-10",
		status: "completed",
		progress: 100,
		priority: "high"
	},
	{
		id: "task-3",
		name: "Frontend Development",
		projectId: "proj-1",
		assignee: "Alex Rodriguez",
		startDate: "2024-02-01",
		endDate: "2024-03-31",
		status: "in-progress",
		progress: 65,
		priority: "high"
	},
	{
		id: "task-4",
		name: "Backend API Development",
		projectId: "proj-1",
		assignee: "David Kim",
		startDate: "2024-02-15",
		endDate: "2024-04-15",
		status: "in-progress",
		progress: 40,
		priority: "high"
	},
	{
		id: "task-5",
		name: "Content Migration",
		projectId: "proj-1",
		assignee: "Lisa Wang",
		startDate: "2024-03-01",
		endDate: "2024-04-15",
		status: "not-started",
		progress: 0,
		priority: "medium"
	},
	{
		id: "task-6",
		name: "Testing & QA",
		projectId: "proj-1",
		assignee: "Tom Wilson",
		startDate: "2024-04-01",
		endDate: "2024-04-30",
		status: "not-started",
		progress: 0,
		priority: "high"
	},

	// Mobile App Development Tasks
	{
		id: "task-7",
		name: "App Architecture Design",
		projectId: "proj-2",
		assignee: "Emma Davis",
		startDate: "2024-02-01",
		endDate: "2024-03-01",
		status: "completed",
		progress: 100,
		priority: "high"
	},
	{
		id: "task-8",
		name: "iOS Development",
		projectId: "proj-2",
		assignee: "James Lee",
		startDate: "2024-03-01",
		endDate: "2024-06-30",
		status: "in-progress",
		progress: 25,
		priority: "high"
	},
	{
		id: "task-9",
		name: "Android Development",
		projectId: "proj-2",
		assignee: "Maria Garcia",
		startDate: "2024-03-15",
		endDate: "2024-07-15",
		status: "in-progress",
		progress: 15,
		priority: "high"
	},
	{
		id: "task-10",
		name: "Backend Services",
		projectId: "proj-2",
		assignee: "Chris Brown",
		startDate: "2024-02-15",
		endDate: "2024-05-31",
		status: "in-progress",
		progress: 35,
		priority: "high"
	},
	{
		id: "task-11",
		name: "User Testing",
		projectId: "proj-2",
		assignee: "Rachel Green",
		startDate: "2024-06-01",
		endDate: "2024-07-31",
		status: "not-started",
		progress: 0,
		priority: "medium"
	},

	// Database Migration Tasks
	{
		id: "task-12",
		name: "Legacy System Analysis",
		projectId: "proj-3",
		assignee: "Kevin Zhang",
		startDate: "2024-01-01",
		endDate: "2024-01-31",
		status: "completed",
		progress: 100,
		priority: "high"
	},
	{
		id: "task-13",
		name: "Migration Planning",
		projectId: "proj-3",
		assignee: "Amanda White",
		startDate: "2024-01-15",
		endDate: "2024-02-15",
		status: "completed",
		progress: 100,
		priority: "high"
	},
	{
		id: "task-14",
		name: "Data Migration",
		projectId: "proj-3",
		assignee: "Robert Taylor",
		startDate: "2024-02-01",
		endDate: "2024-03-15",
		status: "completed",
		progress: 100,
		priority: "critical"
	},
	{
		id: "task-15",
		name: "Testing & Validation",
		projectId: "proj-3",
		assignee: "Jennifer Adams",
		startDate: "2024-03-01",
		endDate: "2024-03-31",
		status: "completed",
		progress: 100,
		priority: "high"
	}
];
