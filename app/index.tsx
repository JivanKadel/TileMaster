import { useTheme } from "@/theme";
import {
  Text,
  View,
  StatusBar,
  Dimensions,
  ScrollView,
  Pressable,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import ImageTile from "@/components/ImageTile";

import Image1 from "../assets/images/example/image_part_001.png";
import Image2 from "../assets/images/example/image_part_002.png";
import Image3 from "../assets/images/example/image_part_003.png";
import Image4 from "../assets/images/example/image_part_004.png";
import Image5 from "../assets/images/example/image_part_005.png";
import Image6 from "../assets/images/example/image_part_006.png";
import Image7 from "../assets/images/example/image_part_007.png";
import Image8 from "../assets/images/example/image_part_008.png";
import Image9 from "../assets/images/example/image_part_009.png";

import DescCard from "@/components/DescCard";
import Ionicons from "@expo/vector-icons/Ionicons";

const allImages = [
  Image1,
  Image2,
  Image3,
  Image4,
  Image5,
  Image6,
  Image7,
  Image8,
  Image9,
];

export default function Index() {
  const { width } = Dimensions.get("screen");
  const theme = useTheme();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#101622" }}>
      <StatusBar />

      <ScrollView>
        <View
          style={{
            flex: 1,
            backgroundColor: "#101622",
            paddingBottom: 32,
          }}
        >
          <Text
            style={{
              color: theme.text,
              fontSize: 32,
              textAlign: "center",
              fontWeight: "bold",
              marginBottom: 20,
              marginTop: 20,
            }}
          >
            TileMaster
          </Text>
          <View
            style={{
              width: "100%",
              flexDirection: "row", // Arrange horizontally
              flexWrap: "wrap", // Wrap to next row
              gap: 3,
              justifyContent: "center",
              position: "relative",
            }}
          >
            {allImages.map((img, index) => (
              <ImageTile key={index} image={img} size={(width - 40) / 3} />
            ))}
          </View>
          <View>
            <Text
              style={{
                color: theme.text,
                fontSize: 16,
                fontWeight: "bold",
                textAlign: "center",
                marginTop: 20,
              }}
            >
              Piece It Together
            </Text>
          </View>
          <View
            style={{
              maxWidth: "80%",
              marginLeft: "auto",
              marginRight: "auto",
              marginTop: 8,
            }}
          >
            <Text
              style={{
                color: "#9da6b9",
                fontSize: 16,
                textAlign: "center",
              }}
            >
              Upload your image, solve the puzzle. Race against the clock to
              Score More!
            </Text>
          </View>
        </View>

        <View
          style={{
            width: "80%",
            marginLeft: "auto",
            marginRight: "auto",
            marginTop: 32,
            display: "flex",
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "stretch",
            gap: 16,
          }}
        >
          <Pressable>
            <DescCard
              title="Upload Image"
              containerStyle={{
                flex: 1,
              }}
            >
              <Ionicons name="image" size={32} color={"#5A7ACD"} />
            </DescCard>
          </Pressable>
          <Pressable>
            <DescCard
              title="Play with Grid"
              containerStyle={{
                flex: 1,
              }}
            >
              <Ionicons name="grid" size={32} color={"#5A7ACD"} />
            </DescCard>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
