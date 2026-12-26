type TStreetViewProps = {
  // Which quarter of the street, from the left. The four join into one view.
  part: 0 | 1 | 2 | 3;
};

const partWidth = 275.5;
const ground = 124;

// Left edge and height of every house along the street.
const houses = [
  [0, 70],
  [64, 104],
  [118, 56],
  [214, 88],
  [262, 120],
  [320, 72],
  [408, 96],
  [470, 60],
  [556, 112],
  [604, 78],
  [690, 100],
  [742, 64],
  [820, 116],
  [872, 84],
  [958, 104],
  [1010, 70],
  [1060, 96],
];

const trees = [222, 500, 762, 1050];

// The houses and trees behind the banner's road, in a darker pink.
export function StreetView(props: TStreetViewProps) {
  const { part } = props;
  const left = part * partWidth;
  const tree = trees[part];

  return (
    <svg
      viewBox={`${left} 0 ${partWidth} ${ground}`}
      aria-hidden="true"
      className="absolute inset-x-0 bottom-0 h-auto w-full"
    >
      {houses.map(([x, height], index) =>
        x + 56 > left && x < left + partWidth ? (
          <House key={x} x={x} height={height} width={index % 3 ? 48 : 56} />
        ) : null,
      )}
      <g className="fill-street-tree">
        <rect x={tree - 4} y={ground - 32} width="8" height="32" />
        <rect x={tree - 17} y={ground - 74} width="34" height="50" rx="15" />
      </g>
    </svg>
  );
}

function House(props: { x: number; height: number; width: number }) {
  const { x, height, width } = props;
  const top = ground - height;
  // Windows stop above the ground floor.
  const floors = [0, 1, 2].filter((floor) => height - 18 - floor * 26 > 24);

  return (
    <g>
      <rect x={x} y={top} width={width} height={height} className="fill-street-house" />
      <g className="fill-primary">
        {floors.map((floor) =>
          [10, 28].map((side) => (
            <rect
              key={`${floor}-${side}`}
              x={x + side}
              y={top + 14 + floor * 26}
              width="9"
              height="12"
            />
          )),
        )}
      </g>
    </g>
  );
}
