import React, { useEffect } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

import { query } from '@libs/graphql';
import { COURIERS_QUERY } from '@libs/requests/courier/documents';

const useCouriers = query(COURIERS_QUERY, ['firstName', 'id']);
// Sample data for couriers (replace with your actual data)

const CourierList = () => {
  const { data: couriersData } = useCouriers({
    fetchPolicy: 'network-only',
  });
  useEffect(() => {
    fetch('https://api.publicapis.org/entries')
      .then((r) => console.log(r))
      .catch((e) => console.log(e));
  }, []);
  console.log(couriersData);

  const renderCourierItem = ({ item }) => (
    <View style={styles.courierItem}>
      <Text style={styles.courierName}>{item.firstName}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={couriersData?.couriers.data}
        renderItem={renderCourierItem}
        keyExtractor={(item) => item.id}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  courierItem: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  courierName: {
    fontSize: 18,
    color: 'black',
  },
});

export default CourierList;
