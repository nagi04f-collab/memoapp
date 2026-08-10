import {Text, View} from 'react-native';

type MemoCardSettings = {
    title: string;
    content: string;
    createdAt: string;
}

export function MemoCard({
    title,
    content,
    createdAt
}: MemoCardSettings) {
    return (
        <View style={{
            backgroundColor: '#ffffff',
            borderRadius: 12,
            padding: 16,
            marginHorizontal: 16,
            marginTop: 12,
        }}>
            <Text style={{ fontSize: 18, fontWeight: 'bold' }}>{title}</Text>
            <Text style={{ fontSize: 16, marginTop: 8 }}>{content}</Text>
            <Text style={{ fontSize: 12, marginTop: 8, color: '#888' }}>{createdAt}</Text>
        </View>
    );
}