export interface DeviceInfo {
    mac: string;
    name?: string | null;
    description?: string | null;
}

export interface ProblemInit {
    type?: string,
    title?: string,
    detail?: string,
    instance: string
}

export type Problem = ProblemInit & Record<string, any>;