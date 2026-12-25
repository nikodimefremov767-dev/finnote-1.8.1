// Tapered arc: thin pointed tail at 12 o'clock, widening clockwise to a
// moderate rounded tip (~170° sweep), rendered as a smooth filled outline.
const TAPERED_ARC_PATH =
  'M24.00 5.00L25.18 4.94L26.36 4.98L27.55 5.09L28.72 5.28L29.89 5.55L31.04 5.89L32.17 6.31L33.28 6.80L34.35 7.35L35.39 7.98L36.40 8.67L37.36 9.42L38.27 10.24L39.13 11.11L39.94 12.04L40.70 13.02L41.39 14.05L42.01 15.12L42.58 16.23L43.07 17.37L43.49 18.55L43.84 19.75L44.11 20.98L44.31 22.22L44.43 23.48L44.47 24.74L44.43 26.01L44.32 27.28L44.12 28.54L43.85 29.79L43.50 31.02L43.07 32.23L42.57 33.41L41.99 34.56L41.34 35.68L40.63 36.76L39.84 37.79L38.99 38.78L38.08 39.71L37.11 40.58L36.09 41.40L35.01 42.15L33.89 42.84L32.73 43.45L31.53 44.00L30.29 44.47L29.02 44.86L27.73 45.17A2.50 2.50 0 0 1 26.87 40.25L27.87 40.08L28.87 39.86L29.86 39.57L30.83 39.22L31.78 38.81L32.70 38.34L33.59 37.81L34.46 37.22L35.28 36.59L36.07 35.90L36.82 35.16L37.52 34.37L38.17 33.55L38.78 32.68L39.33 31.77L39.82 30.82L40.26 29.85L40.63 28.85L40.95 27.82L41.20 26.77L41.38 25.71L41.50 24.64L41.56 23.55L41.55 22.46L41.47 21.38L41.32 20.29L41.11 19.22L40.82 18.15L40.48 17.10L40.07 16.08L39.59 15.07L39.05 14.10L38.45 13.16L37.80 12.25L37.08 11.38L36.32 10.56L35.50 9.78L34.63 9.05L33.72 8.38L32.76 7.76L31.76 7.19L30.73 6.69L29.67 6.25L28.58 5.87L27.46 5.56L26.32 5.31L25.17 5.13L24.00 5.00Z';

export function SplashScreen({
  name,
  fading,
}: {
  name: string;
  fading: boolean;
}) {
  return (
    <div
      className={`splash-layer fixed inset-0 z-[70] bg-[#121214] ${fading ? 'splash-layer-fading' : ''}`}
      role="status"
      aria-label="Загрузка FinNote"
    >
      <div className="flex min-h-screen items-center justify-center px-6">
        <div className="flex flex-col items-center">
          <p className="splash-title text-center text-[30px] font-semibold leading-tight tracking-tight text-white">
            Здравствуйте, <span className="text-[#FFDD2D]">{name}</span>!
          </p>
          <svg
            className="splash-loader mt-7 h-11 w-11 text-[#FFDD2D]"
            viewBox="0 0 48 48"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="24" cy="24" r="19" stroke="currentColor" strokeOpacity="0.14" strokeWidth="1.5" />
            <path d={TAPERED_ARC_PATH} fill="currentColor" fillRule="evenodd" />
          </svg>
        </div>
      </div>
    </div>
  );
}
