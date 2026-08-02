import { Text, View } from 'react-native';

type HomeHeaderSettings = {
    title: string;
}

export function HomeHeader({
    title = 'MemoApp'
}: HomeHeaderSettings) {
    return (
        <View style={{ backgroundColor: '#f8f8f8'}}>
            <Text style={{ textAlign: 'center', fontSize: 20, padding: 15 }}>{title}</Text>
        </View>
    );
}
