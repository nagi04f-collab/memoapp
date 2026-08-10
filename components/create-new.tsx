import { Pressable, Text } from "react-native";

export function CreateButton() {
  return (
    <Pressable
      onPress={() => {
        console.log("Create New button pressed");
      }}
      style={{
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: '#F6D2E3',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Text
        style={{
          color: '#D21D3A',
          textAlign: 'center',
        }}
      >
        Create New
      </Text>
    </Pressable>
)}
