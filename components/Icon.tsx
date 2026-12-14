const PATHS = {
  pin: <><path d="M12 21s7-5.600 7-11.500a7 7 0 1 0-14 0C5 15.400 12 21 12 21z" /><circle cx="12" cy="9.500" r="2.500" /></>,
  map: <path d="M3 11 21 3l-8 18-2-8z" />,
  send: <path d="M4 20l1.300-4A8.500 8.500 0 1 1 8 18.700z" />,
  camera: <><path d="M3 8h4l2-3h6l2 3h4v11H3z" /><circle cx="12" cy="13" r="3.500" /></>,
};

export default function Icon({ name }: { name: keyof typeof PATHS }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true">{PATHS[name]}</svg>;
}
