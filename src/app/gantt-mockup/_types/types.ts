export type ViewMode = 'day' | 'week' | 'month';

export interface Project {
	id: string;
	name: string;
	startDate: string;
	endDate: string;
	description?: string;
	status: 'active' | 'completed' | 'on-hold' | 'cancelled';
}

export interface Task {
	id: string;
	name: string;
	projectId: string;
	assignee: string;
	startDate: string;
	endDate: string;
	status: 'not-started' | 'in-progress' | 'completed' | 'delayed' | 'overdue';
	progress: number;
	priority: 'low' | 'medium' | 'high' | 'critical';
	dependencies?: string[];
	description?: string;
}
