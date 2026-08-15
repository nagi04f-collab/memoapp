// import { useEffect, useState } from 'react';
import { FlatList, Text, View } from 'react-native';

import { CreateButton } from '@/components/create-new';
import { HomeHeader } from '@/components/home-header';
import { MemoCard } from '@/components/memo-card';
import { useGetDatabase } from '@/database/memo-repository';

export default function HomeScreen() {
  const memos =  useGetDatabase();
  
  return (
    <View>
      <HomeHeader title="" />
      <Text style ={{ 
        textAlign: 'left',
        fontSize: 18,
        fontWeight: 'bold',
        marginTop: 18,
        marginHorizontal: 16,
        color: '#F6D2E3',
       }}>最近のメモ</Text>
       <FlatList
        data={memos.sort((a, b) => b.created_at.localeCompare(a.created_at)).slice(0, 3)} 
        renderItem={({ item }) => (
          <MemoCard
            title={item.title}
            content={item.content}
            createdAt={item.created_at}
          />
        )}
        keyExtractor={(item) => item.id.toString()}
      />
      <CreateButton />
    </View>
  );
}