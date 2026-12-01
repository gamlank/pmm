import { View, Text, Button, TextInput } from 'react-native';
import { createAsyncStorage } from '@react-native-async-storage/async-storage';
import React, { useEffect, useState } from 'react';

const dataarray = [
  {
    id: 1,
    name: 'John',
    detail: {
      noktp: 123,
    },
  },
];

const dataarrayDua = [
  {
    id: 1,
    name: 'Budi',
    detail: [
      {
        noktp: 123,
      },
    ],
  },
];

const dataTiga = '[{nama:uler sakit}]';
const dataEmpat = '{nama:galang}';
const dataLima = 'saya manusia';

console.log(typeof dataarray);
console.log(typeof dataarrayDua);
console.log(typeof dataTiga);
console.log(typeof dataEmpat);
console.log(typeof dataLima);

const asyncStoragePage = () => {
  const storage = createAsyncStorage('appDB');
  const [varHalaman, setvarHalaman] = useState(1);
  const [varData, setvarData] = useState([]);
  const [stateInput, setstateInput] = useState('');
  const [varDatakeDua, setVarDatakeDua] = useState([]);

  async function InitComponents() {
    if ((await storage.getItem('userTokenDua')) == null) {
      await storage.setItem('userTokenDua', JSON.stringify(dataarrayDua));
      setVarDatakeDua(dataarrayDua);
    } else {
      const dataDua = await storage.getItem('userTokenDua');
      console.log(dataDua);
      let vdataDua = JSON.parse(dataDua);
      const copydata = [
        ...vdataDua,
        { id: Math.random(), name: Math.random() },
      ]
      await storage.setItem('userTokenDua', JSON.stringify(copydata));
      setVarDatakeDua(copydata);
    }
  }

  useEffect(() => {
    InitComponents();
  }, []);

  async function addstorage() {
    await storage.setItem('userToken', JSON.stringify(dataarray));
  }

  const simpanData = async () => {
    setvarData(prevData => [
      ...prevData,
      { id: prevData.length + 1, name: stateInput },
    ]);
    setvarHalaman(2);
    await storage.setItem(
      'userToken',
      JSON.stringify([
        ...varData,
        { id: varData.length + 1, name: stateInput },
      ]),
    );
    await getstorage();
  };

  const getstorage = async () => {
    const data = await storage.getItem('userToken');
    console.log(data);
    setvarData(JSON.parse(data));
  };

  console.log(varData);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      {varHalaman == 1 && (
        <View>
          <Text style={{ fontSize: 20, fontWeight: 'bold' }}>
            Async Storage Page
          </Text>
          <Button title="set Storage" onPress={addstorage} />
          <Button title="ganti Halaman" onPress={() => setvarHalaman(2)} />
          <TextInput
            placeholder="Enter data"
            value={stateInput}
            onChangeText={setstateInput}
          />
          <Button title="save" onPress={simpanData} />
          {varDatakeDua?.map(item => (
            <Text style={{ fontSize: 16 }} key={item.id}>
              {item.name}
            </Text>
          ))}
        </View>
      )}

      {varHalaman == 2 && (
        <View>
          <Text style={{ fontSize: 20, fontWeight: 'bold' }}>Halaman 2</Text>
          <Button title="ganti Halaman" onPress={() => setvarHalaman(1)} />
          <Button title="get Storage" onPress={getstorage} />
          {varData?.map(item => (
            <Text style={{ fontSize: 16 }} key={item.id}>
              {item.name}
            </Text>
          ))}
        </View>
      )}
    </View>
  );
};

export default asyncStoragePage;