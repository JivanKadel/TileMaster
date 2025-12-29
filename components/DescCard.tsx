import React from "react";
import { View, Text, StyleSheet, ViewStyle } from "react-native";

interface DescCardProps {
  children: React.ReactNode;
  title: string;
  containerStyle?: ViewStyle;
}

const DescCard: React.FC<DescCardProps> = ({
  children,
  title,
  containerStyle,
}) => {
  return (
    <View style={[styles.container, containerStyle]}>
      <View>{children}</View>
      <View>
        <Text style={styles.title}>{title}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "column",
    gap: 8,
    padding: 16,
    backgroundColor: "#1c1f27",
    borderRadius: 8,
    alignItems: "center",
  },
  iconContainer: {
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
    color: "#ddd",
  },
  description: {
    fontSize: 14,
    color: "#aaa",
  },
});

export default DescCard;
