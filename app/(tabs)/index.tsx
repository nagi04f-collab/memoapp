import { View } from 'react-native';  

import { HomeHeader } from '@/components/home-header';
import { CreateButton } from '@/components/create-new';

export default function HomeScreen() {
  return (
    <View>
      <HomeHeader />
      <CreateButton />
    </View>
  );
}