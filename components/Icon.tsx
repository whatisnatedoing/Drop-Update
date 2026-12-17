const PATHS = {
  camera: <><path d="M3 8h4l2-3h6l2 3h4v11H3z" /><circle cx="12" cy="13" r="3.500" /></>,
  pin: <><path d="M12 21s7-5.600 7-11.500a7 7 0 1 0-14 0C5 15.400 12 21 12 21z" /><circle cx="12" cy="9.500" r="2.500" /></>,
  map: <path d="M3 11 21 3l-8 18-2-8z" />,
  bell: <><path d="M6 17V11a6 6 0 1 1 12 0v6l1.500 2h-15z" /><path d="M10 21h4" /></>,
  share: <><path d="M12 15V4" /><path d="m8 8 4-4 4 4" /><path d="M5 13v6h14v-6" /></>,
};

export default function Icon({ name, size = 20 }: { name: keyof typeof PATHS; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {PATHS[name]}
    </svg>
  );
}
