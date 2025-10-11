declare const React: any;

declare namespace React {
  interface FormEvent<T = Element> {
    preventDefault(): void;
    target: T;
  }
  
  interface FormEvent {
    preventDefault(): void;
  }
}

declare module 'react' {
  export function useState<S>(initialState: S | (() => S)): [S, (value: S | ((prevState: S) => S)) => void];
  export function useEffect(effect: () => void | (() => void), deps?: any[]): void;
  export function useRef<T>(initialValue: T): { current: T };
  export const Fragment: any;
  export default React;
}

declare module 'react/jsx-runtime' {
  export const jsx: any;
  export const jsxs: any;
  export const Fragment: any;
}

declare module 'lucide-react' {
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

declare module 'sonner' {
  export const toast: {
    success: (message: string, options?: any) => void;
    error: (message: string, options?: any) => void;
    info: (message: string, options?: any) => void;
    warning: (message: string, options?: any) => void;
  };
}

declare module 'react-router-dom' {
  export const Link: any;
  export const useLocation: () => any;
  export const BrowserRouter: any;
  export const Routes: any;
  export const Route: any;
}
