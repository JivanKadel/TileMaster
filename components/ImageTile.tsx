import { Image, View } from "react-native";

export default function ImageTile({
  image,
  size,
}: {
  image: any;
  size: number;
}) {
  return (
    <View>
      <Image
        source={image}
        style={{
          width: size,
          height: size,
        }}
        height={size}
        width={size}
      />
    </View>
  );
}
