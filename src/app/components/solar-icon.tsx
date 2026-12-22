// Solar icons by 480 Design, via Iconify, CC BY 4.0.
const paths = {
  down: <path strokeLinecap="round" strokeLinejoin="round" d="M12 4L12 20M6 14L12 20L18 14"/>,
  up: <path strokeLinecap="round" strokeLinejoin="round" d="M12 20L12 4M6 10L12 4L18 10"/>,
  right: <path strokeLinecap="round" strokeLinejoin="round" d="M4 12H20M14 18L20 12L14 6"/>,
  external: <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M18 15V6H9"/>,
  download: <g strokeLinecap="round"><path d="M17 9.00195C19.175 9.01406 20.3529 9.11051 21.1213 9.8789C22 10.7576 22 12.1718 22 15.0002V16.0002C22 18.8286 22 20.2429 21.1213 21.1215C20.2426 22.0002 18.8284 22.0002 16 22.0002H16H8C5.17157 22.0002 3.75736 22.0002 2.87868 21.1215C2 20.2429 2 18.8286 2 16.0002V15.0002C2 12.1718 2 10.7576 2.87868 9.87889C3.64706 9.11051 4.82497 9.01406 7 9.00195"/><path strokeLinejoin="round" d="M12 2L12 15M15 11.5L12 15L9 11.5"/></g>,
  plus: <g strokeLinecap="round"><path d="M12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2C16.714 2 19.0711 2 20.5355 3.46447C22 4.92893 22 7.28595 22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22Z"/><path d="M15 12L12 12M12 12L9 12M12 12L12 9M12 12L12 15"/></g>,
};

export function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
}
