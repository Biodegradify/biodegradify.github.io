/// <reference types="vite/client" />
/// <reference types="react" />
/// <reference types="react-dom" />

declare module "*.jpg" {
  const src: string;
  export default src;
}

declare module "*.jpeg" {
  const src: string;
  export default src;
}

declare module "*.png" {
  const src: string;
  export default src;
}

declare module "*.gif" {
  const src: string;
  export default src;
}

declare module "*.svg" {
  const src: string;
  export default src;
}

declare module "*.webp" {
  const src: string;
  export default src;
}

// React JSX Runtime
declare module "react/jsx-runtime" {
  export const jsx: any;
  export const jsxs: any;
  export const Fragment: any;
}

// Lucide React
declare module "lucide-react" {
  export interface LucideProps {
    size?: string | number;
    color?: string;
    strokeWidth?: string | number;
    className?: string;
  }
  
  export const Mail: React.ComponentType<LucideProps>;
  export const MapPin: React.ComponentType<LucideProps>;
  export const Phone: React.ComponentType<LucideProps>;
  export const Send: React.ComponentType<LucideProps>;
  export const Users: React.ComponentType<LucideProps>;
  export const Award: React.ComponentType<LucideProps>;
  export const Heart: React.ComponentType<LucideProps>;
  export const Star: React.ComponentType<LucideProps>;
  export const ExternalLink: React.ComponentType<LucideProps>;
  export const Leaf: React.ComponentType<LucideProps>;
  export const Package: React.ComponentType<LucideProps>;
  export const Truck: React.ComponentType<LucideProps>;
  export const Sprout: React.ComponentType<LucideProps>;
  export const Target: React.ComponentType<LucideProps>;
  export const Recycle: React.ComponentType<LucideProps>;
  export const ArrowRight: React.ComponentType<LucideProps>;
  export const Menu: React.ComponentType<LucideProps>;
  export const X: React.ComponentType<LucideProps>;
  export const Github: React.ComponentType<LucideProps>;
  export const Linkedin: React.ComponentType<LucideProps>;
  export const Quote: React.ComponentType<LucideProps>;
  export const Store: React.ComponentType<LucideProps>;
  export const Trash2: React.ComponentType<LucideProps>;
}

// Sonner
declare module "sonner" {
  export const toast: {
    success: (message: string, options?: any) => void;
    error: (message: string, options?: any) => void;
    info: (message: string, options?: any) => void;
    warning: (message: string, options?: any) => void;
  };
}
