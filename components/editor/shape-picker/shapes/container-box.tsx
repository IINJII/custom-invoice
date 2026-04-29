interface ContainerBoxProps {
  position?: {
    x?: number;
    y?: number;
  };
  size?: {
    height?: number;
    width?: number;
  };
}

export const ContainerBox = (props: ContainerBoxProps) => {
  const { position, size } = props;
  const { x = 50, y = 50 } = position ?? {};
  const { height = 20, width = 70 } = size ?? {};

  return (
    <div
      // className="border-black absolute"
      className="w-full h-full overflow-hidden"
      // style={{ height, width, top: y, left: x }}
    ></div>
  );
};
