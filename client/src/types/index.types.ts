/**
 * Common Components
 */
export interface ButtonProps {
  className?: string;
  children?: React.ReactNode;
}

export interface InputProps {
  className?: string;
}

export interface ProgressProps {
  className?: string;
  value?: number;
}

export interface ContainerProps {
  className?: string;
  children?: React.ReactNode;
}

export interface WrapperProps {
  className?: string;
  children?: React.ReactNode;
}

/**
 * Advanced Components
 */

export interface LoadingProps {
  className?: string;
}

export interface DashboardProps {
  className?: string;
  children?: React.ReactNode;
}
