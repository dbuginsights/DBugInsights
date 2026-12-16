declare module "vanta/dist/*" {
  export interface VantaEffect {
    destroy: () => void;
  }

  const createVantaEffect: (options: Record<string, unknown>) => VantaEffect;
  export default createVantaEffect;
}
